"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

/**
 * Set chef's availability slots
 */
export async function setAvailabilitySlots(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    // Get the chef
    const chef = await db.user.findUnique({
      where: {
        clerkUserId: userId,
        role: "CHEF",
      },
    });

    if (!chef) {
      throw new Error("Chef not found");
    }

    // Get form data
    const startTime = formData.get("startTime");
    const endTime = formData.get("endTime");

    // Validate input
    if (!startTime || !endTime) {
      throw new Error("Start time and end time are required");
    }

    if (startTime >= endTime) {
      throw new Error("Start time must be before end time");
    }

    // Check if the chef already has slots
    const existingSlots = await db.availability.findMany({
      where: {
        doctorId: chef.id,
      },
    });

    // If slots exist, delete those that do not have overlapping bookings
    if (existingSlots.length > 0) {
      const slotsSafeToDelete = [];
      for (const slot of existingSlots) {
        const overlappingBookings = await db.booking.findFirst({
          where: {
            doctorId: chef.id,
            AND: [
              { startTime: { lt: new Date(slot.endTime) } },
              { endTime: { gt: new Date(slot.startTime) } },
            ],
            status: { in: ["SCHEDULED"] },
          },
        });

        if (!overlappingBookings) {
          slotsSafeToDelete.push(slot.id);
        }
      }

      if (slotsSafeToDelete.length > 0) {
        await db.availability.deleteMany({
          where: { id: { in: slotsSafeToDelete } },
        });
      }
    }

    // Create new availability slot
    const newSlot = await db.availability.create({
      data: {
        doctorId: chef.id,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        status: "AVAILABLE",
      },
    });

    revalidatePath("/chef");
    return { success: true, slot: newSlot };
  } catch (error) {
    console.error("Failed to set availability slots:", error);
    throw new Error("Failed to set availability: " + error.message);
  }
}

/**
 * Get chef's current availability slots
 */
export async function getDoctorAvailability() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const chef = await db.user.findUnique({
      where: {
        clerkUserId: userId,
        role: "CHEF",
      },
    });

    if (!chef) {
      throw new Error("Chef not found");
    }

    const availabilitySlots = await db.availability.findMany({
      where: {
        doctorId: chef.id,
      },
      orderBy: {
        startTime: "asc",
      },
    });

    return { slots: availabilitySlots };
  } catch (error) {
    throw new Error("Failed to fetch availability slots " + error.message);
  }
}

/**
 * Get chef's upcoming bookings
 */

export async function getDoctorAppointments() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const chef = await db.user.findUnique({
      where: {
        clerkUserId: userId,
        role: "CHEF",
      },
    });

    if (!chef) {
      throw new Error("Chef not found");
    }

    const appointments = await db.booking.findMany({
      where: {
        doctorId: chef.id,
        status: {
          in: ["SCHEDULED"],
        },
      },
      include: {
        patient: true,
      },
      orderBy: {
        startTime: "asc",
      },
    });

    return { appointments };
  } catch (error) {
    throw new Error("Failed to fetch appointments " + error.message);
  }
}

/**
 * Cancel a booking (can be done by both chef and user)
 */
export async function cancelAppointment(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const user = await db.user.findUnique({
      where: {
        clerkUserId: userId,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const appointmentId = formData.get("appointmentId");

    if (!appointmentId) {
      throw new Error("Booking ID is required");
    }

    // Find the booking with both user and chef details
    const appointment = await db.booking.findUnique({
      where: {
        id: appointmentId,
      },
      include: {
        patient: true,
        doctor: true,
      },
    });

    if (!appointment) {
      throw new Error("Booking not found");
    }

    // Verify the user is either the chef or the user for this booking
    if (appointment.doctorId !== user.id && appointment.patientId !== user.id) {
      throw new Error("You are not authorized to cancel this booking");
    }

    // Perform cancellation in a transaction
    await db.$transaction(async (tx) => {
      // Update the appointment status to CANCELLED
      await tx.booking.update({
        where: {
          id: appointmentId,
        },
        data: {
          status: "CANCELLED",
        },
      });

      // Always refund credits to user and deduct from chef
      // Create credit transaction for user (refund)
      await tx.creditTransaction.create({
        data: {
          userId: appointment.patientId,
          amount: 2,
          type: "BOOKING_DEDUCTION",
        },
      });

      // Create credit transaction for chef (deduction)
      await tx.creditTransaction.create({
        data: {
          userId: appointment.doctorId,
          amount: -2,
          type: "BOOKING_DEDUCTION",
        },
      });

      // Update user's credit balance (increment)
      await tx.user.update({
        where: {
          id: appointment.patientId,
        },
        data: {
          credits: {
            increment: 2,
          },
        },
      });

      // Update chef's credit balance (decrement)
      await tx.user.update({
        where: {
          id: appointment.doctorId,
        },
        data: {
          credits: {
            decrement: 2,
          },
        },
      });
    });

    // Determine which path to revalidate based on user role
    if (user.role === "CHEF") {
      revalidatePath("/chef");
    } else if (user.role === "USER") {
      revalidatePath("/booking");
    }

    return { success: true };
  } catch (error) {
    console.error("Failed to cancel booking:", error);
    throw new Error("Failed to cancel booking: " + error.message);
  }
}

/**
 * Add notes to a booking
 */
export async function addAppointmentNotes(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const chef = await db.user.findUnique({
      where: {
        clerkUserId: userId,
        role: "CHEF",
      },
    });

    if (!chef) {
      throw new Error("Chef not found");
    }

    const appointmentId = formData.get("appointmentId");
    const notes = formData.get("notes");

    if (!appointmentId || !notes) {
      throw new Error("Booking ID and notes are required");
    }

    // Verify the booking belongs to this chef
    const appointment = await db.booking.findUnique({
      where: {
        id: appointmentId,
        doctorId: chef.id,
      },
    });

    if (!appointment) {
      throw new Error("Booking not found");
    }

    // Update the booking notes
    const updatedAppointment = await db.booking.update({
      where: {
        id: appointmentId,
      },
      data: {
        notes,
      },
    });

    revalidatePath("/chef");
    return { success: true, appointment: updatedAppointment };
  } catch (error) {
    console.error("Failed to add booking notes:", error);
    throw new Error("Failed to update notes: " + error.message);
  }
}

/**
 * Mark a booking as completed (only by chef after end time)
 */
export async function markAppointmentCompleted(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const chef = await db.user.findUnique({
      where: {
        clerkUserId: userId,
        role: "CHEF",
      },
    });

    if (!chef) {
      throw new Error("Chef not found");
    }

    const appointmentId = formData.get("appointmentId");

    if (!appointmentId) {
      throw new Error("Booking ID is required");
    }

    // Find the booking
    const appointment = await db.booking.findUnique({
      where: {
        id: appointmentId,
        doctorId: chef.id, // Ensure booking belongs to this chef
      },
      include: {
        patient: true,
      },
    });

    if (!appointment) {
      throw new Error("Booking not found or not authorized");
    }

    // Check if booking is currently scheduled
    if (appointment.status !== "SCHEDULED") {
      throw new Error("Only scheduled bookings can be marked as completed");
    }

    // Check if current time is after the booking end time
    const now = new Date();
    const appointmentEndTime = new Date(appointment.endTime);

    if (now < appointmentEndTime) {
      throw new Error(
        "Cannot mark booking as completed before the scheduled end time"
      );
    }

    // Update the booking status to COMPLETED
    const updatedAppointment = await db.booking.update({
      where: {
        id: appointmentId,
      },
      data: {
        status: "COMPLETED",
      },
    });

    revalidatePath("/chef");
    return { success: true, appointment: updatedAppointment };
  } catch (error) {
    console.error("Failed to mark booking as completed:", error);
    throw new Error(
      "Failed to mark booking as completed: " + error.message
    );
  }
}