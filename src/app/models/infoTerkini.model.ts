export interface infoTerkini {
  // data baris approval request (halaman admin)
  id?: number;
  id_approval_request?: number;
  nama_tabel?: string;
  status?: string; // status approval: Pending, Approved, dst.
  payload?: any;
  user?: any;

  // data info terkini (API publik)
  id_info_terkini?: number;
  teks?: string;
  link?: string;
  statusTampil?: string; // 'Aktif' | 'Nonaktif'
}
