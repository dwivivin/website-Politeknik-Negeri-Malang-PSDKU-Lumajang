import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
// import { DashboardViewComponent } from '../shared/dashboard-view/dashboard-view.component';

interface StatCard {
  title: string;
  value: string;
  note: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}

interface ActivityItem {
  time: string;
  title: string;
  desc: string;
  type: 'info' | 'warning' | 'success';
}

@Component({
  selector: 'app-admin-prodi-dashboard',
  standalone: true,
  // imports: [CommonModule, DashboardViewComponent],
  templateUrl: './dashboard.component.html',
})
export class AdminProdiDashboardComponent {
  today = new Date();
  currentMonth = this.today.toLocaleString('en-US', { month: 'long' });
  currentYear = this.today.getFullYear();
  calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  statCards: StatCard[] = [
    {
      title: 'Total Prodi',
      value: '4',
      note: 'Program studi aktif',
      icon: 'fa-solid fa-graduation-cap',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Total Kurikulum',
      value: '6',
      note: 'Dokumen kurikulum',
      icon: 'fa-solid fa-book-open',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Total Dosen',
      value: '28',
      note: 'Dosen aktif',
      icon: 'fa-solid fa-user-tie',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      title: 'Total Mahasiswa',
      value: '612',
      note: 'Mahasiswa terdaftar',
      icon: 'fa-solid fa-users',
      iconBg: 'bg-violet-50',
      iconColor: 'text-violet-600',
    },
  ];

  activities: ActivityItem[] = [
    {
      time: '10 menit lalu',
      title: 'Approval pengumuman ditolak',
      desc: 'Pengumuman “Kegiatan PKL” perlu revisi.',
      type: 'warning',
    },
    {
      time: '1 jam lalu',
      title: 'Kurikulum baru diajukan',
      desc: 'Kurikulum 2024 Prodi Teknologi Informasi.',
      type: 'info',
    },
    {
      time: '3 jam lalu',
      title: 'Data dosen diperbarui',
      desc: 'Profil dosen atas nama Dr. Budi Santoso.',
      type: 'success',
    },
  ];
}
