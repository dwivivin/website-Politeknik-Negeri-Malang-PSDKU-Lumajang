import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormPedomanComponent } from '../../../components/modals/form-pedoman/form-pedoman.component';

type PedomanItem = {
  id_approval_request?: number;
  id?: number;
  prodi: string;
  jenjang: 'Diploma III' | 'Diploma IV';
  tahun: string;
  file: string;
  kondisi: 'Aktif' | 'Nonaktif';
  status: 'Pending' | 'Approved' | 'Rejected';
  updated: string;
};

@Component({
  selector: 'app-pedoman-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, FormPedomanComponent],
  templateUrl: './pedoman.component.html',
  styleUrl: './pedoman.component.css',
})
export class PedomanComponent {
  searchTerm = '';
  selectedProdi = '';
  showModal = false;

  form = {
    prodi: '',
    jenjang: '',
    tahun: '',
    fileName: '',
    kondisiActive: true,
  };

  data: PedomanItem[] = [
    {
      prodi: 'Teknologi Informasi',
      jenjang: 'Diploma III',
      tahun: '2024/2025',
      file: 'Pedoman_TI_2024.pdf',
      kondisi: 'Aktif',
      status: 'Pending',
      updated: '2 hari lalu',
    },
  ];

  getBadgeClass(status: PedomanItem['status'] | string): string {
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
