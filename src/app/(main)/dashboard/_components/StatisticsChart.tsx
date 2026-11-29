
"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { Period } from "@/types/dashboard";
import type {
  DashboardChart,
  DashboardPeriod,
} from "@/lib/dashboard-api";

import { chartData } from "@/lib/dashboard-data";
import { DashboardPanel, PanelFooter } from "./DashboardPanel";
import PeriodTabs from "./PeriodTabs";
import BarChart from "./BarChart";

type Props = {
  period: DashboardPeriod;
  onPeriodChange: (period: DashboardPeriod) => void;
  data: DashboardChart | null;
  loading: boolean;
};

const periodToUi: Record<DashboardPeriod, Period> = {
  weekly: "Mingguan",
  monthly: "Bulanan",
  semester: "Semester",
};

const periodToApi: Record<Period, DashboardPeriod> = {
  Mingguan: "weekly",
  Bulanan: "monthly",
  Semester: "semester",
};

const compareLabel: Record<Period, string> = {
  Mingguan: "Dibandingkan minggu sebelumnya",
  Bulanan: "Dibandingkan bulan sebelumnya",
  Semester: "Dibandingkan periode sebelumnya",
};

export default function StatisticsChart({
  period,
  onPeriodChange,
  data,
  loading,
}: Props) {
  const uiPeriod = periodToUi[period];

  // Dummy tetap dipertahankan sebagai fallback.
  const demoChart = chartData[uiPeriod];
  const isDemo = data === null;

  const labels = data
    ? data.chart.map((item) => item.label)
    : demoChart.labels;

  const values = data
    ? data.chart.map((item) => item.totalHours)
    : demoChart.values;

 const maxValue =
  values.length > 0 ? Math.max(...values) : 0;

const highlightIndex =
  maxValue > 0 ? values.indexOf(maxValue) : -1;

  const totalHours = data
    ? data.totalHours
    : demoChart.values.reduce(
        (sum, value) => sum + value,
        0
      );

  const percentageChange =
    data?.percentageChange ?? null;

  return (
    <DashboardPanel className="min-h-[340px] p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Statistik Pendampingan
          </p>

          {isDemo && !loading && (
            <p className="mt-1 text-xs font-semibold text-orange-600">
              Data Demo — API belum tersedia
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {totalHours.toLocaleString("id-ID", {
                maximumFractionDigits: 2,
              })}{" "}
              Jam
            </h2>

            {!isDemo && percentageChange !== null && (
              <span
                className={
                  "flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold " +
                  (percentageChange >= 0
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700")
                }
              >
                {percentageChange >= 0 ? (
                  <ArrowUpRight size={14} />
                ) : (
                  <ArrowDownRight size={14} />
                )}

                {percentageChange > 0 ? "+" : ""}
                {percentageChange.toLocaleString("id-ID")}%
              </span>
            )}
          </div>

          <p className="mt-1.5 text-xs text-slate-400">
            {compareLabel[uiPeriod]}
          </p>
        </div>

        <PeriodTabs
          value={uiPeriod}
          onChange={(nextPeriod) => {
            onPeriodChange(periodToApi[nextPeriod]);
          }}
        />
      </div>

      {loading && (
        <p className="mt-3 text-xs text-slate-500">
          Memuat statistik pendampingan...
        </p>
      )}

      <BarChart
        labels={labels}
        values={values}
        highlightIndex={highlightIndex}
      />

      <PanelFooter
        actionLabel="Lihat Detail Statistik"
        href="/rekap"
        note={"Akumulasi " + uiPeriod}
      />
    </DashboardPanel>
  );
}
