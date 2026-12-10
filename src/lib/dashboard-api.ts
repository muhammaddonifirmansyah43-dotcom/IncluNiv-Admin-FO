
import { getAuthToken } from "@/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

// 1. Ringkasan utama
export type DashboardSummary = {
  totalStudents: number;
  totalMentors: number;
  totalAssignments: number;
  pendingPermissions: number;
  totalCompletedHours: number;
  disabilityBreakdown: {
    disabilityType: string;
    total: number;
  }[];
};

// 2. Grafik pendampingan
export type DashboardPeriod =
  | "weekly"
  | "monthly"
  | "semester";

export type DashboardChart = {
  period: DashboardPeriod;
  startDate: string;
  endDate: string;
  totalHours: number;
  totalActivities: number;
  previousTotalHours: number;
  percentageChange: number | null;
  chart: {
    label: string;
    totalHours: number;
    totalActivities: number;
  }[];
};

// 3. Kalender
export type CalendarEvent = {
  id: number;
  startAt: string;
  endAt: string;
  location: string | null;
  status: string;
  studentName: string;
  mentorName: string;
};

// 4. Perizinan
export type DashboardPermission = {
  id: number;
  mentorName: string;
  reason: string;
  startAt: string;
  endAt: string;
  status: string;
  createdAt: string;
};

export type DashboardPermissionResult = {
  pendingCount: number;
  permissions: DashboardPermission[];
};

// 5. Statistik pendamping
export type DashboardMentorStats = {
  totalMentors: number;
  mentorsWithAssignmentsToday: number;
  totalAssignmentsToday: number;
};

// Request bersama untuk semua endpoint Dashboard
async function dashboardRequest<T>(
  endpoint: string
): Promise<T> {
  if (!API_URL) {
    throw new Error(
      "NEXT_PUBLIC_API_URL belum diatur"
    );
  }

  const token = getAuthToken();

  if (!token) {
    throw new Error(
      "Token Admin tidak ditemukan"
    );
  }

  const response = await fetch(
    API_URL + "/api/dashboard" + endpoint,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: "Bearer " + token,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Dashboard API gagal. HTTP " + response.status
    );
  }

  const result =
    (await response.json()) as ApiResponse<T>;

  if (!result.success) {
    throw new Error(
      result.message || "Gagal memuat Dashboard"
    );
  }

  return result.data;
}

export function getDashboardSummary() {
  return dashboardRequest<DashboardSummary>(
    "/summary"
  );
}

export function getDashboardChart(
  period: DashboardPeriod
) {
  return dashboardRequest<DashboardChart>(
    "/pendampingan?period=" + period
  );
}

export function getDashboardCalendar(
  month: string
) {
  return dashboardRequest<CalendarEvent[]>(
    "/calendar?month=" +
      encodeURIComponent(month)
  );
}

export function getDashboardPermissions() {
  return dashboardRequest<DashboardPermissionResult>(
    "/permissions"
  );
}

export function getDashboardMentors() {
  return dashboardRequest<DashboardMentorStats>(
    "/mentors"
  );
}
