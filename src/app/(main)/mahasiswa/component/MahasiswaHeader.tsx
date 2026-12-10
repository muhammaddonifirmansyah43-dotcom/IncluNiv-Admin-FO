
"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  User,
  CalendarDays,
  History,
  GraduationCap,
  Hash,
  LoaderCircle,
} from "lucide-react";

import { getAdminStudentDetail } from "@/lib/admin-data-api";
import type { AdminStudent } from "@/lib/admin-data-api";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type Props = {
  studentId: number;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onBack: () => void;
};

const tabs = [
  { id: "data-diri", label: "Data Diri", icon: User },
  { id: "jadwal", label: "Jadwal Kuliah", icon: CalendarDays },
  { id: "riwayat", label: "Riwayat Pendampingan", icon: History },
];

export default function MahasiswaHeader({
  studentId,
  activeTab,
  onTabChange,
  onBack,
}: Props) {
  const [student, setStudent] = useState<AdminStudent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchStudent() {
      try {
        setLoading(true);
        setError("");

        const data = await getAdminStudentDetail(studentId);

        if (active) {
          setStudent(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil identitas mahasiswa."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (studentId) {
      fetchStudent();
    }

    return () => {
      active = false;
    };
  }, [studentId]);

  const initials = student?.fullName
    ? student.fullName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : "M";

  // Mengarahkan foto profil ke backend
  const photoUrl = student?.photoUrl
    ? student.photoUrl.startsWith("http")
      ? student.photoUrl
      : `${API_URL}${student.photoUrl.startsWith("/") ? "" : "/"}${student.photoUrl}`
    : null;

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-[#3B82F6] transition hover:text-[#17345F] outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2"
      >
        <ArrowLeft size={16} />
        Kembali ke Data Mahasiswa
      </button>

      {/* Profil Mahasiswa */}
      <section className="flex flex-col gap-4 rounded-2xl border border-[#DCE6F2] bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#BFDBFE] bg-[#E6F0FF] text-xl font-bold text-[#17345F]">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={student?.fullName || "Foto mahasiswa"}
              className="h-full w-full rounded-full object-cover"
              onError={() => {
                console.error("GAGAL MEMUAT FOTO PROFIL:", photoUrl);
              }}
            />
          ) : (
            initials
          )}
        </div>

        <div className="min-w-0 flex-1">
          {loading ? (
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <LoaderCircle size={16} className="animate-spin" />
              Memuat identitas mahasiswa...
            </div>
          ) : error ? (
            <p className="text-sm text-red-600">{error}</p>
          ) : student ? (
            <>
              <h2 className="text-lg font-bold text-[#17345F]">
                {student.fullName || "-"}
              </h2>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F1F5FB] px-3 py-1.5 text-xs font-medium text-slate-600">
                  <Hash size={14} />
                  {student.studentCode || "-"}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F1F5FB] px-3 py-1.5 text-xs font-medium text-slate-600">
                  <GraduationCap size={14} />
                  {student.department || "-"}
                </span>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-500">
              Data mahasiswa tidak ditemukan.
            </p>
          )}
        </div>
      </section>

      {/* Navigasi Tab */}
      <nav className="grid grid-cols-1 gap-2 rounded-2xl border border-[#DCE6F2] bg-white p-2 shadow-sm sm:grid-cols-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 ${
                active
                  ? "bg-[#3B82F6] text-white shadow-sm"
                  : "text-slate-600 hover:bg-[#F1F5FB] hover:text-[#17345F]"
              }`}
            >
              <Icon size={17} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
