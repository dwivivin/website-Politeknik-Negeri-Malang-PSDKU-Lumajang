//app.routes.ts
import { Routes } from '@angular/router';
import { AuthGuard, GuestGuard } from './guards/auth.guard';
import { PublicLayoutComponent as PublicLayout } from './layout/public/public-layout/public-layout.component';
import { AdminLayoutComponent as AdminLayout } from './layout/admin/admin-layout/admin-layout.component';
import { NotFoundComponent } from './pages/public/not-found/not-found.component';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [GuestGuard],
    loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  //Routes Fitur Guest
  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/public/home/home.component').then((m) => m.HomeComponent),
      },
      {
        path: 'visit',
        loadComponent: () => import('./pages/public/home/detail-page/visit.component').then((m) => m.VisitComponent),
      },
      {
        path: 'tentang-kami',
        loadComponent: () =>
          import('./pages/public/tentang-kami/tentang-kami.component').then((m) => m.TentangKamiComponent),
      },
      {
        path: 'visi-misi',
        loadComponent: () => import('./pages/public/visi-misi/visi-misi.component').then((m) => m.VisiMisiComponent),
      },
      {
        path: 'sarana-prasarana',
        loadComponent: () =>
          import('./pages/public/sarana-prasarana/sarana-prasarana.component').then((m) => m.SaranaPrasaranaComponent),
      },
      {
        path: 'sarana-prasarana/:slug',
        loadComponent: () =>
          import('./pages/public/sarana-prasarana/detail-sarpras/detail-sarpras.component').then(
            (m) => m.DetailSarprasComponent,
          ),
      },
      {
        path: 'struktur-organisasi',
        loadComponent: () =>
          import('./pages/public/struktur-organisasi/struktur-organisasi.component').then(
            (m) => m.StrukturOrganisasiComponent,
          ),
      },
      {
        path: 'berita/:slug',
        loadComponent: () =>
          import('./pages/public/berita/detail/detail.component').then((m) => m.BeritaDetailComponent),
      },
      {
        path: 'berita',
        loadComponent: () => import('./pages/public/berita/berita.component').then((m) => m.BeritaPageComponent),
      },
      {
        path: 'data-dosen',
        loadComponent: () => import('./pages/public/data-dosen/data-dosen.component').then((m) => m.DataDosenComponent),
      },
      {
        path: 'dosen/:id', // :id adalah parameter dinamis
        loadComponent: () =>
          import('./pages/public/dosen-detail/dosen-detail.component').then((m) => m.DosenDetailComponent),
      },
      // {
      //   path: 'dosen-detail/:id',
      //   loadComponent: () =>
      //     import('./pages/public/dosen-detail/dosen-detail.component').then(m => m.DosenDetailComponent),
      // },
      {
        path: 'jadwal/:id', // :id adalah parameter dinamis
        loadComponent: () =>
          import('./pages/public/jadwal-detail/jadwal-detail.component').then((m) => m.JadwalDetailComponent),
      },
      {
        path: 'jadwal-page',
        loadComponent: () =>
          import('./pages/public/jadwal-page/jadwal-page.component').then((m) => m.JadwalPageComponent),
      },
      {
        path: 'job-portal',
        loadComponent: () => import('./pages/public/job-portal/job-portal.component').then((m) => m.JobPortalComponent),
      },
      {
        path: 'jurnal',
        loadComponent: () => import('./pages/public/jurnal/jurnal.component').then((m) => m.JurnalComponent),
      },
      {
        path: 'kurikulum',
        loadComponent: () => import('./pages/public/kurikulum/kurikulum.component').then((m) => m.KurikulumComponent),
      },
      {
        path: 'kurikulum2',
        loadComponent: () =>
          import('./pages/public/kurikulum-dua/kurikulum-dua.component').then((m) => m.KurikulumDuaComponent),
      },
      {
        path: 'kurikulum/:code',
        loadComponent: () =>
          import('./pages/public/kurikulum-detail/kurikulum-detail.component').then((m) => m.KurikulumDetailComponent),
      },
      {
        path: 'mahasiswa',
        loadComponent: () => import('./pages/public/mahasiswa/mahasiswa.component').then((m) => m.MahasiswaComponent),
      },
      {
        path: 'alumni',
        loadComponent: () => import('./pages/public/alumni/alumni.component').then((m) => m.AlumniComponent),
      },
      {
        path: 'pmb',
        loadComponent: () => import('./pages/public/pmb/pmb.component').then((m) => m.PmbComponent),
      },
      {
        path: 'prodi/:id',
        loadComponent: () =>
          import('./pages/public/prodi-detail/prodi-detail.component').then((m) => m.ProdiDetailComponent),
      },
      {
        path: 'prodi-page',
        loadComponent: () => import('./pages/public/prodi-page/prodi-page.component').then((m) => m.ProdiPageComponent),
      },
      {
        path: 'ukm-page',
        loadComponent: () => import('./pages/public/ukm-page/ukm-page.component').then((m) => m.UkmPageComponent),
      },
      {
        path: 'ukm-detail/:id',
        loadComponent: () => import('./pages/public/ukm-detail/ukm-detail.component').then((m) => m.UkmDetailComponent),
      },
      {
        path: 'kalender',
        loadComponent: () => import('./pages/public/kalender/kalender.component').then((m) => m.KalenderComponent),
      },
    ],
  },

  //Routes Fitur Admin
  {
    path: 'admin',
    canActivate: [AuthGuard],
    component: AdminLayout,
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/admin/dashboard/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'approvalRequest',
        loadComponent: () =>
          import('./pages/admin/approvalRequest/approval-admin.component').then((m) => m.ApprovalAdminComponent),
      },
      {
        path: 'prodi',
        loadComponent: () => import('./pages/admin/prodi/prodi.component').then((m) => m.ProdiComponent),
      },
      {
        path: 'kerjasama',
        loadComponent: () => import('./pages/admin/kerjasama/kerjasama.component').then((m) => m.KerjasamaComponent),
      },
      {
        path: 'pengumuman',
        loadComponent: () => import('./pages/admin/pengumuman/pengumuman.component').then((m) => m.PengumumanComponent),
      },
      {
        path: 'berita',
        loadComponent: () => import('./pages/admin/berita/berita.component').then((m) => m.BeritaComponent),
      },
      {
        path: 'sarpras',
        loadComponent: () => import('./pages/admin/sarpras/sarpras.component').then((m) => m.SarprasComponent),
      },
      {
        path: 'info-terkini',
        loadComponent: () =>
          import('./pages/admin/info-terkini/info-terkini.component').then((m) => m.InfoTerkiniComponent),
      },
      {
        path: 'kurikulum',
        loadComponent: () => import('./pages/admin/kurikulum/kurikulum.component').then((m) => m.KurikulumComponent),
      },
      {
        path: 'mata-pelajaran',
        loadComponent: () =>
          import('./pages/admin/mata-pelajaran/mata-pelajaran.component').then((m) => m.MataPelajaranComponent),
      },
      {
        path: 'dosen',
        loadComponent: () => import('./pages/admin/dosen/dosen.component').then((m) => m.DosenComponent),
      },
      {
        path: 'mahasiswa',
        loadComponent: () => import('./pages/admin/mahasiswa/mahasiswa.component').then((m) => m.MahasiswaComponent),
      },
      {
        path: 'alumni',
        loadComponent: () => import('./pages/admin/alumni/alumni.component').then((m) => m.AlumniComponent),
      },
      {
        path: 'ormawa',
        loadComponent: () => import('./pages/admin/ormawa/ormawa.component').then((m) => m.OrmawaComponent),
      },
      {
        path: 'ukm',
        loadComponent: () => import('./pages/admin/ukm/ukm.component').then((m) => m.UkmComponent),
      },
      {
        path: 'jurnal',
        loadComponent: () => import('./pages/admin/jurnal/jurnal.component').then((m) => m.JurnalComponent),
      },
      {
        path: 'jadwal',
        loadComponent: () => import('./pages/admin/jadwal/jadwal.component').then((m) => m.JadwalComponent),
      },
      {
        path: 'lowongan',
        loadComponent: () => import('./pages/admin/loker/loker.component').then((m) => m.LokerComponent),
      },
      {
        path: 'pmb',
        loadComponent: () => import('./pages/admin/pmb/pmb.component').then((m) => m.PmbComponent),
      },
      {
        path: 'pedoman',
        loadComponent: () => import('./pages/admin/pedoman/pedoman.component').then((m) => m.PedomanComponent),
      },
      {
        path: 'kalender-akademik',
        loadComponent: () =>
          import('./pages/admin/kalender-akademik/kalender-akademik.component').then(
            (m) => m.KalenderAkademikComponent,
          ),
      },
      {
        path: 'galeri',
        loadComponent: () => import('./pages/admin/galeri/galeri.component').then((m) => m.GaleriComponent),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },

  // 404 Not Found Route - HARUS DI PALING AKHIR!
  {
    path: '**',
    component: NotFoundComponent,
  },
];
