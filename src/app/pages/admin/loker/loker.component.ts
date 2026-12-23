import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormLokerComponent } from '../../../components/modals/form-loker/form-loker.component';

type LokerItem = {
  id_approval_request?: number;
  id?: number;
  posisi: string;
  perusahaan: string;
  lokasi: string;
  industri: string;
  pengalaman: string;
  gaji: string;
  tipe: string;
  kondisi: 'Aktif' | 'Nonaktif';
  status: 'Pending' | 'Approved' | 'Rejected';
  file: string;
  posted: string;
};

@Component({
  selector: 'app-loker-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, FormLokerComponent],
  templateUrl: './loker.component.html',
})
export class LokerComponent {
  searchTerm = '';
  showModal = false;

  form = {
    posisi: '',
    perusahaan: '',
    lokasi: '',
    industri: '',
    pengalaman: '',
    gaji: '',
    tipe: '',
    posted: '',
    fileName: '',
    kondisiActive: true,
  };

  data: LokerItem[] = [
    {
      posisi: 'Software Engineer',
      perusahaan: 'PT Gojek Indonesia',
      lokasi: 'Jakarta',
      industri: 'Technology',
      pengalaman: '1-3 Tahun',
      gaji: 'Rp 15-25 Jt/bln',
      tipe: 'Full-time',
      kondisi: 'Aktif',
      status: 'Pending',
      file: 'Pamflet_loker.png',
      posted: '2 hari lalu',
    },
  ];

  getBadgeClass(status: LokerItem['status'] | string): string {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'Approved':
        return 'bg-green-100 text-green-700';
      case 'Rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  }

  openAddModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }
}
