export interface sarpras {
  // data baris approval request (halaman admin)
  id?: number;
  id_approval_request?: number;
  nama_tabel?: string;
  status?: string; // status approval: Pending, Approved, dst.
  payload?: any;
  user?: any;

  // data sarpras (API publik)
  id_sarpras?: number;
  judul?: string;
  slug?: string;
  kategori?: string; // 'akademik' | 'non-akademik'
  deskripsi?: string;
  lokasi?: string;
  statusFasilitas?: string; // 'Aktif' | 'Nonaktif'
  fasilitas?: string; // satu item per baris
  file?: string;
}
