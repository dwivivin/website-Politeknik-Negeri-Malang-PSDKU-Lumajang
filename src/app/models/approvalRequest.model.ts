export interface approvalRequest {
  id?: number;
  id_approval_request?: number;
  action?: string;
  nama_tabel?: string;
  status?: string;
  payload: {
    nama?: string;
    karir?: string;
    idProdi?: string;
    jenjang?: string;
    deskripsi?: string;
    gambarUrl?: string;
    tanggal?: string;
    judul?: string;
    file?: string;
    [key: string]: any; // Allow other dynamic fields
  };
  target_id?: string | null;
  user?: {
    nama: string | null;
  };
}
