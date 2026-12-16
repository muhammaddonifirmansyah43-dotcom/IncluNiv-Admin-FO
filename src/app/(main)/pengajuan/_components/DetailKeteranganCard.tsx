import { CalendarDays, FileText } from "lucide-react";
import type { Pengajuan } from "@/types/pengajuan";
import DetailCard from "./DetailCard";

export default function DetailKeteranganCard({ item }: { item: Pengajuan }) {
  return (
    <DetailCard
      icon={FileText}
      title="Keterangan Pengajuan"
      subtitle="Alasan serta jadwal sesi yang terdampak"
      badge={
        <span className="whitespace-nowrap rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
          1 Sesi Terdampak
        </span>
      }
    >
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
        Alasan Pengajuan Izin
      </p>

      <blockquote className="mt-2 rounded-lg border-l-4 border-l-[#3B82F6] bg-[#F1F5FB] p-3 text-xs italic leading-relaxed text-[#17345F]">
        &ldquo;{item.alasan}&rdquo;
      </blockquote>

      <div className="mt-4">
        <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
          <CalendarDays size={14} aria-hidden="true" />
          Jadwal Sesi Terdampak
        </p>

        <div className="space-y-3 rounded-lg border border-[#E2EBF8] bg-[#F8FAFD] p-3 text-xs">
          <div className="flex items-start justify-between gap-3">
            <span className="text-slate-500">Hari dan Tanggal</span>
            <span className="text-right font-semibold text-[#17345F]">
              {item.jadwal.hari}
            </span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <span className="text-slate-500">Waktu</span>
            <span className="text-right font-semibold text-[#17345F]">
              {item.jadwal.jam}
            </span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <span className="text-slate-500">Mata Kuliah</span>
            <span className="text-right font-semibold text-[#17345F]">
              {item.jadwal.matkul}
            </span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <span className="text-slate-500">Mahasiswa</span>
            <span className="text-right font-semibold text-[#17345F]">
              {item.jadwal.mahasiswa}
            </span>
          </div>
        </div>
      </div>
    </DetailCard>
  );
}
