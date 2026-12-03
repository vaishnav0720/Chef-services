"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { deductCreditsForAppointment } from "@/actions/credits";
import { Vonage } from "@vonage/server-sdk";
import fs from "fs";
import path from "path";
import { addDays, addMinutes, format, isBefore, endOfDay } from "date-fns";
import { Auth } from "@vonage/auth";

// Helper: read Vonage private key from env or file path
function getVonagePrivateKey() {
  let key = process.env.VONAGE_PRIVATE_KEY || "";
  if (!key) return "";

  // Support multiline env with \n
  if (key.includes("BEGIN") && key.includes("PRIVATE KEY")) {
    return key.replace(/\\n/g, "\n");
  }

  // Treat as file path
  try {
    const filePath = path.isAbsolute(key)
      ? key
      : path.join(/* turbopackIgnore: true */ process.cwd(), key);
    return fs.readFileSync(filePath, "utf8");
  } catch (e) {
    console.error("Failed to read VONAGE_PRIVATE_KEY file:", e.message);
    return "";
  }
}

// Initialize Vonage Video API client
const vonagePrivateKey = getVonagePrivateKey();
const credentials = new Auth({
  applicationId: process.env.NEXT_PUBLIC_VONAGE_APPLICATION_ID,
  privateKey: vonagePrivateKey,
});
const options = {};
const vonage = new Vonage(credentials, options);

/**
 * Book a new booking with a chef
 */
export async function bookAppointment(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const allowFreeBooking =
      process.env.ALLOW_DEV_FREE_BOOKING === "true" ||
      process.env.NEXT_PUBLIC_ALLOW_DEV_FREE_BOOKING === "true";

    // Get the authenticated user
    const patient = await db.user.findUnique({
      where: {
        clerkUserId: userId,
        role: "USER",
      },
    });

    if (!patient) {
      throw new Error("User not found");
    }

    // Parse form data
    const doctorId = formData.get("doctorId");
    const startTime = new Date(formData.get("startTime"));
    const endTime = new Date(formData.get("endTime"));
    const patientDescription = formData.get("description") || null;

    // Validate input
    if (!doctorId || !startTime || !endTime) {
      throw new Error("Chef, start time, and end time are required");
    }

    // Check if the chef exists and is verified
    const doctor = await db.user.findUnique({
      where: {
        id: doctorId,
        role: "CHEF",
        verificationStatus: "VERIFIED",
      },
    });

    if (!doctor) {
      throw new Error("Chef not found or not verified");
    }

    // Check if the user has enough credits (2 credits per booking)
    if (!allowFreeBooking && patient.credits < 2) {
      throw new Error("Insufficient credits to book a service");
    }

    // Check if the requested time slot is available
    const overlappingAppointment = await db.booking.findFirst({
      where: {
        doctorId: doctorId,
        status: "SCHEDULED",
        OR: [
          {
            // New appointment starts during an existing appointment
            startTime: {
              lte: startTime,
            },
            endTime: {
              gt: startTime,
            },
          },
          {
            // New appointment ends during an existing appointment
            startTime: {
              lt: endTime,
            },
            endTime: {
              gte: endTime,
            },
          },
          {
            // New appointment completely overlaps an existing appointment
            startTime: {
              gte: startTime,
            },
            endTime: {
              lte: endTime,
            },
          },
        ],
      },
    });

    if (overlappingAppointment) {
      throw new Error("This time slot is already booked");
    }

    // Create a new Vonage Video API session
    const sessionId = await createVideoSession();

    // Deduct credits from patient and add to doctor unless free booking is enabled
    if (!allowFreeBooking) {
      const { success, error } = await deductCreditsForAppointment(
        patient.id,
        doctor.id
      );

      if (!success) {
        throw new Error(error || "Failed to deduct credits");
      }
    }

    // Create the booking with the video session ID
    const appointment = await db.booking.create({
      data: {
        patientId: patient.id,
        doctorId: doctor.id,
        startTime,
        endTime,
        patientDescription,
        status: "SCHEDULED",
        videoSessionId: sessionId, // Store the Vonage session ID
      },
    });

    revalidatePath("/booking");
    return { success: true, appointment: appointment };
  } catch (error) {
    console.error("Failed to book booking:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Generate a Vonage Video API session
 */
async function createVideoSession() {
  try {
    const allowDevFakeVideo =
      process.env.ALLOW_DEV_FAKE_VIDEO_SESSIONS === "true" ||
      process.env.NEXT_PUBLIC_ALLOW_DEV_FAKE_VIDEO_SESSIONS === "true";

    if (allowDevFakeVideo || !vonagePrivateKey) {
      // Dev fallback: generate a fake session ID for local testing
      return `dev-session-${Date.now()}`;
    }

    const session = await vonage.video.createSession({ mediaMode: "routed" });
    return session.sessionId;
  } catch (error) {
    throw new Error("Failed to create video session: " + error.message);
  }
}

/**
 * Generate a token for a video session
 * This is called when either chef or user is about to join the call
 */
export async function generateVideoToken(formData) {
  const { userId } = await auth();

  if (!userId) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    const user = await db.user.findUnique({
      where: {
        clerkUserId: userId,
      },
    });

    if (!user) {
      return { success: false, error: "User not found" };
    }

    const appointmentId = formData.get("appointmentId");

    if (!appointmentId) {
      return { success: false, error: "Booking ID is required" };
    }

    // Find the booking and verify the user is part of it
    const appointment = await db.booking.findUnique({
      where: {
        id: appointmentId,
      },
    });

    if (!appointment) {
      return { success: false, error: "Booking not found" };
    }

    // Verify the user is either the chef or the user for this booking
    if (appointment.doctorId !== user.id && appointment.patientId !== user.id) {
      return { success: false, error: "You are not authorized to join this call" };
    }

    // Verify the booking is scheduled
    if (appointment.status !== "SCHEDULED") {
      return { success: false, error: "This booking is not currently scheduled" };
    }

    // Verify the booking is within a valid time range (e.g., starting 5 minutes before scheduled time)
    const now = new Date();
    const appointmentTime = new Date(appointment.startTime);
    const timeDifference = (appointmentTime - now) / (1000 * 60); // difference in minutes

    if (timeDifference > 30) {
      return {
        success: false,
        error: "The call will be available 30 minutes before the scheduled time",
      };
    }

    // Generate a token for the video session
    // Token expires 2 hours after the booking start time
    const appointmentEndTime = new Date(appointment.endTime);
    const expirationTime =
      Math.floor(appointmentEndTime.getTime() / 1000) + 60 * 60; // 1 hour after end time

    // Use user's name and role as connection data
    const connectionData = JSON.stringify({
      name: user.name,
      role: user.role,
      userId: user.id,
    });

    const allowDevFakeVideo =
      process.env.ALLOW_DEV_FAKE_VIDEO_SESSIONS === "true" ||
      process.env.NEXT_PUBLIC_ALLOW_DEV_FAKE_VIDEO_SESSIONS === "true";

    let token;
    if (allowDevFakeVideo || !vonagePrivateKey) {
      token = `dev-token-${Date.now()}`;
    } else {
      // Generate the token with appropriate role and expiration
      try {
        token = vonage.video.generateClientToken(appointment.videoSessionId, {
          role: "publisher", // Both chef and user can publish streams
          expireTime: expirationTime,
          data: connectionData,
        });
      } catch (e) {
        return { success: false, error: "Failed to generate video token: " + e.message };
      }
    }

    // Update the booking with the token
    await db.booking.update({
      where: {
        id: appointmentId,
      },
      data: {
        videoSessionToken: token,
      },
    });

    return {
      success: true,
      videoSessionId: appointment.videoSessionId,
      token: token,
    };
  } catch (error) {
    console.error("Failed to generate video token:", error);
    return { success: false, error: error.message || "Failed to generate video token" };
  }
}

/**
 * Get doctor by ID
 */
export async function getDoctorById(doctorId) {
  try {
    const doctor = await db.user.findUnique({
      where: {
        id: doctorId,
        role: "CHEF",
        verificationStatus: "VERIFIED",
      },
    });

    if (!doctor) {
      throw new Error("Chef not found");
    }

    return { doctor };
  } catch (error) {
    console.error("Failed to fetch doctor:", error);
    throw new Error("Failed to fetch doctor details");
  }
}

/**
 * Get available time slots for booking for the next 4 days
 */
export async function getAvailableTimeSlots(doctorId) {
  try {
    // Validate doctor existence and verification
    const doctor = await db.user.findUnique({
      where: {
        id: doctorId,
        role: "CHEF",
        verificationStatus: "VERIFIED",
      },
    });

    if (!doctor) {
      throw new Error("Chef not found or not verified");
    }

    // Fetch a single availability record
    const availability = await db.availability.findFirst({
      where: {
        doctorId: doctor.id,
        status: "AVAILABLE",
      },
    });

    // Get the next 4 days
    const now = new Date();
    const days = [now, addDays(now, 1), addDays(now, 2), addDays(now, 3)];

    // If doctor hasn't set availability yet, return 4 days with empty slots
    if (!availability) {
      const result = days.map((day) => ({
        date: format(day, "yyyy-MM-dd"),
        displayDate: format(day, "EEEE, MMMM d"),
        slots: [],
      }));
      return { days: result };
    }

    // Fetch existing bookings for the chef over the next 4 days
    const lastDay = endOfDay(days[3]);
    const existingAppointments = await db.booking.findMany({
      where: {
        doctorId: doctor.id,
        status: "SCHEDULED",
        startTime: {
          lte: lastDay,
        },
      },
    });

    const availableSlotsByDay = {};

    // For each of the next 4 days, generate available slots
    for (const day of days) {
      const dayString = format(day, "yyyy-MM-dd");
      availableSlotsByDay[dayString] = [];

      // Create a copy of the availability start/end times for this day
      const availabilityStart = new Date(availability.startTime);
      const availabilityEnd = new Date(availability.endTime);

      // Set the day to the current day we're processing
      availabilityStart.setFullYear(
        day.getFullYear(),
        day.getMonth(),
        day.getDate()
      );
      availabilityEnd.setFullYear(
        day.getFullYear(),
        day.getMonth(),
        day.getDate()
      );

      let current = new Date(availabilityStart);
      const end = new Date(availabilityEnd);

      while (
        isBefore(addMinutes(current, 30), end) ||
        +addMinutes(current, 30) === +end
      ) {
        const next = addMinutes(current, 30);

        // Skip past slots
        if (isBefore(current, now)) {
          current = next;
          continue;
        }

        const overlaps = existingAppointments.some((appointment) => {
          const aStart = new Date(appointment.startTime);
          const aEnd = new Date(appointment.endTime);

          return (
            (current >= aStart && current < aEnd) ||
            (next > aStart && next <= aEnd) ||
            (current <= aStart && next >= aEnd)
          );
        });

        if (!overlaps) {
          availableSlotsByDay[dayString].push({
            startTime: current.toISOString(),
            endTime: next.toISOString(),
            formatted: `${format(current, "h:mm a")} - ${format(
              next,
              "h:mm a"
            )}`,
            day: format(current, "EEEE, MMMM d"),
          });
        }

        current = next;
      }
    }

    // Convert to array of slots grouped by day for easier consumption by the UI
    const result = Object.entries(availableSlotsByDay).map(([date, slots]) => ({
      date,
      displayDate:
        slots.length > 0
          ? slots[0].day
          : format(new Date(date), "EEEE, MMMM d"),
      slots,
    }));

    return { days: result };
  } catch (error) {
    console.error("Failed to fetch available slots:", error);
    throw new Error("Failed to fetch available time slots: " + error.message);
  }
}