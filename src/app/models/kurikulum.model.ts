import { prodi } from './prodi.model';

export interface kurikulum {
  id_approval_request?: number;
  status?: string;
  nama_tabel?: string;
  payload?: any;

  id?: number;
  kode?: string;
  tahun_berlaku?: number;
  kondisi?: string;
  prodi?: prodi | null;
}
