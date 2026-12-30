import { DataTableSkeleton, PageHeaderSkeleton } from "@/components/feedback/loading-skeletons";

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <PageHeaderSkeleton />
      <DataTableSkeleton />
    </div>
  );
}
