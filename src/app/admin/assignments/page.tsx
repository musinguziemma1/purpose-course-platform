import { StaffAssignmentsPage } from "@/components/academy/staff-assignments-page";
import { requireAdminPage } from "@/lib/page-access";
export const metadata = { title: "Assignments" };
export const dynamic = "force-dynamic";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ level?: string | string[] }>;
}) {
  await requireAdminPage("/admin/assignments");
  return <StaffAssignmentsPage searchParams={searchParams} />;
}
