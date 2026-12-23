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
  selector: 'app-admin-kemahasiswaan-dashboard',
  standalone: true,
  imports: [CommonModule, DashboardViewComponent],
  templateUrl: './dashboard.component.html',
})
export class AdminKemahasiswaanDashboardComponent {
  today = new Date();
  currentMonth = this.today.toLocaleString('en-US', { month: 'long' });
  currentYear = this.today.getFullYear();
  calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  statCards: StatCard[] = [
    {
      title: 'Total Organisasi',
      value: '12',
      note: 'Organisasi aktif',
      icon: 'fa-solid fa-people-group',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Total UKM',
      value: '10',
      note: 'UKM aktif',
      icon: 'fa-solid fa-flag',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Total Galeri',
      value: '48',
      note: 'Dokumentasi kegiatan',
      icon: 'fa-solid fa-images',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      title: 'Total Alumni',
      value: '320',
      note: 'Alumni terdata',
      icon: 'fa-solid fa-user-graduate',
      iconBg: 'bg-violet-50',
      iconColor: 'text-violet-600',
    },
  ];

  activities: ActivityItem[] = [
    {
      time: '20 menit lalu',
      title: 'Galeri UKM menunggu approval',
      desc: 'Upload dokumentasi “Latihan Paduan Suara”.',
      type: 'warning',
    },
    {
      time: '1 jam lalu',
      title: 'Data organisasi diperbarui',
      desc: 'Himpunan Mahasiswa Teknologi Informasi.',
      type: 'success',
    },
    {
      time: '3 jam lalu',
      title: 'Alumni baru ditambahkan',
      desc: 'Batch 2025 Prodi Akuntansi.',
      type: 'info',
    },
  ];
}
