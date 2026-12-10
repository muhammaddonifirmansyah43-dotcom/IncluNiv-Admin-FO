
/* ---------- Daftar mahasiswa ---------- */

export type Mahasiswa = {
  id: string;
  nama: string;
  nim: string;
  fakultas: string;
  disability: string;
};

export type SortDirection = "asc" | "desc" | null;

/* ---------- Jadwal kuliah ---------- */

export type Matkul = {
  sks: string;
  jam: string;
  nama: string;
  lokasi: string;
  gedung: string;
};

export type JadwalHari = {
  hari: string;
  matkul: Matkul[];
};
