"use client";

import { useEffect, useState } from "react";
import { getAdminMentorDetail } from "@/lib/admin-data-api";
import type { AdminMentor } from "@/lib/admin-data-api";
import type { PendampingDetail } from "@/types/pendamping";
import BackLink from "./BackLink";
import DetailContent from "./DetailContent";

type Props = {
  id: string;
};

export default function PendampingDetailClient({ id }: Props) {
  const [data, setData] = useState<PendampingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchDetail() {
      try {
        setLoading(true);
        setError("");

        const mentor: AdminMentor = await getAdminMentorDetail(Number(id));

        const mappedData: PendampingDetail = {
          id: String(mentor.mentorId),
          nama: mentor.fullName,
          nim: mentor.studentCode ?? "-",
          fakultas: mentor.department ?? "-",
          prodi: "-",
          email: mentor.email ?? "-",
          whatsapp: mentor.phoneNumber ?? "-",
          keahlian: mentor.skills ?? "-",
          photoUrl: mentor.photoUrl ?? null,
          jadwal: [],
        };

        if (isMounted) {
          setData(mappedData);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil detail pendamping."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      setError("ID pendamping tidak valid.");
      setLoading(false);
    } else {
      fetchDetail();
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  return (
    <div className="mx-auto w-full space-y-6 p-4 text-[#17345F] sm:p-6 lg:px-8">
      <BackLink />

      {loading ? (
        <div className="rounded-2xl border border-[#DCE6F2] bg-white p-10 text-center">
          <p className="text-sm text-slate-500">
            Memuat detail pendamping...
          </p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
          <p className="font-semibold text-red-600">
            Gagal memuat detail pendamping
          </p>
          <p className="mt-2 text-sm text-slate-500">{error}</p>
        </div>
      ) : data ? (
        <DetailContent data={data} />
      ) : null}
    </div>
  );
}
