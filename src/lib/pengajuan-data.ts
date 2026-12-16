import {
  getPendingPermissions,
  mapPermissionsToPengajuan,
} from "@/lib/permissions";
import { dummyPengajuan } from "@/lib/pengajuan-dummy";
import type { Pengajuan } from "@/types/pengajuan";

// false = menggunakan backend
// true  = menggunakan empat data dummy
export const USE_DUMMY_PENGAJUAN = false;

export async function getPengajuanItems(): Promise<Pengajuan[]> {
  if (USE_DUMMY_PENGAJUAN) {
    return dummyPengajuan;
  }

  const response = await getPendingPermissions();
  return mapPermissionsToPengajuan(response.data);
}

