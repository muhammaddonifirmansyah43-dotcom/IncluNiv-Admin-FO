
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import MahasiswaToolbar from "./MahasiswaToolbar";
import MahasiswaTable from "./MahasiswaTable";
import TableFooter from "./TableFooter";
import DeleteConfirmDialog from "./DeleteConfirmDialog";
import type { Mahasiswa, SortDirection } from "./types";
import {
  getAdminStudents,
  deleteAdminStudent,
} from "@/lib/admin-data-api";

const disabilityOptions = [
  "Semua",
  "Tuna Daksa",
  "Tuna Netra",
  "Tuna Rungu",
];

const limitOptions = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

export default function MahasiswaContent() {
  const router = useRouter();

  const [data, setData] = useState<Mahasiswa[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  const [search, setSearch] = useState("");
  const [disability, setDisability] = useState("Semua");
  const [faculty, setFaculty] = useState("Semua Fakultas");
  const [limit, setLimit] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState<SortDirection>(null);
  const [deleteTarget, setDeleteTarget] = useState<Mahasiswa | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const keyword = params.get("q");

    if (keyword) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSearch(keyword);
    }
  }, []);

  // Mengambil data mahasiswa dari backend.
  useEffect(() => {
    let active = true;

    async function fetchStudents() {
      try {
        setLoading(true);
        setError("");

        const students = await getAdminStudents();

        if (active) {
          setData(students);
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

    fetchStudents();

    return () => {
      active = false;
    };
  }, []);

  // Pilihan filter fakultas.
  const facultyOptions = useMemo(
    () => [
      "Semua Fakultas",
      ...Array.from(new Set(data.map((item) => item.fakultas))).sort(),
    ],
    [data]
  );

  // Handler pencarian dan filter.
  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleDisabilityChange = (value: string) => {
    setDisability(value);
    setCurrentPage(1);
  };

  const handleFacultyChange = (value: string) => {
    setFaculty(value);
    setCurrentPage(1);
  };

  const handleLimitChange = (value: number) => {
    setLimit(value);
    setCurrentPage(1);
  };

  // Pengurutan berdasarkan jenis disabilitas.
  const toggleSort = () => {
    setSort((prev) =>
      prev === null ? "asc" : prev === "asc" ? "desc" : null
    );
    setCurrentPage(1);
  };

  // Menghapus mahasiswa melalui backend.
  const confirmDelete = async () => {
    if (!deleteTarget || deleting) return;

    try {
      setDeleting(true);
      setDeleteError("");

      const studentId = Number(deleteTarget.id);

      if (!Number.isInteger(studentId) || studentId <= 0) {
        throw new Error("ID mahasiswa tidak valid.");
      }

      await deleteAdminStudent(studentId);

      setData((prev) =>
        prev.filter((item) => item.id !== deleteTarget.id)
      );

      setCurrentPage(1);
      setDeleteTarget(null);
    } catch (err) {
      setDeleteError(
        err instanceof Error
          ? err.message
          : "Gagal menghapus data mahasiswa."
      );
    } finally {
      setDeleting(false);
    }
  };

  // Pencarian dan filter data.
  const filtered = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    const result = data.filter((item) => {
      const matchSearch =
        !keyword ||
        item.nama.toLowerCase().includes(keyword) ||
        item.nim.toLowerCase().includes(keyword);

      const matchDisability =
        disability === "Semua" || item.disability === disability;

      const matchFaculty =
        faculty === "Semua Fakultas" || item.fakultas === faculty;

      return matchSearch && matchDisability && matchFaculty;
    });

    if (sort) {
      result.sort((a, b) =>
        sort === "asc"
          ? a.disability.localeCompare(b.disability)
          : b.disability.localeCompare(a.disability)
      );
    }

    return result;
  }, [data, search, disability, faculty, sort]);

  // Pagination.
  const selectedTotal =
    limit === 0 ? filtered.length : Math.min(filtered.length, limit);

  const rowsPerPage =
    limit === 0 ? 10 : Math.max(selectedTotal, 1);

  const pageCount = Math.max(1, Math.ceil(selectedTotal / rowsPerPage));

  const startIndex = (currentPage - 1) * rowsPerPage;
  const startItem = selectedTotal === 0 ? 0 : startIndex + 1;
  const endItem = Math.min(startIndex + rowsPerPage, selectedTotal);

  const visible = filtered
    .slice(0, selectedTotal)
    .slice(startIndex, startIndex + rowsPerPage);

  if (loading) {
    return (
      <div className="rounded-2xl border border-[#DCE6F2] bg-white p-8 text-center">
        Memuat data mahasiswa...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
        <p className="text-red-600">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-[#173F70] px-4 py-2 text-white"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <MahasiswaToolbar
        search={search}
        onSearchChange={handleSearchChange}
        disability={disability}
        disabilityOptions={disabilityOptions}
        onDisabilityChange={handleDisabilityChange}
        faculty={faculty}
        facultyOptions={facultyOptions}
        onFacultyChange={handleFacultyChange}
        limit={limit}
        limitOptions={limitOptions}
        onLimitChange={handleLimitChange}
      />

      {deleteError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {deleteError}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white shadow-sm">
        <MahasiswaTable
          data={visible}
          sort={sort}
          onToggleSort={toggleSort}
          onView={(id) => router.push(`/mahasiswa/${id}`)}
          onDelete={(student) => {
            setDeleteError("");
            setDeleteTarget(student);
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

      <DeleteConfirmDialog
        open={deleteTarget !== null}
        nama={deleteTarget?.nama ?? ""}
        jenis="Mahasiswa"
        onCancel={() => {
          if (!deleting) {
            setDeleteTarget(null);
            setDeleteError("");
          }
        }}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
