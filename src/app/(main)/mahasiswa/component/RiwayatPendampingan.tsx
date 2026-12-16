
"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  CheckCircle2,
  CircleDashed,
  XCircle,
  LoaderCircle,
} from "lucide-react";
import { getAdminStudentAssignmentHistory } from "@/lib/admin-data-api";
import type { AdminStudentAssignmentHistory } from "@/lib/admin-data-api";

type Props = {
  studentId: number;
};

function formatTanggal(value: string) {
  return new Date(value).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatWaktu(startAt: string, endAt: string) {
  const options: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  };

  const start = new Date(startAt).toLocaleTimeString("id-ID", options);
  const end = new Date(endAt).toLocaleTimeString("id-ID", options);

  return `${start} - ${end}`;
}

function getStatus(status: string) {
  switch (status) {
    case "COMPLETED":
      return {
        label: "Selesai",
        className: "bg-emerald-50 text-emerald-700",
        icon: CheckCircle2,
      };
    case "ACCEPTED":
      return {
        label: "Diterima",
        className: "bg-blue-50 text-blue-700",
        icon: CheckCircle2,
      };
    case "ONGOING":
      return {
        label: "Berlangsung",
        className: "bg-amber-50 text-amber-700",
        icon: CircleDashed,
      };
    case "CANCELLED":
      return {
        label: "Dibatalkan",
        className: "bg-red-50 text-red-700",
        icon: XCircle,
      };
    default:
      return {
        label: "Menunggu",
        className: "bg-orange-50 text-orange-700",
        icon: CircleDashed,
      };
  }
}

export default function RiwayatPendampingan({ studentId }: Props) {
  const [riwayat, setRiwayat] = useState<AdminStudentAssignmentHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchRiwayat() {
      try {
        setLoading(true);
        setError("");

        const data = await getAdminStudentAssignmentHistory(studentId);

        if (active) {
          setRiwayat(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil riwayat pendampingan."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (studentId) {
      fetchRiwayat();
    }

    return () => {
      active = false;
    };
  }, [studentId]);

  return (
    <section className="rounded-2xl border border-[#DCE6F2] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F0FF] text-[#3B82F6]">
          <CalendarDays size={20} />
        </div>

        <div>
          <h3 className="text-base font-bold text-[#17345F]">
            Riwayat Pendampingan Mahasiswa
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Daftar riwayat kegiatan pendampingan mahasiswa
          </p>
        </div>

        <span className="rounded-full bg-[#E6F0FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB]">
          {riwayat.length} Sesi
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E2EAF5]">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[#F5F8FC] text-[#17345F]">
            <tr>
              <th className="px-4 py-3.5 font-semibold">TANGGAL</th>
              <th className="px-4 py-3.5 font-semibold">WAKTU</th>
              <th className="px-4 py-3.5 font-semibold">PENDAMPING</th>
              <th className="px-4 py-3.5 font-semibold">LOKASI</th>
              <th className="px-4 py-3.5 font-semibold">STATUS</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E8EEF6]">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center">
                  <LoaderCircle
                    size={26}
                    className="mx-auto mb-3 animate-spin text-[#3B82F6]"
                  />
                  <p className="text-sm text-slate-500">
                    Memuat riwayat pendampingan...
                  </p>
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center">
                  <p className="text-sm font-semibold text-red-600">
                    Gagal memuat riwayat pendampingan
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{error}</p>
                </td>
              </tr>
            ) : riwayat.length > 0 ? (
              riwayat.map((item) => {
                const status = getStatus(item.status);
                const StatusIcon = status.icon;

                return (
                  <tr
                    key={item.id}
                    className="transition hover:bg-[#F8FAFD]"
                  >
                    <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-700">
                      {formatTanggal(item.startAt)}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} className="text-[#3B82F6]" />
                        {formatWaktu(item.startAt, item.endAt)}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-700">
                      {item.mentor?.user?.fullName ?? "-"}
                    </td>

                    <td className="px-4 py-3.5 text-slate-600">
                      <span className="flex items-start gap-1.5">
                        <MapPin
                          size={14}
                          className="mt-0.5 shrink-0 text-[#3B82F6]"
                        />
                        {item.location || "-"}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold ${status.className}`}
                      >
                        <StatusIcon size={14} />
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center">
                  <CalendarDays
                    size={28}
                    className="mx-auto mb-3 text-slate-300"
                  />
                  <p className="text-sm font-semibold text-[#17345F]">
                    Belum ada riwayat pendampingan
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Data riwayat pendampingan mahasiswa belum tersedia.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col gap-2 border-t border-[#E8EEF6] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Menampilkan{" "}
          <span className="font-semibold text-[#17345F]">
            {riwayat.length}
          </span>{" "}
          riwayat pendampingan
        </p>
      </div>
    </section>
  );
}
