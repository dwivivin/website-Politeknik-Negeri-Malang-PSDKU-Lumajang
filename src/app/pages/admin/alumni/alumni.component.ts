import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormAlumniComponent, AlumniFormData } from '../../../components/modals/form-alumni/form-alumni.component';

interface AlumniRow {
  nim: string;
  nama: string;
  jenisKelamin: string;
  prodi: string;
  tahunLulus: string;
  pekerjaan: string;
  perusahaan: string;
  foto?: string;
}

@Component({
  selector: 'app-alumni',
  standalone: true,
  imports: [CommonModule, FormsModule, FormAlumniComponent],
  templateUrl: './alumni.component.html',
  styleUrl: './alumni.component.css',
})
export class AlumniComponent implements OnInit {
  searchTerm = '';
  selectedProdi = '';
  selectedTahun = '';

  alumniList: AlumniRow[] = [
    {
      nim: '243107040026',
      nama: 'Aprintan Dwi Cahyani',
      jenisKelamin: 'Laki-laki',
      prodi: 'Teknologi Informasi',
      tahunLulus: '2023',
      pekerjaan: 'Software Developer',
      perusahaan: 'PT Teknologi Nusantara',
      foto: 'assets/images.png',
    },
  ];

  filteredList: AlumniRow[] = [];
  showModal = false;

  ngOnInit(): void {
    this.applyFilter();
  }

  applyFilter(): void {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredList = this.alumniList.filter((row) => {
      const matchSearch = !term || row.nim.toLowerCase().includes(term) || row.nama.toLowerCase().includes(term);
      const matchProdi = !this.selectedProdi || row.prodi === this.selectedProdi;
      const matchTahun = !this.selectedTahun || row.tahunLulus === this.selectedTahun;
      return matchSearch && matchProdi && matchTahun;
    });
  }

  get prodiList(): string[] {
    return ['Teknologi Informasi', 'Tekknik Sipil', 'Akuntansi', 'Teknologi Rekayasa Otomotif'];
  }

  get tahunList(): string[] {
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

  submit(payload: { data: AlumniFormData; file: File | null }): void {
    const newRow: AlumniRow = {
      ...payload.data,
      foto: payload.file ? payload.file.name : undefined,
    };
    this.alumniList = [newRow, ...this.alumniList];
    this.applyFilter();
    this.closeModal();
  }
}
