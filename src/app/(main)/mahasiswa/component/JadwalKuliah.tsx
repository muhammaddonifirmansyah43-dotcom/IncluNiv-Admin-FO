
"use client";

import { useEffect, useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";

import JadwalHari from "./JadwalHari";
import type { JadwalHari as JadwalHariType } from "./types";
import { getAdminStudentSchedules } from "../../../../lib/admin-data-api";

type Props = {
  studentId: number;
};

const namaHari = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

export default function JadwalKuliah({ studentId }: Props) {
  const [jadwal, setJadwal] = useState<JadwalHariType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchJadwal() {
      try {
        setLoading(true);
        setError("");

        const data = await getAdminStudentSchedules(studentId);

        const kelompokHari = namaHari.map((hari, index) => ({
          hari,
          matkul: data
            .filter((item) => item.dayOfWeek === index)
            .map((item) => ({
              sks: "",
              jam: `${item.startTime} - ${item.endTime}`,
              nama: item.courseName,
              lokasi: item.location ?? "Lokasi belum tersedia",
              gedung: "",
            })),
        }));

        if (isMounted) {
          setJadwal(kelompokHari.filter((hari) => hari.matkul.length > 0));
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil jadwal perkuliahan."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (Number.isInteger(studentId) && studentId > 0) {
      fetchJadwal();
    } else {
      setError("ID mahasiswa tidak valid.");
      setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [studentId]);

  const totalMatkul = jadwal.reduce(
    (total, hari) => total + hari.matkul.length,
    0
  );

  return (
    <section className="rounded-2xl border border-[#DCE6F2] bg-white p-5 shadow-sm sm:p-6">
      {/* Header Jadwal */}
      <div className="mb-6 flex flex-col gap-4 border-b border-[#E8EEF6] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#E6F0FF] p-3 text-[#3B82F6]">
            <CalendarDays size={21} />
          </div>

          <div>
            <h3 className="text-base font-bold text-[#17345F]">
              Jadwal Perkuliahan
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Daftar mata kuliah mahasiswa
            </p>
          </div>
        </div>

        {/* Informasi sumber data */}
        <div className="relative w-full sm:w-72">
          <div className="flex w-full items-center justify-between rounded-xl border border-[#DCE6F2] bg-white px-4 py-3 text-sm font-medium text-[#17345F]">
            <span>Jadwal tersimpan</span>
            <ChevronDown
              size={17}
              className="shrink-0 text-[#64748B]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Ringkasan */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="rounded-lg bg-[#E6F0FF] px-3 py-2 text-xs font-semibold text-[#2563EB]">
          {jadwal.length} Hari Perkuliahan
        </span>

        <span className="rounded-lg bg-[#F1F5FB] px-3 py-2 text-xs font-semibold text-slate-600">
          {totalMatkul} Mata Kuliah
        </span>
      </div>

      {/* Daftar Jadwal */}
      {loading ? (
        <div className="rounded-xl border border-dashed border-[#DCE6F2] bg-[#FAFBFD] px-4 py-12 text-center">
          <p className="text-sm font-medium text-slate-500">
            Memuat jadwal perkuliahan...
          </p>
        </div>
      ) : error ? (
        <div className="rounded-xl border border-dashed border-red-200 bg-red-50 px-4 py-12 text-center">
          <p className="text-sm font-semibold text-red-600">
            Gagal memuat jadwal
          </p>
          <p className="mt-1 text-xs text-red-500">{error}</p>
        </div>
      ) : jadwal.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DCE6F2] bg-[#FAFBFD] px-4 py-12 text-center">
          <CalendarDays
            size={30}
            className="mx-auto mb-3 text-slate-300"
          />
          <p className="text-sm font-semibold text-[#17345F]">
            Belum ada jadwal perkuliahan
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Belum tersedia jadwal untuk mahasiswa ini.
          </p>
        </div>
      ) : (
        <div className="space-y-7">
          {jadwal.map((hari) => (
            <JadwalHari key={hari.hari} jadwal={hari} />
          ))}
        </div>
      )}
    </section>
  );
}
