import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../../../services/auth.service';
import { DashboardService } from '../../../../services/dashboard.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-view.component.html',
  styleUrls: ['./dashboard-view.component.css'],
})
export class DashboardViewComponent implements OnInit {
  admin: any;
  displayName = 'Admin';
  loading = true;

  @Input() pendingTasks = 0;

  // Stats
  totalDosen = 0;
  totalHadir = 0;
  totalOffline = 0;
  totalBerita = 0;
  totalMahasiswa = 0;

  // Dynamic Stat Cards Configuration
  statCards: any[] = [];

  // Calendar Logic
  today = new Date();
  currentMonth = this.today.toLocaleString('default', { month: 'long' });
  currentYear = this.today.getFullYear();
  calendarDays: number[] = [];

  // Chart Data (will be dynamic later)
  attendanceChart = [
    { day: 'Sen', value: 85 },
    { day: 'Sel', value: 92 },
    { day: 'Rab', value: 78 },
    { day: 'Kam', value: 95 },
    { day: 'Jum', value: 88 },
    { day: 'Sab', value: 60 },
  ];

  constructor(
    private auth: AuthService,
    private dashboardService: DashboardService,
  ) {}

  ngOnInit(): void {
    this.admin = this.auth.getLoggedInUser();
    this.displayName = this.getDisplayName();
    this.generateCalendar();
    this.initializeStatCards();
    this.loadData();
  }

  initializeStatCards() {
    // Initialize with placeholder values - will be updated when data loads
    this.statCards = [
      {
        title: 'Total Mahasiswa',
        value: '-',
        icon: 'fa-solid fa-graduation-cap',
        iconBgClass: 'bg-blue-50',
        iconTextClass: 'text-blue-600',
        progress: 0,
        progressLabel: 'Active this semester',
      },
      {
        title: 'Total Dosen',
        value: '-',
        icon: 'fa-solid fa-chalkboard-user',
        iconBgClass: 'bg-orange-50',
        iconTextClass: 'text-orange-500',
        progress: 0,
        progressLabel: 'Present today',
      },
      {
        title: 'Kehadiran',
        value: '-',
        icon: 'fa-solid fa-chart-line',
        iconBgClass: 'bg-green-50',
        iconTextClass: 'text-green-500',
        trend: { value: '+0%', direction: 'neutral', label: 'vs last month' },
      },
      {
        title: 'Berita Terbaru',
        value: '-',
        icon: 'fa-solid fa-newspaper',
        iconBgClass: 'bg-purple-50',
        iconTextClass: 'text-purple-500',
        subtitle: 'Total artikel',
      },
    ];
  }

  loadData() {
    this.loading = true;
    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        this.totalDosen = stats.totalDosen;
        this.totalHadir = stats.totalHadir;
        this.totalOffline = this.totalDosen - this.totalHadir;
        this.totalBerita = stats.totalBerita;
        this.totalMahasiswa = stats.totalMahasiswa;

        // Update stat cards with real data
        this.updateStatCards();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  updateStatCards() {
    const attendancePercent = this.totalDosen > 0 ? Math.round((this.totalHadir / this.totalDosen) * 100) : 0;

    this.statCards = [
      {
        title: 'Total Mahasiswa',
        value: this.totalMahasiswa.toLocaleString('id-ID'), // Format to locale string
        icon: 'fa-solid fa-graduation-cap',
        iconBgClass: 'bg-blue-50',
        iconTextClass: 'text-blue-600',
        progress: 75,
        progressLabel: 'Active this semester',
      },
      {
        title: 'Total Dosen',
        value: this.totalDosen,
        icon: 'fa-solid fa-chalkboard-user',
        iconBgClass: 'bg-orange-50',
        iconTextClass: 'text-orange-500',
        progress: attendancePercent,
        progressLabel: `${this.totalHadir} Present today`,
      },
      {
        title: 'Kehadiran',
        value: `${attendancePercent}%`,
        icon: 'fa-solid fa-chart-line',
        iconBgClass: 'bg-green-50',
        iconTextClass: 'text-green-500',
        trend: {
          value: attendancePercent > 80 ? '+2.4%' : '-1.2%',
          direction: attendancePercent > 80 ? 'up' : 'down',
          label: 'vs last month',
        },
      },
      {
        title: 'Berita Terbaru',
        value: this.totalBerita.toString(),
        icon: 'fa-solid fa-newspaper',
        iconBgClass: 'bg-purple-50',
        iconTextClass: 'text-purple-500',
        subtitle: 'Total artikel',
      },
    ];
  }

  generateCalendar() {
    const daysInMonth = new Date(this.today.getFullYear(), this.today.getMonth() + 1, 0).getDate();
    this.calendarDays = [];
    for (let i = 1; i <= daysInMonth; i++) {
      this.calendarDays.push(i);
    }
  }

  private getDisplayName(): string {
    const role = (this.auth.getRole() || '').trim().toLowerCase();
    const normalizedRole = role.replace(/_/g, '-');
    const roleMap: Record<string, string> = {
      admin: 'Admin',
      'admin-prodi': 'Admin Prodi',
      'admin-manajerial': 'Admin Manajerial',
      'admin-kemahasiswaan': 'Admin Kemahasiswaan',
    };

    return roleMap[normalizedRole] || this.admin?.nama || this.admin?.username || 'Admin';
  }
}
