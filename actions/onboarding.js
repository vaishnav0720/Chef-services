"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { checkUser } from "@/lib/checkUser";
import { revalidatePath } from "next/cache";

/**
 * Sets the user's role and related information
 */
export async function setUserRole(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  // Ensure user exists in our database (create if missing)
  let user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) {
    user = await checkUser();
    if (!user) {
      throw new Error("User not found in database");
    }
  }

  const role = formData.get("role");

  if (!role || !["USER", "CHEF"].includes(role)) {
    throw new Error("Invalid role selection");
  }

  try {
    // For user role - simple update
    if (role === "USER") {
      await db.user.update({
        where: {
          clerkUserId: userId,
        },
        data: {
          role: "USER",
        },
      });

      revalidatePath("/");
      return { success: true, redirect: "/chefs" };
    }

    // For chef role - need additional information
    if (role === "CHEF") {
      const specialty = formData.get("specialty");
      const state = formData.get("state");
      const city = formData.get("city");
      const experience = parseInt(formData.get("experience"), 10);
      // Removed credentialUrl
      const description = formData.get("description");

      // Validate inputs (credentialUrl no longer required)
      if (!specialty || !state || !city || !experience || !description) {
        throw new Error("All fields are required");
      }

      await db.user.update({
        where: {
          clerkUserId: userId,
        },
        data: {
          role: "CHEF",
          specialty,
          state,
          city,
          experience,
          // Removed credentialUrl
          description,
          verificationStatus: "PENDING",
        },
      });

      revalidatePath("/");
      return { success: true, redirect: "/chef/verification" };
    }
  } catch (error) {
    console.error("Failed to set user role:", error);
    throw new Error(`Failed to update user profile: ${error.message}`);
  }
}

/**
 * Gets the current user's complete profile information
 */
export async function getCurrentUser() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  try {
    const user = await db.user.findUnique({
      where: {
        clerkUserId: userId,
      },
    });

    return user;
  } catch (error) {
    console.error("Failed to get user information:", error);
    return null;
  }
}