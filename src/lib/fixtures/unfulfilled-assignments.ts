import type { Jadwal } from "@/app/(main)/jadwal/components/types";

/**
 * Data demo jadwal yang belum mendapatkan pendamping.
 * Terpisah dari data API dan tidak otomatis ditampilkan di halaman Jadwal.
 */
export const unfulfilledAssignmentFixtures: Jadwal[] = [
  {
    id: -1001,
    tanggal: "2026-09-30",
    waktu: "08:00 - 09:40",
    mahasiswa: "Andi Pratama",
    nimMahasiswa: "225150400111001",
    pendamping: "Tidak Ada Pendamping",
    nimPendamping: "-",
    mataKuliah: "Pemrograman Web",
    lokasi: "Gedung F, Ruang 2.1",
    kelas: "A",
    status: "Belum Terpenuhi",
  },
  {
    id: -1002,
    tanggal: "2026-10-01",
    waktu: "10:00 - 11:40",
    mahasiswa: "Siti Rahmawati",
    nimMahasiswa: "225150400111002",
    pendamping: "Tidak Ada Pendamping",
    nimPendamping: "-",
    mataKuliah: "Basis Data",
    lokasi: "Gedung G, Ruang 3.2",
    kelas: "B",
    status: "Belum Terpenuhi",
  },
  {
    id: -1003,
    tanggal: "2026-10-02",
    waktu: "13:00 - 14:40",
    mahasiswa: "Budi Santoso",
    nimMahasiswa: "225150400111003",
    pendamping: "Tidak Ada Pendamping",
    nimPendamping: "-",
    mataKuliah: "Jaringan Komputer",
    lokasi: "Gedung A, Ruang 1.3",
    kelas: "A",
    status: "Belum Terpenuhi",
  },
];
