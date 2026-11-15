import z from "zod";
import { INDIAN_STATES } from "./india";

export const doctorFormSchema = z.object({
  specialty: z
    .string()
    .min(1, "Specialty is required")
    .refine(
      (val) =>
        [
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
        ].includes(val),
      {
        message: "Select a valid specialty",
      }
    ),
  state: z
    .string()
    .min(1, "State is required")
    .refine((val) => INDIAN_STATES.includes(val), {
      message: "State must be in India",
    }),
  city: z
    .string()
    .min(1, "City is required"),
  experience: z
    .number({ invalid_type_error: "Experience must be a number" })
    .int()
    .min(1, "Experience must be at least 1 year")
    .max(70, "Experience must be less than 70 years"),
  credentialUrl: z
    .string()
    .url("Please enter a valid URL")
    .min(1, "Credential URL is required"),
  description: z
    .string()
    .min(20, "Description must be at least 20 characters")
    .max(1000, "Description cannot exceed 1000 characters"),
  description: z
    .string()
    .min(20, "Description must be at least 20 characters")
    .max(1000, "Description cannot exceed 1000 characters"),
});