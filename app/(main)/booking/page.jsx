import { getUserBookings } from "@/actions/patient";
import { AppointmentCard } from "@/components/booking-card";
import { PageHeader } from "@/components/page-header";
import { Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/actions/onboarding";

export default async function UserBookingsPage() {
  const user = await getCurrentUser();

  if (!user || user.role !== "USER") {
    redirect("/onboarding");
  }

  const { appointments, error } = await getUserBookings();

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        icon={<Calendar />}
        title="My Bookings"
        backLink="/chefs"
        backLabel="Find Chefs"
      />

      <Card className="border-orange-900/20">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-foreground flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-orange-400" />
            Your Scheduled Bookings
          </CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <div className="text-center py-8">
              <p className="text-red-400">Error: {error}</p>
            </div>
          ) : appointments?.length > 0 ? (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  userRole="USER"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <h3 className="text-xl font-medium text-foreground mb-2">
                No bookings scheduled
              </h3>
              <p className="text-muted-foreground">
                You don&apos;t have any bookings scheduled yet. Browse our chefs
                and book your first service.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}