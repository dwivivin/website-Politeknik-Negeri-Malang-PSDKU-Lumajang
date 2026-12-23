import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  FormMahasiswaComponent,
  MahasiswaFormData,
} from '../../../components/modals/form-mahasiswa/form-mahasiswa.component';

interface MahasiswaRow {
  nim: string;
  nama: string;
  jenisKelamin: string;
  prodi: string;
  semester: string;
  foto?: string;
}

@Component({
  selector: 'app-mahasiswa',
  standalone: true,
  imports: [CommonModule, FormsModule, FormMahasiswaComponent],
  templateUrl: './mahasiswa.component.html',
  styleUrl: './mahasiswa.component.css',
})
export class MahasiswaComponent implements OnInit {
  searchTerm = '';
  selectedProdi = '';
  selectedSemester = '';

  mahasiswaList: MahasiswaRow[] = [
    {
      nim: '243107040026',
      nama: 'Wisnu Suro Pamungkas',
      jenisKelamin: 'Laki-laki',
      prodi: 'Teknologi Informasi',
      semester: 'Semester 5',
      foto: 'assets/images.png',
    },
  ];

  filteredList: MahasiswaRow[] = [];
  showModal = false;

  ngOnInit(): void {
    this.applyFilter();
  }

  applyFilter(): void {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredList = this.mahasiswaList.filter((row) => {
      const matchSearch = !term || row.nim.toLowerCase().includes(term) || row.nama.toLowerCase().includes(term);
      const matchProdi = !this.selectedProdi || row.prodi === this.selectedProdi;
      const matchSemester = !this.selectedSemester || row.semester === this.selectedSemester;
      return matchSearch && matchProdi && matchSemester;
    });
  }

  get prodiList(): string[] {
    return ['Teknologi Informasi', 'Tekknik Sipil', 'Akuntansi', 'Teknologi Rekayasa Otomotif'];
  }

  get semesterList(): string[] {
    return [];
  }

  getFotoUrl(foto?: string): string {
    if (!foto) return 'assets/default-user.png';
    if (foto.startsWith('assets/')) return foto;
    return `/uploads/${foto}`;
  }

  openAddModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  submit(payload: { data: MahasiswaFormData; file: File | null }): void {
    const newRow: MahasiswaRow = {
      ...payload.data,
      foto: payload.file ? payload.file.name : undefined,
    };
    this.mahasiswaList = [newRow, ...this.mahasiswaList];
    this.applyFilter();
    this.closeModal();
  }
}
