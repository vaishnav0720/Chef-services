"use server";

import { db } from "@/lib/prisma";

/**
 * Get all verified chefs for the discovery pages
 */
export async function getVerifiedChefs() {
  try {
    const chefs = await db.user.findMany({
      where: {
        role: "CHEF",
        verificationStatus: "VERIFIED",
      },
      orderBy: {
        name: "asc",
      },
    });

    return { chefs };
  } catch (error) {
    console.error("Failed to fetch chefs:", error);
    return { error: "Failed to fetch chefs" };
  }
}

/**
 * Get verified chefs located in a given Indian state
 */
export async function getChefsByState(state) {
  try {
    const chefs = await db.user.findMany({
      where: {
        role: "CHEF",
        verificationStatus: "VERIFIED",
        state,
      },
      orderBy: {
        name: "asc",
      },
    });

    return { chefs };
  } catch (error) {
    console.error("Failed to fetch chefs by state:", error);
    return { error: "Failed to fetch chefs by state" };
  }
}
