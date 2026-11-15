import { ChefHat } from "lucide-react";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Chef Dashboard - MediMeet",
  description: "Manage your bookings and availability",
};

export default async function DoctorDashboardLayout({ children }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader icon={<ChefHat />} title="Chef Dashboard" />

      {children}
    </div>
  );
}