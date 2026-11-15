import { TabsContent } from "@/components/ui/tabs";
import { PendingDoctors } from "./components/pending-chefs";
import { VerifiedDoctors } from "./components/verified-chefs";
import { PendingPayouts } from "./components/pending-payouts";
import {
  getPendingDoctors,
  getVerifiedDoctors,
  getPendingPayouts,
} from "@/actions/admin";

export default async function AdminPage() {
  // Fetch all data in parallel, but tolerate individual failures
  const [pendingDoctorsRes, verifiedDoctorsRes, pendingPayoutsRes] =
    await Promise.allSettled([
      getPendingDoctors(),
      getVerifiedDoctors(),
      getPendingPayouts(),
    ]);

  const pendingDoctorsData =
    pendingDoctorsRes.status === "fulfilled"
      ? pendingDoctorsRes.value
      : { doctors: [] };

  const verifiedDoctorsData =
    verifiedDoctorsRes.status === "fulfilled"
      ? verifiedDoctorsRes.value
      : { doctors: [] };

  const pendingPayoutsData =
    pendingPayoutsRes.status === "fulfilled"
      ? pendingPayoutsRes.value
      : { payouts: [] };

  return (
    <>
      <TabsContent value="pending" className="border-none p-0">
        <PendingDoctors doctors={pendingDoctorsData.doctors || []} />
      </TabsContent>

      <TabsContent value="doctors" className="border-none p-0">
        <VerifiedDoctors doctors={verifiedDoctorsData.doctors || []} />
      </TabsContent>

      <TabsContent value="payouts" className="border-none p-0">
        <PendingPayouts payouts={pendingPayoutsData.payouts || []} />
      </TabsContent>
    </>
  );
}