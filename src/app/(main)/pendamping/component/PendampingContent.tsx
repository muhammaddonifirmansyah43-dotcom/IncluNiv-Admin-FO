
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getAdminMentors,
  deleteAdminMentor,
} from "@/lib/admin-data-api";
import type { AdminMentor } from "@/lib/admin-data-api";
import type { Pendamping } from "@/types/pendamping";
import DeleteConfirmDialog from "../../mahasiswa/component/DeleteConfirmDialog";
import PendampingToolbar from "./PendampingToolbar";
import PendampingTable from "./PendampingTable";
import TableFooter from "./TableFooter";

export default function PendampingContent() {
  const [items, setItems] = useState<Pendamping[]>([]);
  const [search, setSearch] = useState("");
  const [faculty, setFaculty] = useState("Semua Fakultas");
  const [pageSize, setPageSize] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [target, setTarget] = useState<Pendamping | null>(null);

  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [retry, setRetry] = useState(0);

  // Mengambil data pendamping dari backend.
  useEffect(() => {
    let isMounted = true;

    async function fetchMentors() {
      try {
        setLoading(true);
        setError("");

        const result: AdminMentor[] = await getAdminMentors();

        const mappedData: Pendamping[] = result.map((mentor) => ({
          id: String(mentor.mentorId),
          userId: mentor.userId,
          nama: mentor.fullName,
          nim: mentor.studentCode ?? "-",
          fakultas: mentor.department ?? "-",
        }));

        if (isMounted) {
          setItems(mappedData);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil data pendamping."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchMentors();

    return () => {
      isMounted = false;
    };
  }, [retry]);

  // Membaca keyword pencarian dari URL.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const keyword = params.get("q");

    if (keyword) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSearch(keyword);
    }
  }, []);

  // Pilihan filter fakultas berdasarkan data backend.
  const facultyOptions = useMemo(
    () => [
      "Semua Fakultas",
      ...Array.from(
        new Set(items.map((item) => item.fakultas))
      ).sort(),
    ],
    [items]
  );

  // Handler pencarian dan filter.
  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFacultyChange = (value: string) => {
    setFaculty(value);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  // Pencarian nama, NIM, dan fakultas.
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchSearch =
        !query ||
        item.nama.toLowerCase().includes(query) ||
        item.nim.toLowerCase().includes(query) ||
        item.fakultas.toLowerCase().includes(query);

      const matchFaculty =
        faculty === "Semua Fakultas" ||
        item.fakultas === faculty;

      return matchSearch && matchFaculty;
    });
  }, [items, search, faculty]);

  // Pagination.
  const selectedTotal =
    pageSize === 0
      ? filtered.length
      : Math.min(filtered.length, pageSize);

  const rowsPerPage =
    pageSize === 0 ? 10 : Math.max(selectedTotal, 1);

  const pageCount = Math.max(
    1,
    Math.ceil(selectedTotal / rowsPerPage)
  );

  const startIndex = (currentPage - 1) * rowsPerPage;

  const startItem =
    selectedTotal === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(
    startIndex + rowsPerPage,
    selectedTotal
  );

  const visible = filtered
    .slice(0, selectedTotal)
    .slice(startIndex, startIndex + rowsPerPage);

  // Menghapus pendamping melalui backend.
  async function handleConfirmDelete() {
    if (!target || deleting) return;

    if (typeof target.userId !== "number") {
      setActionError(
        "User ID pendamping tidak ditemukan. Data tidak dapat dihapus."
      );
      return;
    }

    try {
      setDeleting(true);
      setActionError("");

      await deleteAdminMentor(target.userId);

      setItems((prev) =>
        prev.filter((item) => item.userId !== target.userId)
      );

      setCurrentPage(1);
      setTarget(null);
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : "Gagal menghapus data pendamping."
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <PendampingToolbar
        search={search}
        onSearchChange={handleSearchChange}
        faculty={faculty}
        facultyOptions={facultyOptions}
        onFacultyChange={handleFacultyChange}
        pageSize={pageSize}
        onPageSizeChange={handlePageSizeChange}
      />

      {actionError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-sm text-red-600">
            {actionError}
          </p>
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-[#DCE6F2] bg-white px-5 py-16 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#DCE6F2] border-t-[#4385f5]" />
          <p className="mt-4 text-sm text-[#8495ac]">
            Memuat data pendamping...
          </p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-white px-5 py-12 text-center">
          <p className="text-sm font-medium text-red-600">
            {error}
          </p>

          <button
            type="button"
            onClick={() => setRetry((prev) => prev + 1)}
            className="mt-4 rounded-lg bg-[#4385f5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Coba Lagi
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white shadow-sm">
          <PendampingTable
            data={visible}
            onRequestDelete={(item) => {
              setActionError("");
              setTarget(item);
            }}
          />

          <TableFooter
            shown={visible.length}
            total={selectedTotal}
            startItem={startItem}
            endItem={endItem}
            currentPage={currentPage}
            pageCount={pageCount}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {/* Pop-up konfirmasi khusus halaman Pendamping */}
      <DeleteConfirmDialog
        open={target !== null}
        nama={target?.nama ?? ""}
        jenis="Pendamping"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!deleting) {
            setTarget(null);
          }
        }}
      />
    </div>
  );
}
