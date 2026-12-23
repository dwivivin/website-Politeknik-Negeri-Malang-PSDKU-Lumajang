export interface pmbPreviewImage {
  id_preview_image: number;
  image_url: string;
  page_no: number;
}

export interface pmb {
  id_approval_request?: number;
  status?: string;
  nama_tabel?: string;
  payload?: any;

  id_pmb?: number;
  jalur_pendaftaran?: string | null;
  nama_brosur?: string | null;
  kondisi: boolean | string;
  tanggal_mulai?: string | null;
  tanggal_selesai?: string | null;
  file?: string;

  // public
  previewImages?: pmbPreviewImage[];
}
