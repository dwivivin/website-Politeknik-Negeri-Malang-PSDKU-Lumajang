import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormGaleriComponent } from '../../../components/modals/form-galeri/form-galeri.component';

type GaleriItem = {
  id_approval_request?: number;
  id?: number;
  judul: string;
  tanggal: string;
  deskripsi: string;
  kategori: string;
  file: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

@Component({
  selector: 'app-galeri-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, FormGaleriComponent],
  templateUrl: './galeri.component.html',
  styleUrl: './galeri.component.css',
})
export class GaleriComponent {
  searchTerm = '';
  selectedKategori = '';
  showModal = false;

  kategoriList = [
    'Badan Eksekutif Mahasiswa',
    'Himpunan Mahasiswa Teknologi Informasi',
    'Himpunan Mahasiswa Sipil',
    'Himpunan Mahasiswa Teknologi Rekayasa Otomotif',
    'Himpunan Mahasiswa Akuntansi',
    'Abisatya Bumandhala',
    'Wiraraja Polinema',
  ];

  form = {
    kategori: '',
    judul: '',
    tanggal: '',
    deskripsi: '',
    fileName: '',
  };

  data: GaleriItem[] = [
    {
      judul: 'Bootcamp Pemrograman Java',
      tanggal: '2025-01-12',
      deskripsi: 'Bootcamp Pemrograman Java Mahasiswa Baru Ti.',
      kategori: 'Himpunan Mahasiswa Teknologi Informasi',
      file: '   Bootcamp Pemrograman.jpg',
      status: 'Pending',
    },
  ];

  getBadgeClass(status: GaleriItem['status'] | string): string {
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
