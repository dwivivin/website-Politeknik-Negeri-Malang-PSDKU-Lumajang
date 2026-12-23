const baseUrl = 'http://localhost:8080';
const deploy = 'https://dxdk2hcj-8080.asse.devtunnels.ms';
export const environment = {
  production: false,
  showDevLogin: true,
  apiBase: `${baseUrl}`,
  apiUrl: `${baseUrl}/api`,
  prodiImageUrl: `${baseUrl}/uploads/prodi/`,
  kalenderAkademikImageUrl: `${baseUrl}/uploads/kalender_akademik/`,
  userImageUrl: `${baseUrl}/uploads/user/`,
  apiApprovalRequest: `${baseUrl}/api/approvalRequest`,
  apiUploads: `${baseUrl}/api/uploads`,
  apiDownload: `${baseUrl}/api/download`,
  apiProdiApproval: `${baseUrl}/api/prodi/approvalRequest`,
  apiPengumumanApproval: `${baseUrl}/api/pengumuman/approvalRequest`,
  apiBeritaApproval: `${baseUrl}/api/berita/approvalRequest`,
  apiPmbApproval: `${baseUrl}/api/pmb/approvalRequest`,
  apikalenderAkademikApproval: `${baseUrl}/api/kalender_akademik/approvalRequest`,
  apiKurikulumApproval: `${baseUrl}/api/kurikulum/approvalRequest`,
  apiDosenApproval: `${baseUrl}/api/dosen/approvalRequest`,
  apiMataKuliahApproval: `${baseUrl}/api/mata-kuliah/approvalRequest`,

  // api guest
  apiKalenderAkademik: `${baseUrl}/api/kalender_akademik`,
  apiPMB: `${baseUrl}/api/pmb`,
  apiBerita: `${baseUrl}/api/berita`,
  apiPengumuman: `${baseUrl}/api/pengumuman`,
};
