
import { getAuthToken } from "./auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

// Struktur data mahasiswa dari backend
export type AdminStudent = {
  userId: number;
  studentId: number;
  fullName: string;
  email: string;
  phoneNumber: string | null;
  photoUrl: string | null;
  studentCode: string | null;
  department: string | null;
  disabilityType: string | null;
  supportNeeds: string | null;
  createdAt: string;
};

// Struktur data pendamping dari backend
export type AdminMentor = {
  userId: number;
  mentorId: number;
  fullName: string;
  email: string;
  phoneNumber: string | null;
  photoUrl: string | null;
  studentCode: string | null;
  department: string | null;
  skills: string | null;
};

// Struktur jadwal kuliah mahasiswa dari backend
export type AdminStudentSchedule = {
  id: number;
  courseName: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  location: string | null;
  createdAt: string;
};

// Struktur riwayat pendampingan mahasiswa
export type AdminStudentAssignmentHistory = {
  id: number;
  studentId: number;
  mentorId: number;
  startAt: string;
  endAt: string;
  location: string | null;
  status: string;
  mentor: {
    id: number;
    user: {
      id: number;
      fullName: string;
    };
  };
  attendance: unknown | null;
};

// Struktur data untuk pagination
type PaginatedData<T> = {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

// Fungsi umum untuk request ke backend
async function adminRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API_URL) {
    throw new Error("Alamat backend belum dikonfigurasi.");
  }

  const token = getAuthToken();

  if (!token) {
    throw new Error("Sesi Admin tidak ditemukan. Silakan login kembali.");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Terjadi kesalahan pada server."
    );
  }

  return result.data;
}

// ===============================
// DATA MAHASISWA
// ===============================

// Mengambil daftar mahasiswa
export async function getAdminStudents() {
  const result = await adminRequest<PaginatedData<AdminStudent>>(
    "/api/admin/students?page=1&limit=100"
  );

  return result.items.map((student) => ({
    id: String(student.studentId),
    nama: student.fullName,
    nim: student.studentCode ?? "-",
    fakultas: student.department ?? "-",
    disability: student.disabilityType ?? "-",
  }));
}

// Mengambil detail mahasiswa
export async function getAdminStudentDetail(id: number) {
  return adminRequest<AdminStudent>(
    `/api/admin/students/${id}`
  );
}

// Mengambil jadwal kuliah mahasiswa untuk monitoring Admin
export async function getAdminStudentSchedules(id: number) {
  return adminRequest<AdminStudentSchedule[]>(
    `/api/admin/students/${id}/schedules`
  );
}

// Mengambil riwayat pendampingan mahasiswa untuk monitoring Admin
export async function getAdminStudentAssignmentHistory(id: number) {
  return adminRequest<AdminStudentAssignmentHistory[]>(
    `/api/assignments/students/${id}/history`
  );
}

// Menghapus mahasiswa
// Endpoint DELETE mahasiswa perlu diverifikasi di backend.
export async function deleteAdminStudent(id: number) {
  return adminRequest<{
    studentId: number;
    userId: number;
  }>(`/api/admin/students/${id}`, {
    method: "DELETE",
  });
}

// ===============================
// DATA PENDAMPING
// ===============================

// Mengambil daftar pendamping
export async function getAdminMentors() {
  const result = await adminRequest<PaginatedData<AdminMentor>>(
    "/api/admin/mentors?page=1&limit=100"
  );

  return result.items;
}

// Mengambil detail pendamping
// Menggunakan mentorId.
export async function getAdminMentorDetail(id: number) {
  return adminRequest<AdminMentor>(
    `/api/admin/mentors/${id}`
  );
}

// Menghapus pendamping
// Menggunakan userId sesuai kontrak endpoint backend.
export async function deleteAdminMentor(userId: number) {
  return adminRequest<{
    mentorId: number;
    userId: number;
  }>(`/api/admin/users/${userId}`, {
    method: "DELETE",
  });
}

// Struktur jadwal kuliah pendamping dari backend
export type AdminMentorSchedule = {
  id: number;
  courseName: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  location: string | null;
  createdAt: string;
};

// Mengambil jadwal kuliah pendamping untuk Admin
export async function getAdminMentorSchedules(id: number) {
  return adminRequest<AdminMentorSchedule[]>(
    `/api/admin/mentors/${id}/schedules`
  );
}
