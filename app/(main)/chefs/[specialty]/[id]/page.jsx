import { getDoctorById, getAvailableTimeSlots } from "@/actions/booking";
import { DoctorProfile } from "./_components/chef-profile";
import { redirect } from "next/navigation";

export default async function DoctorProfilePage({ params }) {
  const { id } = await params;

  let doctorData;
  let slotsData;

  try {
    [doctorData, slotsData] = await Promise.all([
      getDoctorById(id),
      getAvailableTimeSlots(id),
    ]);
  } catch (error) {
    console.error("Error loading doctor profile:", error);
    redirect("/chefs");
  }

  return (
    <DoctorProfile
      doctor={doctorData.doctor}
      availableDays={slotsData.days || []}
    />
  );
}