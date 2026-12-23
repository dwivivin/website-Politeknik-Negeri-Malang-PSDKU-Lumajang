import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormKerjasamaComponent } from '../../../components/modals/form-kerjasama/form-kerjasama.component';

type KerjasamaItem = {
  id_approval_request?: number;
  id?: number;
  mitra: string;
  alamat: string;
  telepon: string;
  email: string;
  logo: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

@Component({
  selector: 'app-kerjasama',
  standalone: true,
  imports: [CommonModule, FormsModule, FormKerjasamaComponent],
  templateUrl: './kerjasama.component.html',
  styleUrl: './kerjasama.component.css',
})
export class KerjasamaComponent {
  searchTerm = '';
  showModal = false;

  form = {
    mitra: '',
    alamat: '',
    telepon: '',
    email: '',
    logoName: '',
  };

  data: KerjasamaItem[] = [
    {
      mitra: 'PT Gojek Indonesia',
      alamat: 'Jl. Kemang Timur No. 99, Jakarta',
      telepon: '021-1234-5678',
      email: 'hr@gojek.com',
      logo: 'gojek.png',
      status: 'Pending',
    },
    {
      mitra: 'PT Telkom Indonesia',
      alamat: 'Jl. Japati No. 1, Bandung',
      telepon: '0274-555-889',
      email: 'kerjasama@telkom.co.id',
      logo: 'telkom.png',
      status: 'Approved',
    },
  ];

  getBadgeClass(status: KerjasamaItem['status'] | string): string {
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
