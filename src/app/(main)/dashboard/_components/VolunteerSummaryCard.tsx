
import { volunteerStats } from "@/lib/dashboard-data";
import type { DashboardSummary } from "@/types/dashboard";
import { DashboardPanel, PanelFooter, PanelHeading } from "./DashboardPanel";

type Props = {
  summary: DashboardSummary | null;
  isDemo: boolean;
};

export default function VolunteerSummaryCard({ summary, isDemo }: Props) {
  const stats = summary
    ? [
        { label: "Total Penugasan", value: String(summary.totalAssignments), detail: "Tugas" },
        { label: "Izin Menunggu", value: String(summary.pendingPermissions), detail: "Pengajuan" },
      ]
    : volunteerStats;

  return (
    <DashboardPanel className="min-h-[225px] p-4">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
          <PanelHeading>Data Pendamping Terdaftar</PanelHeading>
        </div>
        <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-[#3B82F6]">
          {isDemo ? "Data Demo" : "Data Aktual"}
        </span>
      </div>

      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-extrabold">
          {(summary?.totalMentors ?? 20).toLocaleString("id-ID")}
        </p>
        <p className="text-sm text-slate-500">Total Pendamping</p>
      </div>

      <div className="mt-3">
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#3B82F6]">
          {isDemo ? "Data cadangan" : "Data dari MySQL"}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {stats.map(({ label, value, detail }) => (
          <div key={label} className="rounded-lg border border-[#E2EBF8] bg-[#F8FAFF] p-3">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-2 text-xl font-bold">
              {value} <span className="text-xs font-normal text-slate-500">{detail}</span>
            </p>
          </div>
        ))}
      </div>

      <PanelFooter actionLabel="Lihat Data Pendamping" href="/pendamping" note={isDemo ? "Data Demo" : "Data dari MySQL"} />
    </DashboardPanel>
  );
}
