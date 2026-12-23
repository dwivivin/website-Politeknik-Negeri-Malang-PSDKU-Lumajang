import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { FormUkmComponent, UkmFormData } from '../../../components/modals/form-ukm/form-ukm.component';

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
  selector: 'app-ukm',
  standalone: true,
  imports: [CommonModule, FormsModule, FormUkmComponent],
  templateUrl: './ukm.component.html',
  styleUrls: ['./ukm.component.css'],
})
export class UkmComponent {
  loading = false;
  saving = false;

  searchKeyword = '';
  selectedStatus = '';

  showModal = false;
  currentFormData: UkmFormData | null = null;

  ormawaList: OrmawaItem[] = [
    {
      id: 1,
      nama: 'Abisatya Bumandhala',
      ketua: 'nama',
      periode: '2025/2026',
      status: 'Aktif',
      logo: 'assets/logo/logo_mapala.png',
    },
    {
      id: 2,
      nama: 'Wiraraja Polinema',
      ketua: 'nama ketua',
      periode: '2025/2026',
      status: 'Aktif',
      logo: 'assets/logo/logo_wiraraja.png',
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

  submit(payload: { data: UkmFormData; logoFile: File | null; structureFile: File | null }) {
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
