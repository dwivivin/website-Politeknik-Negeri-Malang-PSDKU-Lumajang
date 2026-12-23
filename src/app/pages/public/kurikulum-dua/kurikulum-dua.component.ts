import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface KurikulumPoint {
  text: string;
  icon: string;
}

interface KurikulumCard {
  prodi: string;
  subtitle: string;
  color: string;
  image: string;
  highlights: KurikulumPoint[];
  more: KurikulumPoint[];
}

@Component({
  selector: 'app-kurikulum-dua',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './kurikulum-dua.component.html',
  styleUrls: ['./kurikulum-dua.component.css'],
})
export class KurikulumDuaComponent {
  searchText = '';
  selectedProdi = '';
  filteredKurikulum: any[] = [];

  expandedIndex: number | null = null;

  cards: KurikulumCard[] = [
    {
      prodi: 'Teknologi Informasi',
      subtitle: 'Diploma III',
      color: 'from-blue-500 to-indigo-500',
      image: 'assets/images/TI/TI.png',
      highlights: [
        { text: 'Berbasis proyek industri', icon: 'fa-solid fa-industry' },
        { text: 'Penguatan kompetensi pemrograman', icon: 'fa-solid fa-code' },
        {
          text: 'Sertifikasi kompetensi digital',
          icon: 'fa-solid fa-certificate',
        },
      ],
      more: [
        {
          text: 'Portofolio wajib setiap semester',
          icon: 'fa-solid fa-folder-open',
        },
        {
          text: 'Kolaborasi dengan mitra teknologi',
          icon: 'fa-solid fa-handshake',
        },
        {
          text: 'Pembelajaran berbasis kasus nyata',
          icon: 'fa-solid fa-lightbulb',
        },
      ],
    },
    {
      prodi: 'Teknik Sipil',
      subtitle: 'Diploma III',
      color: 'from-amber-500 to-orange-500',
      image: 'assets/images/SIPIL/SIPIL.png',
      highlights: [
        { text: 'Konstruksi & struktur dasar', icon: 'fa-solid fa-building' },
        {
          text: 'Praktik lapangan intensif',
          icon: 'fa-solid fa-helmet-safety',
        },
        { text: 'Penguasaan software teknik', icon: 'fa-solid fa-computer' },
      ],
      more: [
        {
          text: 'Studi kasus proyek lokal',
          icon: 'fa-solid fa-map-location-dot',
        },
        {
          text: 'Manajemen konstruksi ringan',
          icon: 'fa-solid fa-clipboard-check',
        },
        { text: 'Pengujian material terapan', icon: 'fa-solid fa-vials' },
      ],
    },
    {
      prodi: 'Akuntansi',
      subtitle: 'Diploma III',
      color: 'from-emerald-500 to-teal-500',
      image: 'assets/images/AK/AK.png',
      highlights: [
        {
          text: 'Akuntansi keuangan terapan',
          icon: 'fa-solid fa-file-invoice-dollar',
        },
        {
          text: 'Perpajakan dan audit dasar',
          icon: 'fa-solid fa-scale-balanced',
        },
        {
          text: 'Penggunaan software akuntansi',
          icon: 'fa-solid fa-calculator',
        },
      ],
      more: [
        { text: 'Simulasi laporan keuangan', icon: 'fa-solid fa-chart-line' },
        {
          text: 'Praktik akuntansi sektor publik',
          icon: 'fa-solid fa-landmark',
        },
        { text: 'Analisis biaya & anggaran', icon: 'fa-solid fa-coins' },
      ],
    },
    {
      prodi: 'Teknologi Rekayasa Otomotif',
      subtitle: 'Diploma IV',
      color: 'from-violet-500 to-fuchsia-500',
      image: 'assets/images/TRO/TRO.png',
      highlights: [
        { text: 'Rekayasa kendaraan modern', icon: 'fa-solid fa-car' },
        {
          text: 'Diagnostik sistem otomotif',
          icon: 'fa-solid fa-screwdriver-wrench',
        },
        { text: 'Laboratorium otomotif terpadu', icon: 'fa-solid fa-gears' },
      ],
      more: [
        { text: 'Proyek rekayasa akhir', icon: 'fa-solid fa-diagram-project' },
        {
          text: 'Integrasi IoT pada kendaraan',
          icon: 'fa-solid fa-satellite-dish',
        },
        { text: 'Magang industri wajib', icon: 'fa-solid fa-briefcase' },
      ],
    },
  ];

  toggleCard(index: number): void {
    this.expandedIndex = this.expandedIndex === index ? null : index;
  }

  applyFilter(): void {
    // placeholder for future filter
  }
}
