export interface mataKuliah {
  id_approval_request?: number;
  status?: string;
  nama_tabel?: string;
  payload?: any;

  id?: number;
  kode?: string;
  nama?: string;
  sks_teori?: number;
  sks_praktikum?: number;
  jam?: number;
  jenis?: 'Wajib' | 'Pilihan';
  kurikulum?: any;
  id_kurikulum?: number;
  nama_kurikulum?: string;
  id_prodi?: number;
}
