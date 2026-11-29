
"use client";

import { useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type { CalendarEvent } from "@/lib/dashboard-api";
import { DashboardPanel, PanelFooter } from "./DashboardPanel";
import CalendarGrid from "./CalendarGrid";

type Props = {
  selectedMonth: string;
  onMonthChange: (month: string) => void;
  events: CalendarEvent[] | null;
  loading: boolean;
};

function getWibDateKey(value: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(value));

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value;

  return (
    get("year") +
    "-" +
    get("month") +
    "-" +
    get("day")
  );
}

function getWibTime(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export default function ScheduleCalendar({
  selectedMonth,
  onMonthChange,
  events,
  loading,
}: Props) {
  const [selectedDay, setSelectedDay] = useState(1);

  const [yearValue, monthValue] = selectedMonth
    .split("-")
    .map(Number);

  const year = yearValue;
  const month = monthValue - 1;

  const calendarDate = new Date(year, month, 1);

  const monthName = calendarDate.toLocaleDateString(
    "id-ID",
    {
      month: "long",
      year: "numeric",
    }
  );

  const monthShort = calendarDate.toLocaleDateString(
    "id-ID",
    {
      month: "short",
    }
  );

  function changeMonth(direction: number) {
    const next = new Date(
      year,
      month + direction,
      1
    );

    const nextMonth =
      String(next.getFullYear()) +
      "-" +
      String(next.getMonth() + 1).padStart(2, "0");

    onMonthChange(nextMonth);
    setSelectedDay(1);
  }

  const selectedDateKey =
    selectedMonth +
    "-" +
    String(selectedDay).padStart(2, "0");

  const selectedEvents = (events ?? []).filter(
    (event) =>
      getWibDateKey(event.startAt) === selectedDateKey
  );

  const totalMonthEvents = events?.length ?? 0;

  return (
    <DashboardPanel className="min-h-[340px] p-5">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          aria-label="Bulan sebelumnya"
          onClick={() => changeMonth(-1)}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-blue-50 outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2"
        >
          <ChevronLeft size={18} />
        </button>

        <h2 className="text-base font-bold capitalize">
          {monthName}
        </h2>

        <button
          type="button"
          aria-label="Bulan berikutnya"
          onClick={() => changeMonth(1)}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-blue-50 outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <CalendarGrid
        year={year}
        month={month}
        selectedDay={selectedDay}
        onSelect={setSelectedDay}
      />

      <div className="mt-auto pt-4">
        <div className="rounded-lg border border-blue-100 bg-[#F5F8FF] p-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#3B82F6]">
              <CalendarDays size={18} />
            </span>

            <div>
              <p className="text-sm font-bold">
                {selectedDay} {monthShort}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {loading
                  ? "Memuat jadwal..."
                  : events === null
                    ? "Jadwal belum tersedia dari Backend"
                    : selectedEvents.length +
                      " sesi pendampingan"}
              </p>
            </div>
          </div>

          {!loading &&
            events !== null &&
            selectedEvents.length > 0 && (
              <div className="mt-3 space-y-2">
                {selectedEvents.map((event) => (
                  <div
                    key={event.id}
                    className="rounded-lg border border-blue-100 bg-white p-2.5 text-xs"
                  >
                    <p className="font-semibold text-[#17345F]">
                      {event.studentName}
                    </p>

                    <p className="mt-1 text-slate-500">
                      Pendamping: {event.mentorName}
                    </p>

                    <p className="mt-1 text-slate-500">
                      {getWibTime(event.startAt)}
                      {" - "}
                      {getWibTime(event.endAt)}
                    </p>

                    <p className="mt-1 text-slate-500">
                      Status: {event.status}
                    </p>

                    {event.location && (
                      <p className="mt-1 text-slate-500">
                        Lokasi: {event.location}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
        </div>
      </div>

      <PanelFooter
        actionLabel="Lihat Kalender Penjadwalan"
        href="/jadwal"
        note={
          events === null
            ? "Data belum tersedia"
            : totalMonthEvents + " sesi bulan ini"
        }
      />
    </DashboardPanel>
  );
}
