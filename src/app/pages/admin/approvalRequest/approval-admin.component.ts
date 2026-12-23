import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { approvalRequest } from '../../../models/approvalRequest.model';
import { ApprovalRequestService } from '../../../services/approvalRequest.service';
import { StatusComponent } from '../../../components/status';
import { ModalsBeritaComponent } from '../../../components/modals/berita/berita.component';
import { ModalsSarprasComponent } from '../../../components/modals/sarpras/sarpras.component';
import { ModalsInfoTerkiniComponent } from '../../../components/modals/info-terkini/info-terkini.component';
import { ModalsPengumumanComponent } from '../../../components/modals/pengumuman/pengumuman.component';
import { ModalsProdiComponent } from '../../../components/modals/prodi/prodi.component';
import { ModalsPmbComponent } from '../../../components/modals/pmb/pmb.component';
import { ModalsKalenderAkademikComponent } from '../../../components/modals/kalender-akademik/kalender-akademik.component';
import { ModalsKurikulumComponent } from '../../../components/modals/kurikulum/kurikulum.component';
import { ModalsDosenComponent } from '../../../components/modals/dosen/dosen.component';

@Component({
  selector: 'app-approval-admin',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    StatusComponent,
    ModalsBeritaComponent,
    ModalsSarprasComponent,
    ModalsInfoTerkiniComponent,
    ModalsPengumumanComponent,
    ModalsProdiComponent,
    ModalsPmbComponent,
    ModalsKalenderAkademikComponent,
    ModalsKurikulumComponent,
    ModalsDosenComponent,
  ],
  templateUrl: './approval-admin.component.html',
})
export class ApprovalAdminComponent {
  showModal = false;
  env = environment;
  approvalRequestData: approvalRequest[] = [];
  filteredRequestData: approvalRequest[] = [];
  selectedRequestData: approvalRequest | null = null;

  currentFilter: string = 'Semua';
  searchQuery: string = '';

  constructor(
    private approval: ApprovalRequestService,
    private cdr: ChangeDetectorRef,
  ) {}

  get pendingCount(): number {
    return this.approvalRequestData.filter((d) => ['Pending', 'Pending_Update', 'Pending_Delete'].includes(d.status!))
      .length;
  }

  load() {
    this.approval.getAll().subscribe((data) => {
      this.approvalRequestData = data;
      this.applyFilters();
      this.cdr.detectChanges();
    });
  }

  setFilter(filter: string) {
    this.currentFilter = filter;
    this.applyFilters();
  }

  applyFilters() {
    let temp = this.approvalRequestData;

    // Filter by search query
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      temp = temp.filter(
        (item) => item.nama_tabel?.toLowerCase().includes(q) || item.user?.nama?.toLowerCase().includes(q),
      );
    }

    // Filter by status
    if (this.currentFilter === 'Menunggu Persetujuan') {
      temp = temp.filter((item) => ['Pending', 'Pending_Update', 'Pending_Delete'].includes(item.status!));
    } else if (this.currentFilter === 'Disetujui') {
      temp = temp.filter((item) => item.status === 'Approved');
    } else if (this.currentFilter === 'Ditolak') {
      temp = temp.filter((item) => item.status === 'Rejected');
    }

    this.filteredRequestData = temp;
  }

  ngOnInit(): void {
    this.load();
  }

  openModal(row: approvalRequest) {
    this.selectedRequestData = row;
    switch (this.selectedRequestData.nama_tabel) {
      case 'pengumuman':
        this.selectedRequestData.nama_tabel = 'pengumuman';
        this.showModal = true;
        break;
      case 'prodi':
        this.selectedRequestData.nama_tabel = 'prodi';
        this.showModal = true;
        break;
      case 'berita':
        this.selectedRequestData.nama_tabel = 'berita';
        this.showModal = true;
        break;
      case 'sarpras':
        this.selectedRequestData.nama_tabel = 'sarpras';
        this.showModal = true;
        break;
      case 'info_terkini':
        this.selectedRequestData.nama_tabel = 'info_terkini';
        this.showModal = true;
        break;
      case 'pmb':
        this.selectedRequestData.nama_tabel = 'pmb';
        this.showModal = true;
        break;
      case 'kalender_akademik':
        this.selectedRequestData.nama_tabel = 'kalender_akademik';
        this.showModal = true;
        break;
      case 'kurikulum':
        this.selectedRequestData.nama_tabel = 'kurikulum';
        this.showModal = true;
        break;
      case 'dosen':
        this.selectedRequestData.nama_tabel = 'dosen';
        this.showModal = true;
        break;
      default:
        return alert('Modal Belum Tersedia');
    }
  }

  closeModal(): void {
    this.showModal = false;
  }

  approveRequest(id: number, nama_tabel: string) {
    this.approval.approve(id, nama_tabel).subscribe({
      next: (res) => {
        this.load();
        alert(res.message);
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert(err?.error?.message ?? 'Gagal approve');
      },
    });
  }

  rejectRequest(id: number) {
    this.approval.reject(id).subscribe({
      next: (res) => {
        this.load();
        alert(res.message);
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert(err?.error?.message ?? 'Gagal Reject');
      },
    });
  }

  delete(id: number) {
    if (!confirm('Yakin ingin menghapus data ini?')) return;

    this.approval.deleteApproval(id).subscribe({
      next: (res: { message: string }) => {
        this.approvalRequestData = this.approvalRequestData.filter((r) => r.id_approval_request !== id);
        this.applyFilters();
        alert(res.message);
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        alert(err?.error?.message ?? 'Gagal hapus');
      },
    });
  }

  // edit yang sudah ke approve
  update(id: number, nama_tabel: string) {
    this.approval.applyUpdate(id, nama_tabel).subscribe({
      next: (res: { message: string }) => {
        this.load();
        alert(res.message);
        this.cdr.detectChanges();
      },
      error: (err: any) => alert(err?.error?.message ?? 'Gagal update'),
    });
  }
}
