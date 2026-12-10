
import { studentStats } from "@/lib/dashboard-data";
import type { DashboardSummary } from "@/types/dashboard";
import { DashboardPanel, PanelFooter, PanelHeading } from "./DashboardPanel";

type Props = {
  summary: DashboardSummary | null;
  isDemo: boolean;
};

export default function StudentSummaryCard({ summary, isDemo }: Props) {
  const stats = summary
    ? summary.disabilityBreakdown.map((item) => ({
        label: item.disabilityType,
        value: `${item.total} Mhs`,
      }))
    : studentStats;

  return (
    <DashboardPanel className="min-h-[225px] p-4">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
          <PanelHeading>Data Mahasiswa Difabel</PanelHeading>
        </div>
        <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-[#3B82F6]">
          {isDemo ? "Data Demo" : "Data Aktual"}
        </span>
      </div>

      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-extrabold">
          {(summary?.totalStudents ?? 64).toLocaleString("id-ID")}
        </p>
        <p className="text-sm text-slate-500">Mahasiswa Difabel</p>
      </div>

      <span className="mt-3 inline-block rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#3B82F6]">
        {isDemo ? "Data cadangan" : "Berdasarkan database"}
      </span>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {stats.map(({ label, value }) => (
          <div key={label} className="rounded-lg border border-[#E2EBF8] bg-[#F8FAFF] p-3 text-center">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-2 text-sm font-bold">{value}</p>
          </div>
        ))}
      </div>

      <PanelFooter actionLabel="Lihat Data Mahasiswa" href="/mahasiswa" note={isDemo ? "Data Demo" : "Data dari MySQL"} />
    </DashboardPanel>
  );
}
