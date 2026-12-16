import type { PengajuanStatus } from "@/types/pengajuan";

export const statusConfig: Record<
  PengajuanStatus,
  {
    label: string;
    badge: string;
    pillLabel: string;
    pill: string;
    dot: string;
  }
> = {
  dalam_proses: {
    label: "Dalam proses",
    badge: "bg-amber-100 text-amber-700",
    pillLabel: "Dalam proses",
    pill: "border-amber-200 bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  telah_disetujui: {
    label: "Disetujui",
    badge: "bg-emerald-100 text-emerald-700",
    pillLabel: "Disetujui",
    pill: "border-emerald-200 bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
  disetujui_tanpa_pengganti: {
    label: "Disetujui, pengganti tidak ditemukan",
    badge: "bg-orange-100 text-orange-700",
    pillLabel: "Pengganti tidak ditemukan",
    pill: "border-orange-200 bg-orange-50 text-orange-700",
    dot: "bg-orange-500",
  },
};

export const statusOptions: {
  value: "semua" | PengajuanStatus;
  label: string;
}[] = [
  { value: "semua", label: "Semua" },
  { value: "dalam_proses", label: "Dalam proses" },
  { value: "telah_disetujui", label: "Disetujui" },
  {
    value: "disetujui_tanpa_pengganti",
    label: "Disetujui, pengganti tidak ditemukan",
  },
];
