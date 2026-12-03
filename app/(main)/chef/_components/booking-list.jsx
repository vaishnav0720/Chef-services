"use client";

import { useEffect } from "react";
import { getDoctorAppointments } from "@/actions/chef";
import { AppointmentCard } from "@/components/booking-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import useFetch from "@/hooks/use-fetch";

export default function DoctorAppointmentsList() {
  const {
    loading,
    data,
    fn: fetchAppointments,
  } = useFetch(getDoctorAppointments);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const appointments = data?.appointments || [];

  return (
    <Card className="border-orange-900/20">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-foreground flex items-center">
          <Calendar className="h-5 w-5 mr-2 text-orange-400" />
          Upcoming Bookings
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Loading bookings...</p>
          </div>
        ) : appointments.length > 0 ? (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                userRole="CHEF"
                refetchAppointments={fetchAppointments}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <h3 className="text-xl font-medium text-foreground mb-2">
                No upcoming bookings
              </h3>
            <p className="text-muted-foreground">
              You don&apos;t have any scheduled bookings yet. Make sure
              you&apos;ve set your availability to allow users to book.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}