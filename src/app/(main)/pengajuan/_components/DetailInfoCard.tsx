import {
  CalendarDays,
  FileText,
  Info,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import type { Pengajuan } from "@/types/pengajuan";
import { statusConfig } from "@/lib/pengajuan-status";
import DetailCard from "./DetailCard";

export default function DetailInfoCard({ item }: { item: Pengajuan }) {
  const status = statusConfig[item.status];

  return (
    <DetailCard
      icon={FileText}
      title="Detail Pengajuan"
      subtitle="Informasi teknis dan riwayat pengiriman"
    >
      <div className="space-y-4">
        <dl className="space-y-3 text-xs">
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-slate-500">
              <CalendarDays size={14} />
              Tanggal Pengajuan:
            </dt>
            <dd className="text-right font-bold text-[#17345F]">
              {item.tanggalLengkap}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-slate-500">
              <RefreshCw size={14} />
              Status Pemrosesan:
            </dt>
            <dd className="flex flex-wrap justify-end gap-1.5">
              {item.status === "disetujui_tanpa_pengganti" ? (
                <>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                    <CheckCircle2 size={11} />
                    Disetujui
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2 py-1 text-[10px] font-bold text-red-600">
                    <XCircle size={11} />
                    Pengganti Tidak Ditemukan
                  </span>
                </>
              ) : (
                <span className={"inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold " + status.pill}>
                  <span className={"h-1.5 w-1.5 rounded-full " + status.dot} />
                  status.pillLabel
                </span>
              )}
            </dd>
          </div>
        </dl>

        {item.status === "disetujui_tanpa_pengganti" && (
          <div className="rounded-lg border border-red-200 bg-red-50/80 p-3">
            <p className="flex items-center gap-2 text-[11px] font-bold text-red-700">
              <AlertTriangle size={14} />
              PENGAJUAN IZIN DISETUJUI, PENGGANTI TIDAK DITEMUKAN
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-red-800">
              Pengajuan izin berhasil disetujui. Namun, sistem belum
              menemukan mentor yang tersedia untuk jadwal pendampingan
              tersebut. Assignment saat ini belum memiliki mentor pengganti.
            </p>
          </div>
        )}

        {item.status === "dalam_proses" && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
            <p className="flex items-center gap-2 text-xs font-bold text-amber-700">
              <Info size={14} />
              STATUS PENGAJUAN
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-amber-800">
              Pengajuan izin telah diterima dan sedang diproses oleh sistem
              untuk mencari pendamping pengganti.
            </p>
          </div>
        )}

        {item.status === "telah_disetujui" && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
            <p className="flex items-center gap-2 text-xs font-bold text-emerald-700">
              <CheckCircle2 size={14} />
              PENGAJUAN IZIN DISETUJUI
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-emerald-800">
              Pengajuan izin telah disetujui dan pendamping pengganti
              berhasil ditemukan untuk jadwal yang terdampak.
            </p>
          </div>
        )}
      </div>
    </DetailCard>
  );
}