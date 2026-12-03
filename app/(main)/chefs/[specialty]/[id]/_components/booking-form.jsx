"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Calendar, ArrowLeft } from "lucide-react";
import { bookAppointment } from "@/actions/booking";

export function AppointmentForm({ doctorId, slot, onBack, onComplete }) {
  const [description, setDescription] = useState("");
  const [error, setError] = useState(null);
  const [isPending, startTransition] = useTransition();

  async function handleAction(formData) {
    setError(null);
    startTransition(async () => {
      try {
        const res = await bookAppointment(formData);
        if (res?.success) {
          onComplete?.();
        } else {
          setError(res?.error || "Failed to book appointment");
        }
      } catch (e) {
        setError(e?.message || "Failed to book appointment");
      }
    });
  }

  return (
    <form action={handleAction} className="space-y-4">
      {/* Hidden fields required by server action */}
      <input type="hidden" name="doctorId" value={doctorId} />
      <input type="hidden" name="startTime" value={slot?.startTime} />
      <input type="hidden" name="endTime" value={slot?.endTime} />

      <Card className="border-orange-900/20">
        <CardContent className="pt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-foreground">
              <Calendar className="h-5 w-5 text-orange-400" />
              <div>
                <div className="font-medium">Selected Slot</div>
                <div className="text-muted-foreground text-sm">
                  {slot?.formatted}
                </div>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              className="border-orange-900/40"
              onClick={() => onBack?.()}
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
          </div>

          <Separator className="bg-orange-900/20" />

          <div className="space-y-2">
            <Label htmlFor="description" className="text-foreground">
              Describe your service request (optional)
            </Label>
            <Textarea
              id="description"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
      placeholder="Provide any relevant details for the chef"
              className="min-h-[120px]"
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex items-center justify-end gap-3">
            <Button
              type="submit"
              className="bg-orange-600 hover:bg-orange-700"
              disabled={isPending}
            >
              {isPending ? "Booking..." : "Confirm Appointment"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}