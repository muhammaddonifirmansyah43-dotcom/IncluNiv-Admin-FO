
"use client";

import { useEffect, useState } from "react";
import {
  User,
  Accessibility,
  Mail,
  Phone,
  MessageCircle,
  LoaderCircle,
} from "lucide-react";
import { getAdminStudentDetail } from "@/lib/admin-data-api";
import type { AdminStudent } from "@/lib/admin-data-api";

function InfoItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-[#E2EAF5] bg-[#F8FAFF] p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <div className="mt-2 break-words text-sm font-semibold leading-relaxed text-[#17345F]">
        {children}
      </div>
    </div>
  );
}

type Props = {
  studentId: number;
};

export default function DataDiri({ studentId }: Props) {
  const [student, setStudent] = useState<AdminStudent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchStudentDetail() {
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
              : "Gagal mengambil data mahasiswa."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (studentId) {
      fetchStudentDetail();
    }

    return () => {
      active = false;
    };
  }, [studentId]);

  if (loading) {
    return (
      <section className="rounded-2xl border border-[#DCE6F2] bg-white p-10 text-center shadow-sm">
        <LoaderCircle
          size={28}
          className="mx-auto mb-3 animate-spin text-[#3B82F6]"
        />
        <p className="text-sm text-slate-500">
          Memuat data mahasiswa...
        </p>
      </section>
    );
  }

  if (error || !student) {
    return (
      <section className="rounded-2xl border border-[#DCE6F2] bg-white p-10 text-center shadow-sm">
        <p className="font-semibold text-red-600">
          Gagal memuat data mahasiswa
        </p>
        <p className="mt-2 text-sm text-slate-500">
          {error || "Data mahasiswa tidak ditemukan."}
        </p>
      </section>
    );
  }

  const phoneNumber = student.phoneNumber || "";
  const whatsappNumber = phoneNumber.replace(/\D/g, "").replace(/^0/, "62");

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
      {/* Informasi Profil Akademik */}
      <section className="h-full rounded-2xl border border-[#DCE6F2] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F0FF] text-[#3B82F6]">
            <User size={20} aria-hidden="true" />
          </span>

          <div>
            <h2 className="text-base font-bold text-[#17345F]">
              Informasi Profil Akademik
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Data induk mahasiswa berdasarkan pangkalan data INCLUNIV.
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <InfoItem label="Nama Lengkap">
              {student.fullName || "-"}
            </InfoItem>

            <InfoItem label="Nomor Induk Mahasiswa">
              {student.studentCode || "-"}
            </InfoItem>
          </div>

          {/* Program Studi dan Fakultas digabung */}
          <InfoItem label="Fakultas / Program Studi">
            {student.department || "-"}
          </InfoItem>

          <InfoItem label="Jenis Disabilitas">
            {student.disabilityType ? (
              <span className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600">
                {student.disabilityType}
              </span>
            ) : (
              "-"
            )}
          </InfoItem>

          <InfoItem label="Email">
            <span className="inline-flex items-center gap-2 text-[#3478C8]">
              <Mail size={15} aria-hidden="true" />
              {student.email || "-"}
            </span>
          </InfoItem>

          <div className="rounded-xl border border-[#E2EAF5] bg-[#F8FAFF] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Kontak & WhatsApp
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-3 text-sm font-semibold text-[#17345F]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Phone size={15} aria-hidden="true" />
                </span>
                {phoneNumber || "-"}
              </span>

              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 self-center items-center gap-2 rounded-lg bg-[#DDF5E7] px-3 text-xs font-medium text-[#16834A] transition hover:bg-[#CBEED9] outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  Hubungi via WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Kebutuhan Dukungan */}
      <section className="h-full rounded-2xl border border-[#DCE6F2] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#F97316]">
            <Accessibility size={20} aria-hidden="true" />
          </span>

          <div>
            <h2 className="text-base font-bold text-[#17345F]">
              Kebutuhan Dukungan
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Protokol pendampingan mahasiswa.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-[#E2EAF5] bg-[#F8FAFF] p-4">
          <p className="text-xs font-bold text-[#17345F]">
            Spesifikasi Kebutuhan Pendampingan
          </p>

          <p className="mt-2 break-words text-sm leading-relaxed text-slate-600">
            {student.supportNeeds || "Belum ada informasi kebutuhan pendampingan."}
          </p>
        </div>
      </section>
    </div>
  );
}
