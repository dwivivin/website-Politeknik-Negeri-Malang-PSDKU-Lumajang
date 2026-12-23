import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AuthService } from '../../../../services/auth.service';
import { ApprovalRequestService } from '../../../../services/approvalRequest.service';
import { DashboardViewComponent } from '../../shared/dashboard-view/dashboard-view.component';
import { AdminProdiDashboardComponent } from '../dashboard-prodi/dashboard.component';
import { AdminManajerialDashboardComponent } from '../dashboard-manajerial/dashboard.component';
import { AdminKemahasiswaanDashboardComponent } from '../dashboard-kemahasiswaan/dashboard.component';

interface StatCard {
  title: string;
  value: string;
  note: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}

interface ActivityItem {
  id?: number;
  time: string;
  title: string;
  desc: string;
  type: 'info' | 'warning' | 'success';
}

interface ApprovalQueueItem {
  id?: number;
  feature: string;
  requester: string;
  time: string;
  status: string;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    DashboardViewComponent,
    AdminProdiDashboardComponent,
    AdminManajerialDashboardComponent,
    AdminKemahasiswaanDashboardComponent,
  ],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  role = '';
  today = new Date();
  currentViewDate = new Date();
  currentMonth = this.currentViewDate.toLocaleString('en-US', { month: 'long' });
  currentYear = this.currentViewDate.getFullYear();
  calendarDays: {
    dateString: string;
    day: number;
    isCurrentMonth: boolean;
    hasEvent: boolean;
    events: any[];
    isToday: boolean;
  }[] = [];
  todayDate = this.today.getDate();
  todayMonth = this.today.getMonth();
  todayYear = this.today.getFullYear();

  allRequests: any[] = [];
  showEventModal = false;
  selectedDateEvents: any[] = [];
  selectedDateText = '';

  pendingApprovalCount = 0;
  summary = {
    berita: { count: 0, percent: 0 },
    pengumuman: { count: 0, percent: 0 },
    loker: { count: 0, percent: 0 },
    galeri: { count: 0, percent: 0 },
  };

  statCards: StatCard[] = [
    {
      title: 'Total Request',
      value: '0',
      note: 'Semua pengajuan',
      icon: 'fa-solid fa-inbox',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Pending Approval',
      value: '0',
      note: 'Menunggu review',
      icon: 'fa-solid fa-hourglass-half',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Approved',
      value: '0',
      note: 'Disetujui bulan ini',
      icon: 'fa-solid fa-circle-check',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      title: 'Rejected',
      value: '0',
      note: 'Perlu revisi',
      icon: 'fa-solid fa-circle-xmark',
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-600',
    },
  ];

  activities: ActivityItem[] = [];

  approvalQueue: ApprovalQueueItem[] = [];

  constructor(
    private auth: AuthService,
    private approvalService: ApprovalRequestService,
    private cdr: ChangeDetectorRef,
  ) {
    this.role = (this.auth.getRole() || '').trim().toLowerCase();
  }

  ngOnInit(): void {
    if (this.role === 'super_admin') {
      this.generateCalendar();
      this.loadDashboardData();
    }
  }

  generateCalendar(): void {
    const year = this.currentViewDate.getFullYear();
    const month = this.currentViewDate.getMonth();
    this.currentMonth = this.currentViewDate.toLocaleString('en-US', { month: 'long' });
    this.currentYear = year;

    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 (Sun) to 6 (Sat)
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days: typeof this.calendarDays = [];

    // Previous month days
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      days.push({
        dateString: `prev-${daysInPrevMonth - i}`,
        day: daysInPrevMonth - i,
        isCurrentMonth: false,
        hasEvent: false,
        events: [],
        isToday: false,
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      // Find events that match this date
      const currentDateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const dayEvents = this.allRequests.filter((req) => req.payload && req.payload.tanggal === currentDateString);

      const isToday = year === this.todayYear && month === this.todayMonth && i === this.todayDate;

      days.push({
        dateString: currentDateString,
        day: i,
        isCurrentMonth: true,
        hasEvent: dayEvents.length > 0,
        events: dayEvents,
        isToday: isToday,
      });
    }

    // Next month days to fill grid (complete the row)
    const remaining = 7 - (days.length % 7);
    if (remaining < 7) {
      for (let i = 1; i <= remaining; i++) {
        days.push({
          dateString: `next-${i}`,
          day: i,
          isCurrentMonth: false,
          hasEvent: false,
          events: [],
          isToday: false,
        });
      }
    }

    this.calendarDays = days; // Assign once - new reference
  }

  prevMonth(): void {
    this.currentViewDate = new Date(this.currentViewDate.getFullYear(), this.currentViewDate.getMonth() - 1, 1);
    this.generateCalendar();
  }

  nextMonth(): void {
    this.currentViewDate = new Date(this.currentViewDate.getFullYear(), this.currentViewDate.getMonth() + 1, 1);
    this.generateCalendar();
  }

  openEventsModal(item: any): void {
    if (!item.isCurrentMonth || item.events.length === 0) return;
    this.selectedDateEvents = item.events;
    this.selectedDateText = `${item.day} ${this.currentMonth} ${this.currentYear}`;
    this.showEventModal = true;
  }

  closeEventsModal(): void {
    this.showEventModal = false;
  }

  loadDashboardData(): void {
    this.approvalService.getAll().subscribe({
      next: (requests) => {
        this.allRequests = requests;
        this.generateCalendar(); // Generate calendar with loaded events

        // Calculate Stat Cards
        const total = requests.length;
        const pending = requests.filter((r) => r.status?.toLowerCase().startsWith('pending')).length;
        const approved = requests.filter((r) => r.status?.toLowerCase() === 'approved').length;
        const rejected = requests.filter((r) => r.status?.toLowerCase() === 'rejected').length;

        const values = [total.toString(), pending.toString(), approved.toString(), rejected.toString()];

        this.statCards = this.statCards.map((card, i) => ({
          ...card,
          value: values[i],
        }));

        // Calculate Approval Queue
        const pendingRequests = requests.filter((r) => r.status?.toLowerCase().startsWith('pending'));
        this.pendingApprovalCount = pendingRequests.length;

        let beritaCount = 0;
        let pengumumanCount = 0;
        let lokerCount = 0;
        let galeriCount = 0;

        pendingRequests.forEach((r) => {
          const tbl = (r.nama_tabel || '').toLowerCase();
          if (tbl.includes('berita')) beritaCount++;
          else if (tbl.includes('pengumuman')) pengumumanCount++;
          else if (tbl.includes('loker')) lokerCount++;
          else if (tbl.includes('galeri')) galeriCount++;
        });

        const totalPending = this.pendingApprovalCount;
        this.summary = {
          berita: { count: beritaCount, percent: totalPending ? Math.round((beritaCount / totalPending) * 100) : 0 },
          pengumuman: {
            count: pengumumanCount,
            percent: totalPending ? Math.round((pengumumanCount / totalPending) * 100) : 0,
          },
          loker: { count: lokerCount, percent: totalPending ? Math.round((lokerCount / totalPending) * 100) : 0 },
          galeri: { count: galeriCount, percent: totalPending ? Math.round((galeriCount / totalPending) * 100) : 0 },
        };

        this.approvalQueue = pendingRequests
          .map((r) => {
            let featureName = r.nama_tabel || 'Request';
            featureName = featureName.charAt(0).toUpperCase() + featureName.slice(1);

            return {
              id: r.id_approval_request,
              feature: featureName,
              requester: r.user?.nama || 'Admin',
              time: r.action ? r.action.charAt(0).toUpperCase() + r.action.slice(1).toLowerCase() : 'Baru',
              status: r.status || 'Pending',
            };
          })
          .slice(0, 4);

        // Calculate recent Activities
        this.activities = requests
          .map((r) => {
            const actionWord =
              r.action?.toLowerCase() === 'delete'
                ? 'menghapus'
                : r.action?.toLowerCase() === 'update'
                  ? 'mengubah'
                  : 'menambahkan';
            const typeMap: 'info' | 'warning' | 'success' =
              r.status?.toLowerCase() === 'approved'
                ? 'success'
                : r.status?.toLowerCase() === 'rejected'
                  ? 'info'
                  : 'warning';

            let title = `Approval ${r.nama_tabel} ${r.status?.toLowerCase() === 'approved' ? 'disetujui' : r.status?.toLowerCase() === 'rejected' ? 'ditolak' : 'diajukan'}`;
            title = title.charAt(0).toUpperCase() + title.slice(1);

            return {
              id: r.id_approval_request,
              time: 'Baru saja',
              title: title,
              desc: `${r.user?.nama || 'Admin'} ${actionWord} data ${r.nama_tabel || 'fitur'}.`,
              type: typeMap,
            };
          })
          .slice(0, 4);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load dashboard statistics', err);
      },
    });
  }
}
