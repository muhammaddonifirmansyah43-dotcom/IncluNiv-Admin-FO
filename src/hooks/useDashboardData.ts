
"use client";

import { useEffect, useState } from "react";

import {
  getDashboardSummary,
  getDashboardChart,
  getDashboardCalendar,
  getDashboardPermissions,
  getDashboardMentors,
  type DashboardSummary,
  type DashboardChart,
  type CalendarEvent,
  type DashboardPermissionResult,
  type DashboardMentorStats,
  type DashboardPeriod,
} from "@/lib/dashboard-api";

type DashboardData = {
  summary: DashboardSummary | null;
  chart: DashboardChart | null;
  calendar: CalendarEvent[] | null;
  permissions: DashboardPermissionResult | null;
  mentors: DashboardMentorStats | null;
};

const emptyData: DashboardData = {
  summary: null,
  chart: null,
  calendar: null,
  permissions: null,
  mentors: null,
};

export function useDashboardData(
  period: DashboardPeriod,
  month: string
) {
  const [data, setData] =
    useState<DashboardData>(emptyData);

  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setErrors([]);

      const results = await Promise.allSettled([
        getDashboardSummary(),
        getDashboardChart(period),
        getDashboardCalendar(month),
        getDashboardPermissions(),
        getDashboardMentors(),
      ] as const);

      if (!active) return;

      const [s, c, cal, p, m] = results;

      const names = [
        "Ringkasan",
        "Grafik",
        "Kalender",
        "Perizinan",
        "Pendamping",
      ];

      const failed = results.flatMap((result, index) =>
        result.status === "rejected"
          ? [names[index]]
          : []
      );

      setData({
        summary:
          s.status === "fulfilled" ? s.value : null,
        chart:
          c.status === "fulfilled" ? c.value : null,
        calendar:
          cal.status === "fulfilled" ? cal.value : null,
        permissions:
          p.status === "fulfilled" ? p.value : null,
        mentors:
          m.status === "fulfilled" ? m.value : null,
      });

      setErrors(failed);
      setLoading(false);
    }

    load();

    return () => {
      active = false;
    };
  }, [period, month]);

  return {
    ...data,
    loading,
    errors,
  };
}
