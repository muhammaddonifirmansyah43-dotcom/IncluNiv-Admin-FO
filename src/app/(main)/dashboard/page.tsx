
"use client";

import { useEffect, useState } from "react";

import DashboardHeader from "./_components/DashboardHeader";
import StatisticsChart from "./_components/StatisticsChart";
import ScheduleCalendar from "./_components/ScheduleCalendar";
import StudentSummaryCard from "./_components/StudentSummaryCard";
import VolunteerSummaryCard from "./_components/VolunteerSummaryCard";
import PermissionRequestCard from "./_components/PermissionRequestCard";

import {
  getDashboardSummary,
} from "@/lib/dashboard-data";

import type {
  DashboardSummary,
} from "@/types/dashboard";

import type {
  DashboardPeriod,
} from "@/lib/dashboard-api";

import {
  useDashboardData,
} from "@/hooks/useDashboardData";

function getCurrentWibMonth() {
  const parts = new Intl.DateTimeFormat(
    "en-US",
    {
      timeZone: "Asia/Jakarta",
      year: "numeric",
      month: "2-digit",
    }
  ).formatToParts(new Date());

  const year = parts.find(
    (part) => part.type === "year"
  )?.value;

  const month = parts.find(
    (part) => part.type === "month"
  )?.value;

  return year + "-" + month;
}

export default function DashboardPage() {
  // Ringkasan lama dipertahankan.
  const [summary, setSummary] =
    useState<DashboardSummary | null>(null);

  const [summaryLoading, setSummaryLoading] =
    useState(true);

  const [isDemo, setIsDemo] = useState(false);
  const [error, setError] = useState("");

  const [period, setPeriod] =
    useState<DashboardPeriod>("semester");

  const [selectedMonth, setSelectedMonth] =
    useState(getCurrentWibMonth);

  const {
    chart,
    calendar,
    permissions,
    mentors,
    loading,
    errors,
  } = useDashboardData(period, selectedMonth);

  useEffect(() => {
    let active = true;

    async function loadSummary() {
      try {
        const data = await getDashboardSummary();

        if (active) {
          setSummary(data);
          setIsDemo(false);
          setError("");
        }
      } catch (err) {
        if (active) {
          setSummary(null);
          setIsDemo(true);
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil data."
          );
        }
      } finally {
        if (active) {
          setSummaryLoading(false);
        }
      }
    }

    loadSummary();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-full space-y-5 bg-[#E6F0FF] p-4 text-[#17345F] sm:p-5">
      <DashboardHeader />

      {loading && (
        <p className="rounded-lg bg-white p-3 text-sm text-slate-500">
          Memuat data Dashboard dari Backend...
        </p>
      )}

      {!loading && errors.length > 0 && (
        <div className="rounded-lg border border-orange-200 bg-orange-50 p-3 text-sm text-orange-800">
          Beberapa data Dashboard belum berhasil dimuat:
          {" " + errors.join(", ")}
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(270px,0.9fr)]">
        <StatisticsChart
          period={period}
          onPeriodChange={setPeriod}
          data={chart}
          loading={loading}
        />

        <ScheduleCalendar
          selectedMonth={selectedMonth}
          onMonthChange={setSelectedMonth}
          events={calendar}
          loading={loading}
        />
      </section>

      {summaryLoading && (
        <p className="rounded-lg bg-white p-4 text-sm text-slate-500">
          Memuat ringkasan Dashboard...
        </p>
      )}

      {!summaryLoading && isDemo && (
        <div className="rounded-lg border border-orange-200 bg-orange-50 p-3 text-sm text-orange-800">
          Ringkasan menggunakan data demo karena API belum dapat diakses.

          <p className="mt-1 text-xs">
            {error}
          </p>
        </div>
      )}

      <section className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StudentSummaryCard
          summary={summary}
          isDemo={isDemo}
        />

        <VolunteerSummaryCard
          summary={summary}
          isDemo={isDemo}
        />

        <PermissionRequestCard
          data={permissions}
          loading={loading}
        />
      </section>

      {!loading && mentors && (
        <div className="rounded-xl border border-[#E2EBF8] bg-white p-4 shadow-sm">
          <h2 className="text-sm font-bold text-[#17345F]">
            Statistik Pendamping Hari Ini
          </h2>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-[#F5F8FF] p-3">
              <p className="text-xs text-slate-500">
                Total Pendamping
              </p>

              <p className="mt-1 text-xl font-bold">
                {mentors.totalMentors}
              </p>
            </div>

            <div className="rounded-lg bg-[#F5F8FF] p-3">
              <p className="text-xs text-slate-500">
                Pendamping dengan Tugas Hari Ini
              </p>

              <p className="mt-1 text-xl font-bold">
                {mentors.mentorsWithAssignmentsToday}
              </p>
            </div>

            <div className="rounded-lg bg-[#F5F8FF] p-3">
              <p className="text-xs text-slate-500">
                Penugasan Hari Ini
              </p>

              <p className="mt-1 text-xl font-bold">
                {mentors.totalAssignmentsToday}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
