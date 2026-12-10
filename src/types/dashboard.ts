export type Period = "Mingguan" | "Bulanan" | "Semester";

export type ChartSeries = {
  labels: string[];
  values: number[];
};

export type RequestTone = "green" | "orange" | "red";

export type PermissionRequest = {
  name: string;
  detail: string;
  status: string;
  tone: RequestTone;
};

// DATA STATISTIK DASHBOARD DARI BACKEND
export type DisabilityBreakdown = {
  disabilityType: string;
  total: number;
};

export type DashboardSummary = {
  totalStudents: number;
  totalMentors: number;
  totalAssignments: number;
  pendingPermissions: number;
  totalCompletedHours: number;
  disabilityBreakdown: DisabilityBreakdown[];
};