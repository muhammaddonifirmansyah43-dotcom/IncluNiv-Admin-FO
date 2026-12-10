
"use client";

import { useState } from "react";
import type {
  DashboardPermissionResult,
} from "@/lib/dashboard-api";

import { permissionRequests } from "@/lib/dashboard-data";
import {
  DashboardPanel,
  PanelFooter,
  PanelHeading,
} from "./DashboardPanel";
import RequestItem from "./RequestItem";

type Props = {
  data: DashboardPermissionResult | null;
  loading: boolean;
};

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Tanggal tidak diketahui";
  }

  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function PermissionRequestCard({
  data,
  loading,
}: Props) {
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const isDemo = data === null;

  const realRequests = (data?.permissions ?? []).filter(
    (request) =>
      [
        request.mentorName,
        request.reason,
        request.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
  );

  const demoRequests = permissionRequests.filter(
    (request) =>
      [
        request.name,
        request.detail,
        request.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
  );

  const displayedCount = isDemo
    ? demoRequests.length
    : realRequests.length;

  return (
    <DashboardPanel className="min-h-[225px] p-4">
      <PanelHeading>Pengajuan Perizinan</PanelHeading>

      {isDemo && !loading && (
        <p className="mt-2 text-xs font-semibold text-orange-600">
          Data Demo — API belum tersedia
        </p>
      )}

      <div className="mt-4 flex items-center justify-between rounded-lg border border-[#E2EBF8] bg-[#F8FAFF] px-3 py-2.5">
        <span className="text-sm text-slate-500">
          Pengajuan menunggu
        </span>

        <span className="text-sm font-bold text-[#17345F]">
          {loading
            ? "..."
            : data
              ? data.pendingCount
              : "—"}
        </span>
      </div>

      <label htmlFor="request-search" className="sr-only">
        Cari pengajuan
      </label>

      <input
        id="request-search"
        value={search}
        onChange={(event) =>
          setSearch(event.target.value)
        }
        placeholder="Cari pengajuan..."
        className="mt-3 h-9 w-full rounded-lg border border-[#D9E6F8] px-3 text-sm outline-none placeholder:text-slate-400 transition focus-visible:border-[#3B82F6] focus-visible:ring-2 focus-visible:ring-blue-200"
      />

      <div className="mt-3 space-y-2">
        {loading && (
          <p className="py-3 text-xs text-slate-500">
            Memuat data pengajuan...
          </p>
        )}

        {!loading &&
          !isDemo &&
          realRequests.map((request) => (
            <div
              key={request.id}
              className="rounded-lg border border-[#E2EBF8] bg-[#F8FAFF] p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-[#17345F]">
                  {request.mentorName}
                </p>

                <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">
                  {request.status}
                </span>
              </div>

              <p className="mt-1 text-xs text-slate-600">
                {request.reason}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                {formatDate(request.startAt)}
                {" - "}
                {formatDate(request.endAt)}
              </p>
            </div>
          ))}

        {!loading &&
          isDemo &&
          demoRequests.map((request, index) => (
            <RequestItem
              key={request.name + "-" + index}
              {...request}
            />
          ))}

        {!loading && displayedCount === 0 && (
          <p className="py-4 text-center text-xs text-slate-400">
            Tidak ada pengajuan yang cocok.
          </p>
        )}
      </div>

      <PanelFooter
        actionLabel="Lihat semua pengajuan"
        href="/pengajuan"
        note={
          data
            ? data.pendingCount + " menunggu"
            : "Data Demo"
        }
      />
    </DashboardPanel>
  );
}
