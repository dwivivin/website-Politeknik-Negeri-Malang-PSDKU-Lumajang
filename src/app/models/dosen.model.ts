import { prodi } from './prodi.model';

export interface dosen {
  id_approval_request?: number;
  status?: string;
  nama_tabel?: string;
  payload?: any;

  id?: number;
  nama?: string;
  nip?: string;
  jabatan_fungsional?: string;
  isActive?: boolean;
  prodi?: prodi | { id: number; nama: string } | null;
  id_prodi?: number;
}
