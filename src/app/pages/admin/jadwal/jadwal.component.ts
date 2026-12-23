import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormJadwalComponent } from '../../../components/modals/form-jadwal/form-jadwal.component';

type JadwalRow = {
  id_approval_request?: number;
  id?: number;
  kelas: string;
  hari: string;
  waktu: string;
  matkul: string;
  sks: string;
  dosen: string;
  ruang: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

@Component({
  selector: 'app-jadwal-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, FormJadwalComponent],
  templateUrl: './jadwal.component.html',
  styleUrl: './jadwal.component.css',
})
export class JadwalComponent {
  searchTerm = '';
  selectedKelas = '';
  showModal = false;

  kelasList = ['+ Tambah Kelas', 'Kelas 1A', 'Kelas 1B', 'Kelas 2A', 'Kelas 2B', 'Kelas 3A', 'Kelas 3B'];

  form = {
    kelas: '',
    hari: '',
    waktuMulai: '',
    waktuSelesai: '',
    matkul: '',
    sks: '',
    dosen: '',
    ruang: '',
    status: 'Pending',
  };

  data: JadwalRow[] = [
    {
      kelas: 'Kelas 1A',
      hari: 'Rabu',
      waktu: '07:00 - 08:40',
      matkul: 'Algoritma',
      sks: '3 SKS',
      dosen: 'Dwi Prasetyo',
      ruang: 'LAB C',
      status: 'Pending',
    },
  ];

  getBadgeClass(status: JadwalRow['status'] | string): string {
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
