import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { FormOrmawaComponent, OrmawaFormData } from '../../../components/modals/form-ormawa/form-ormawa.component';

type OrmawaStatus = 'Aktif' | 'Nonaktif';

interface OrmawaItem {
  id: number;
  nama: string;
  ketua: string;
  periode: string;
  status: OrmawaStatus;
  logo?: string;
}

@Component({
  selector: 'app-ormawa',
  standalone: true,
  imports: [CommonModule, FormsModule, FormOrmawaComponent],
  templateUrl: './ormawa.component.html',
  styleUrls: ['./ormawa.component.css'],
})
export class OrmawaComponent {
  loading = false;
  saving = false;

  searchKeyword = '';
  selectedStatus = '';

  showModal = false;
  currentFormData: OrmawaFormData | null = null;

  ormawaList: OrmawaItem[] = [
    {
      id: 1,
      nama: 'Himpunan Mahasiswa Teknologi Informasi',
      ketua: 'Muhammad Naufal Hibbatullah',
      periode: '2025/2027',
      status: 'Aktif',
      logo: 'assets/logo/logo_hmti.png',
    },
    {
      id: 2,
      nama: 'Himpunan Mahasiswa Sipil',
      ketua: 'Irvan Taufikl',
      periode: '2025/2026',
      status: 'Aktif',
      logo: 'assets/logo/logo_hms.png',
    },
    {
      id: 3,
      nama: 'Himpunan Mahasiswa Teknologi Rekayasa Otomotif',
      ketua: 'Muamar Kadafi',
      periode: '2025/2026',
      status: 'Aktif',
      logo: 'assets/logo/logo_hmm.png',
    },
    {
      id: 4,
      nama: 'Himpunan Mahasiswa Akuntansi',
      ketua: 'Irvan Taufikl',
      periode: '2025/2026',
      status: 'Aktif',
      logo: 'assets/logo/logo_hma.png',
    },
  ];

  get filteredOrmawa(): OrmawaItem[] {
    const keyword = this.searchKeyword.trim().toLowerCase();
    const status = this.selectedStatus.trim().toLowerCase();

    return this.ormawaList.filter((item) => {
      const matchKeyword =
        !keyword ||
        item.nama.toLowerCase().includes(keyword) ||
        item.ketua.toLowerCase().includes(keyword) ||
        item.periode.toLowerCase().includes(keyword);

      const matchStatus = !status || item.status.toLowerCase() === status;
      return matchKeyword && matchStatus;
    });
  }

  resetFilters() {
    this.searchKeyword = '';
    this.selectedStatus = '';
  }

  trackById(_: number, item: OrmawaItem) {
    return item.id;
  }

  deleteItem(id: number) {
    this.ormawaList = this.ormawaList.filter((i) => i.id !== id);
  }

  openAddModal() {
    this.currentFormData = null;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }
  openEditModal(item: OrmawaItem) {
    this.currentFormData = {
      nama: item.nama,
      ketua: item.ketua,
      penanggungJawab: '',
      namaProdi: '',
      contactPerson: '',
      periode: item.periode,
      status: item.status,
      deskripsi: '',
    };
    this.showModal = true;
  }

  submit(payload: { data: OrmawaFormData; logoFile: File | null; structureFile: File | null }) {
    this.saving = true;
    const newItem: OrmawaItem = {
      id: this.ormawaList.length + 1,
      nama: payload.data.nama,
      ketua: payload.data.ketua,
      periode: payload.data.periode,
      status: payload.data.status,
      logo: payload.logoFile?.name || 'assets/logo.png',
    };
    this.ormawaList = [newItem, ...this.ormawaList];
    this.saving = false;
    this.closeModal();
  }
}
