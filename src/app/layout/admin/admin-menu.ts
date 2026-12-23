export interface MenuItem {
  title: string;
  icon?: string;
  link?: string;
  type: 'header' | 'link' | 'dropdown';
  active?: boolean;
  isOpen?: boolean;
  children?: MenuItem[];
  badge?: string;
  disabled?: boolean;
  roles?: string[];
}

/**
 * ADMIN MENU STRUCTURE
 * Based on best practices from TailAdmin, Metronic, and university CMS patterns:
 *
 * 1. Dashboard (Overview) - Always first
 * 2. Content Management (Berita/News) - High usage, top priority
 * 3. Academic Data (Dosen, Jadwal) - Core operations
 * 4. Student Affairs (Mahasiswa, Alumni, UKM)
 * 5. Admissions (PMB) - Seasonal but important
 * 6. Settings - Always last
 */
export const ADMIN_MENU: MenuItem[] = [
  // ========== MAIN ==========
  {
    title: 'MAIN',
    type: 'header',
  },
  {
    title: 'Dashboard',
    icon: 'fa-solid fa-house',
    link: '/admin/dashboard',
    type: 'link',
    roles: ['super_admin'],
  },
  {
    title: 'Dashboard',
    icon: 'fa-solid fa-house',
    link: '/admin/dashboard',
    type: 'link',
    roles: ['admin_prodi'],
  },
  {
    title: 'Dashboard',
    icon: 'fa-solid fa-house',
    link: '/admin/dashboard',
    type: 'link',
    roles: ['admin_manajerial'],
  },
  {
    title: 'Dashboard',
    icon: 'fa-solid fa-house',
    link: '/admin/dashboard',
    type: 'link',
    roles: ['admin_kemahasiswaan'],
  },
  // ========== APPROVE ==========
  {
    title: 'NOTIFIKASI',
    type: 'header',
  },
  // ========== Accept-Reject ==========
  {
    title: 'Approval Request',
    icon: 'fa-solid fa-file-circle-check',
    link: '/admin/approvalRequest',
    type: 'link',
    roles: ['super_admin'],
  },

  // ========== EDITING ==========
  {
    title: 'KELOLA',
    type: 'header',
  },

  // ========== CONTENT (High Priority - Frequently Used) ==========

  {
    title: 'Data',
    icon: 'fa-solid fa-database',
    type: 'dropdown',
    isOpen: false,
    children: [
      {
        title: 'Program Studi',
        link: '/admin/prodi',
        type: 'link',
        roles: ['super_admin', 'admin_manajerial'],
      },
      {
        title: 'Kerjasama',
        link: '/admin/kerjasama',
        type: 'link',
        roles: ['super_admin', 'admin_manajerial'],
      },
      {
        title: 'Sarpras',
        link: '/admin/sarpras',
        type: 'link',
        roles: ['super_admin', 'admin_manajerial'],
      },
      {
        title: 'Info Terkini',
        link: '/admin/info-terkini',
        type: 'link',
        roles: ['super_admin', 'admin_manajerial'],
      },
    ],
  },

  // ========== CONTENT ==========
  {
    title: 'Konten',
    icon: 'fa-solid fa-newspaper',
    type: 'dropdown',
    isOpen: false,
    children: [
      {
        title: 'Pengumuman',
        link: '/admin/pengumuman',
        type: 'link',
        roles: ['super_admin', 'admin_kemahasiswaan', 'admin_manajerial', 'admin_prodi'],
      },

      {
        title: 'Berita',
        link: '/admin/berita',
        type: 'link',
        roles: ['super_admin', 'admin_kemahasiswaan', 'admin_manajerial', 'admin_prodi'],
      },
      {
        title: 'Lowongan Kerja',
        link: '/admin/lowongan',
        type: 'link',
        roles: ['super_admin', 'admin_manajerial', 'admin_prodi'],
      },
    ],
  },

  // ========== ACADEMIC ==========
  {
    title: 'Akademik',
    icon: 'fa-solid fa-graduation-cap',
    type: 'dropdown',
    isOpen: false,
    children: [
      {
        title: 'Pedoman Akademik',
        link: '/admin/pedoman',
        type: 'link',
        roles: ['super_admin'],
      },
      {
        title: 'Kurikulum',
        link: '/admin/kurikulum',
        type: 'link',
        roles: ['super_admin', 'admin_prodi'],
      },
      {
        title: 'Mata Kuliah',
        link: '/admin/mata-pelajaran',
        type: 'link',
        roles: ['super_admin', 'admin_prodi'],
      },
      {
        title: 'Jadwal Kuliah',
        link: '/admin/jadwal',
        type: 'link',
        roles: ['super_admin', 'admin_prodi'],
      },
      {
        title: 'Kalender Akademik',
        link: '/admin/kalender-akademik',
        type: 'link',
        roles: ['admin_manajerial'],
      },
      {
        title: 'Dosen',
        link: '/admin/dosen',
        type: 'link',
        roles: ['super_admin', 'admin_prodi'],
      },
    ],
  },

  // ========== STUDENT AFFAIRS ==========
  {
    title: 'Kemahasiswaan',
    icon: 'fa-solid fa-users',
    type: 'dropdown',
    isOpen: false,
    children: [
      {
        title: 'PMB',
        link: '/admin/pmb',
        type: 'link',
        roles: ['super_admin', 'admin_manajerial'],
      },
      {
        title: 'Mahasiswa',
        link: '/admin/mahasiswa',
        type: 'link',
        roles: ['super_admin', 'admin_prodi'],
      },
      {
        title: 'Alumni',
        link: '/admin/alumni',
        type: 'link',
        roles: ['super_admin', 'admin_prodi'],
      },
      {
        title: 'Organisasi',
        link: '/admin/ormawa',
        type: 'link',
        roles: ['super_admin', 'admin_kemahasiswaan'],
      },
      {
        title: 'UKM',
        link: '/admin/ukm',
        type: 'link',
        roles: ['super_admin', 'admin_kemahasiswaan'],
      },
      {
        title: 'Galeri Organisasi & UKM',
        link: '/admin/galeri',
        type: 'link',
        roles: ['super_admin', 'admin_kemahasiswaan'],
      },
    ],
  },

  // ========== SETTINGS (Always Last) ==========
  {
    title: 'PENGATURAN',
    type: 'header',
  },
  {
    title: 'Settings',
    icon: 'fa-solid fa-gear',
    link: '/admin/settings',
    type: 'link',
    badge: 'Soon',
    disabled: true,
    roles: ['super_admin', 'admin_kemahasiswaan', 'admin_prodi', 'admin_manajerial'],
  },
  {
    title: 'Users',
    icon: 'fa-solid fa-users-gear',
    link: '/admin/users',
    type: 'link',
    badge: 'Soon',
    disabled: true,
    roles: ['super_admin', 'admin_kemahasiswaan', 'admin_prodi', 'admin_manajerial'],
  },
];
