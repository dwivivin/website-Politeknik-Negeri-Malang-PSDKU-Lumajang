import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DashboardViewComponent } from '../../shared/dashboard-view/dashboard-view.component';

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
  selector: 'app-admin-manajerial-dashboard',
  standalone: true,
  imports: [CommonModule, DashboardViewComponent],
  templateUrl: './dashboard.component.html',
})
export class AdminManajerialDashboardComponent {
  today = new Date();
  currentMonth = this.today.toLocaleString('en-US', { month: 'long' });
  currentYear = this.today.getFullYear();
  calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  statCards: StatCard[] = [
    {
      title: 'Total Berita',
      value: '24',
      note: 'Artikel terpublikasi',
      icon: 'fa-solid fa-newspaper',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Total Pengumuman',
      value: '18',
      note: 'Pengumuman aktif',
      icon: 'fa-solid fa-bullhorn',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Total Loker',
      value: '12',
      note: 'Lowongan aktif',
      icon: 'fa-solid fa-briefcase',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      title: 'Total Kalender',
      value: '3',
      note: 'Kalender akademik',
      icon: 'fa-solid fa-calendar-days',
      iconBg: 'bg-violet-50',
      iconColor: 'text-violet-600',
    },
  ];

  activities: ActivityItem[] = [
    {
      time: '15 menit lalu',
      title: 'Berita baru menunggu approval',
      desc: '“Polinema raih penghargaan inovasi”.',
      type: 'warning',
    },
    {
      time: '1 jam lalu',
      title: 'Pengumuman dipublikasikan',
      desc: 'Pengumuman jadwal ujian tengah semester.',
      type: 'success',
    },
    {
      time: '3 jam lalu',
      title: 'Lowongan kerja direvisi',
      desc: 'Perubahan deskripsi posisi UI/UX Designer.',
      type: 'info',
    },
  ];
}
