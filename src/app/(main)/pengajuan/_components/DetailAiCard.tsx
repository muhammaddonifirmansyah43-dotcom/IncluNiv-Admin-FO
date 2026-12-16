import {
  Sparkles,
  CheckCircle2,
  XCircle,
  Search,
  Users,
  CalendarCheck,
  AlertCircle,
  ArrowRight,
  UserRound,
} from "lucide-react";
import Link from "next/link";

import type { Pengajuan } from "@/types/pengajuan";
import DetailCard from "./DetailCard";

function Menunggu() {
  const steps = [
    {
      title: "Tahap 1: Validasi Pengajuan & Jadwal Mahasiswa",
      description:
        "Data pengajuan izin dan jadwal pendampingan mahasiswa berhasil divalidasi.",
      state: "done",
    },
    {
      title: "Tahap 2: Pemeriksaan Ketersediaan Relawan",
      description:
        "Memeriksa relawan yang tersedia dan tidak memiliki jadwal pendampingan yang bentrok.",
      state: "active",
    },
    {
      title: "Tahap 3: Analisis Konflik Waktu",
      description:
        "Verifikasi jadwal untuk memastikan pendamping pengganti tidak memiliki jadwal bentrok.",
      state: "waiting",
    },
  ] as const;

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-2.5 py-1.5 text-[11px] font-bold text-white">
            <Sparkles size={13} />
            Sedang Diproses AI
          </span>

          <span className="text-[10px] font-semibold text-amber-700">
            Pemeriksaan Ketersediaan
          </span>
        </div>

        <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
          Algoritma cerdas InCluNiv sedang memeriksa ketersediaan
          relawan untuk menemukan pendamping pengganti yang tidak
          memiliki jadwal bentrok dengan sesi pendampingan terdampak.
        </p>
      </div>

      <div className="rounded-lg border border-[#E2EBF8] bg-white p-3">
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="text-xs font-bold text-[#17345F]">
            Tahapan Pemrosesan AI
          </p>
          <span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-700">
            2 dari 3 Tahapan
          </span>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.title} className="flex gap-3">
              <div className="flex shrink-0 flex-col items-center">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full ${
                    step.state === "done"
                      ? "bg-emerald-100 text-emerald-600"
                      : step.state === "active"
                        ? "bg-amber-100 text-amber-600"
                        : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {step.state === "done" ? (
                    <CheckCircle2 size={15} />
                  ) : step.state === "active" ? (
                    <Search size={14} />
                  ) : (
                    <span className="text-xs font-bold">{index + 1}</span>
                  )}
                </span>

                {index !== steps.length - 1 && (
                  <span className="mt-1 h-full min-h-5 w-px bg-slate-200" />
                )}
              </div>

              <div className="min-w-0 flex-1 pb-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="flex-1 text-xs font-bold leading-relaxed text-[#17345F]">
                    {step.title}
                  </p>

                  <span
                    className={`shrink-0 rounded px-2 py-1 text-[10px] font-bold ${
                      step.state === "done"
                        ? "bg-emerald-50 text-emerald-700"
                        : step.state === "active"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {step.state === "done"
                      ? "Selesai"
                      : step.state === "active"
                        ? "Sedang Berjalan"
                        : "Dalam Antrean"}
                  </span>
                </div>

                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                  {step.description}
                </p>

                {step.state === "active" && (
                  <div className="mt-2">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-[10px] font-medium text-slate-500">
                        Ilustrasi progres tampilan
                      </span>
                      <span className="text-[10px] font-bold text-amber-700">
                        85%
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-amber-100">
                      <div className="h-full w-[85%] rounded-full bg-amber-500" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 rounded-lg border border-blue-100 bg-blue-50 p-3">
        <AlertCircle size={15} className="mt-0.5 shrink-0 text-blue-600" />
        <p className="text-[11px] leading-relaxed text-blue-800">
          Hasil rekomendasi pendamping pengganti akan otomatis
          ditampilkan setelah seluruh tahapan pemrosesan selesai.
          Progres pada tampilan ini masih berupa simulasi frontend.
        </p>
      </div>
    </div>
  );
}
function tanggalEfektifKeISO(tanggal: string): string {
  const bulanMap: Record<string, string> = {
    januari: "01",
    februari: "02",
    maret: "03",
    april: "04",
    mei: "05",
    juni: "06",
    juli: "07",
    agustus: "08",
    september: "09",
    oktober: "10",
    november: "11",
    desember: "12",
  };

  const [hari, namaBulan, tahun] = tanggal.toLowerCase().split(" ");
  const bulan = bulanMap[namaBulan];

  if (!hari || !bulan || !tahun) return "";

  return `${tahun}-${bulan}-${hari.padStart(2, "0")}`;
}

function HasilKeputusan({ item }: { item: Pengajuan }) {
  if (item.status === "telah_disetujui") {
    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={19} className="text-emerald-600" />
            <p className="text-sm font-bold text-emerald-700">
              Pengajuan Izin Disetujui
            </p>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Pengajuan izin telah disetujui. Pendamping pengganti
            ditemukan dari daftar pendamping yang tersedia dan
            tidak memiliki jadwal bentrok. Jika terdapat beberapa
            kandidat yang memenuhi kriteria, pemilihan dilakukan
            secara acak.
          </p>
        </div>

        <div className="rounded-lg border border-[#DCE6F2] bg-white p-4">
          <div className="mb-3 flex items-center gap-2">
            <UserRound size={17} className="text-[#3B82F6]" />
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Pendamping Pengganti
            </p>
          </div>

          <p className="text-sm font-bold text-[#17345F]">
            Fajar Ramadhan
          </p>
          <p className="mt-1 text-xs text-slate-500">
            NIM 225150500115005
          </p>

          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
            <CheckCircle2 size={12} />
            Pengganti ditemukan
          </span>

          <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
            Data pendamping pengganti di atas merupakan data simulasi.
          </p>
        </div>

        <Link
          href={`/jadwal?q=${encodeURIComponent(item.jadwal.mahasiswa)}&tanggal=${tanggalEfektifKeISO(item.efektif)}`}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563C9] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#1D4FA8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
        >
          <CalendarCheck size={16} />
          Lihat Pendamping Pengganti pada Jadwal
          <ArrowRight size={15} />
        </Link>
      </div>
    );
  }


  if (item.status === "disetujui_tanpa_pengganti") {
    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
          <div className="flex items-center gap-2">
            <AlertCircle size={19} className="text-orange-600" />
            <p className="text-sm font-bold text-orange-700">
              Pengajuan Disetujui, Pengganti Tidak Ditemukan
            </p>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Pengajuan izin tetap disetujui. Namun, pencarian AI
            tidak menemukan pendamping yang memenuhi kriteria
            ketersediaan dan tidak memiliki jadwal bentrok.
          </p>
        </div>

        <div className="rounded-lg border border-[#E2EBF8] bg-white p-4">
          <div className="mb-3 flex items-center gap-2">
            <Users size={17} className="text-orange-600" />
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Hasil Pencarian Pendamping
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <XCircle size={15} className="mt-0.5 shrink-0 text-red-500" />
              <div>
                <p className="text-xs font-semibold text-[#17345F]">
                  Jadwal kandidat mengalami bentrok
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Kandidat yang tersedia memiliki jadwal pendampingan
                  pada waktu yang sama.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <XCircle size={15} className="mt-0.5 shrink-0 text-red-500" />
              <div>
                <p className="text-xs font-semibold text-[#17345F]">
                  Tidak ada kandidat yang memenuhi kriteria
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Tidak ditemukan pendamping lain yang memenuhi
                  persyaratan untuk sesi tersebut.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-3 rounded-md bg-orange-50 p-2 text-[11px] leading-relaxed text-orange-700">
            Rincian di atas merupakan contoh data simulasi. Hasil
            sebenarnya akan mengikuti informasi dari backend.
          </p>
        </div>
      </div>
    );
  }

  return null;
}

export default function DetailAiCard({ item }: { item: Pengajuan }) {
  const subtitle =
    item.status === "dalam_proses"
      ? "Tahapan pencarian pendamping pengganti"
      : "Informasi hasil pemrosesan pengajuan";

  return (
    <DetailCard
      icon={Sparkles}
      title="Hasil Pemrosesan AI"
      subtitle={subtitle}
      badge={
        item.status === "dalam_proses" ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Sedang Berjalan
          </span>
        ) : undefined
      }
    >
      {item.status === "dalam_proses" ? (
        <Menunggu />
      ) : (
        <HasilKeputusan item={item} />
      )}
    </DetailCard>
  );
}
