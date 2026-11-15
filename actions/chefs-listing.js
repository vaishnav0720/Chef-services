"use server";

import { db } from "@/lib/prisma";

/**
 * Get doctors by specialty
 */
export async function getDoctorsBySpecialty(specialty) {
  try {
    const requested = specialty.split("%20").join(" ");
    const DISHES = [
      "Butter Chicken",
      "Biryani",
      "Masala Dosa",
      "Paneer Tikka",
      "Chole Bhature",
      "Rogan Josh",
      "Palak Paneer",
      "Vada Pav",
      "Pani Puri",
      "Idli Sambar",
      "Tandoori Chicken",
      "Dal Makhani",
      "Aloo Paratha",
      "Samosa",
      "Gulab Jamun",
      "Chicken Tikka",
      "Pav Bhaji",
      "Seekh Kebab",
      "Pesarattu",
      "Dhokla",
    ];
    const aliases = DISHES.includes(requested)
      ? [requested, "Indian Dish", "Indian"]
      : requested === "Indian Dish"
      ? ["Indian Dish", "Indian"]
      : [requested];

    const doctors = await db.user.findMany({
      where: {
        role: "CHEF",
        verificationStatus: "VERIFIED",
        specialty: { in: aliases },
      },
      orderBy: {
        name: "asc",
      },
    });

    return { doctors };
  } catch (error) {
    console.error("Failed to fetch doctors by specialty:", error);
    return { error: "Failed to fetch doctors" };
  }
}