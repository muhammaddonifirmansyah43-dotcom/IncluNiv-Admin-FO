import {
  getAuthToken,
} from "./auth";

import type {
  ChartSeries,
  Period,
  PermissionRequest,
  DashboardSummary,
} from "@/types/dashboard";

export const periods: Period[] = ["Mingguan", "Bulanan", "Semester"];

export const chartData: Record<Period, ChartSeries> = {
  Mingguan: {
    labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
    values: [320, 470, 390, 720, 560, 810, 640],
  },
  Bulanan: {
    labels: ["1–4", "5–8", "9–12", "13–16", "17–20", "21–24", "25–28", "29–31"],
    values: [420, 530, 380, 710, 620, 850, 690, 780],
  },
  Semester: {
    labels: ["Jul", "Agu", "Sep", "Okt", "Nov", "Des", "Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
    values: [420, 380, 1048, 640, 410, 680, 310, 570, 720, 810, 480, 620],
  },
};

export const permissionRequests: PermissionRequest[] = [
  { name: "Agus Salim", detail: "Pendamping • Hari ini, 08:00", status: "Disetujui", tone: "green" },
  { name: "Putra Adi", detail: "Pendamping • Besok, 10:00", status: "Sedang Diproses", tone: "orange" },
  { name: "Anjani Tri P.", detail: "Pendamping • 12 Okt 2026", status: "Disetujui, pengganti tidak ditemukan", tone: "orange" },
];

export const studentStats = [
  { label: "Tuna Rungu", value: "24 Mhs" },
  { label: "Tuna Netra", value: "18 Mhs" },
  { label: "Tuna Daksa", value: "22 Mhs" },
];

export const volunteerStats = [
  { label: "Jadwal Hari Ini", value: "7", detail: "Terjadwal" },
  { label: "Tanpa Jadwal", value: "13", detail: "Volunteer" },
];



export async function getDashboardSummary(): Promise<DashboardSummary> {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const token = getAuthToken();

  if (!API_URL) {
    throw new Error("Alamat Backend belum dikonfigurasi.");
  }

  if (!token) {
    throw new Error("Token Admin tidak ditemukan. Silakan login kembali.");
  }

  const response = await fetch(
    `${API_URL}/api/dashboard/summary`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success || !result.data) {
    throw new Error(
      result.message || "Gagal mengambil statistik Dashboard."
    );
  }

  return result.data as DashboardSummary;
}