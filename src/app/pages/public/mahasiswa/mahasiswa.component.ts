import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';

interface Mahasiswa {
  id: string;
  nama: string;
  prodi: string;
  angkatan: string;
  foto?: string;
  prestasi?: string;
}

@Component({
  selector: 'app-mahasiswa',
  standalone: true,
  imports: [CommonModule, FormsModule, HeroSectionComponent],
  templateUrl: './mahasiswa.component.html',
  styleUrl: './mahasiswa.component.css',
})
export class MahasiswaComponent implements OnInit {
  mahasiswaList: Mahasiswa[] = [
    {
      id: '1',
      nama: 'Wisnu Suro Pamungkas',
      prodi: 'Teknologi Informasi',
      angkatan: '2023',
      foto: 'assets/images.png',
      prestasi: 'Juara 1 Web Design Competition',
    },
    {
      id: '2',
      nama: 'Siti Aminah',
      prodi: 'Akuntansi',
      angkatan: '2022',
      foto: 'assets/images.png',
      prestasi: 'Juara 2 Olimpiade Akuntansi Nasional',
    },
    {
      id: '3',
      nama: 'Budi Santoso',
      prodi: 'Teknik Sipil',
      angkatan: '2024',
      foto: 'assets/images.png',
      prestasi: 'Finalis Lomba Konstruksi Mahasiswa',
    },
    {
      id: '4',
      nama: 'Rina Kartika',
      prodi: 'Teknologi Rekayasa Otomotif',
      angkatan: '2023',
      foto: 'assets/images.png',
      prestasi: 'Juara 1 Lomba Inovasi Kendaraan',
    },
    {
      id: '5',
      nama: 'Ahmad Fauzi',
      prodi: 'Sistem Informasi',
      angkatan: '2022',
      foto: 'assets/images.png',
      prestasi: 'Best Project Sistem Informasi',
    },
    {
      id: '6',
      nama: 'Dewi Lestari',
      prodi: 'Manajemen Informatika',
      angkatan: '2021',
      foto: 'assets/images.png',
      prestasi: 'Juara 3 UI/UX Design Competition',
    },
    {
      id: '7',
      nama: 'Rizky Pratama',
      prodi: 'Teknik Mesin',
      angkatan: '2023',
      foto: 'assets/images.png',
      prestasi: 'Juara 2 Lomba CAD Nasional',
    },
    {
      id: '8',
      nama: 'Putri Ayu',
      prodi: 'Teknik Elektro',
      angkatan: '2024',
      foto: 'assets/images.png',
      prestasi: 'Finalis Robotik Tingkat Nasional',
    },
    {
      id: '9',
      nama: 'Fajar Nugroho',
      prodi: 'Teknologi Informasi',
      angkatan: '2022',
      foto: 'assets/images.png',
      prestasi: 'Juara 1 Hackathon Kampus',
    },
    {
      id: '10',
      nama: 'Nabila Zahra',
      prodi: 'Akuntansi',
      angkatan: '2023',
      foto: 'assets/images.png',
      prestasi: 'Best Presenter Accounting Expo',
    },
    {
      id: '11',
      nama: 'Agus Setiawan',
      prodi: 'Teknik Sipil',
      angkatan: '2021',
      foto: 'assets/images.png',
      prestasi: 'Juara 2 Desain Jembatan Mahasiswa',
    },
    {
      id: '12',
      nama: 'Intan Permata',
      prodi: 'Sistem Informasi',
      angkatan: '2024',
      foto: 'assets/images.png',
      prestasi: 'Best Startup Idea Competition',
    },
    {
      id: '13',
      nama: 'Yoga Pradana',
      prodi: 'Teknik Mesin',
      angkatan: '2022',
      foto: 'assets/images.png',
      prestasi: 'Juara 1 Lomba Mekanik Mahasiswa',
    },
    {
      id: '14',
      nama: 'Lia Handayani',
      prodi: 'Teknologi Rekayasa Otomotif',
      angkatan: '2021',
      foto: 'assets/images.png',
      prestasi: 'Juara 3 Inovasi Teknologi Otomotif',
    },
    {
      id: '15',
      nama: 'Andi Saputra',
      prodi: 'Teknik Elektro',
      angkatan: '2023',
      foto: 'assets/images.png',
      prestasi: 'Finalis Lomba IoT Nasional',
    },
  ];

  filteredList: Mahasiswa[] = [];
  searchTerm: string = '';
  selectedProdi: string = '';
  selectedAngkatan: string = ''; // Filter baru

  prodiOptions: string[] = ['Teknologi Informasi', 'Teknik Sipil', 'Akuntansi', 'Teknologi Rekayasa Otomotif'];

  angkatanOptions: string[] = ['2021', '2022', '2023', '2024']; // Opsi angkatan

  ngOnInit(): void {
    this.filteredList = [...this.mahasiswaList];
  }

  applyFilter(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredList = this.mahasiswaList.filter((m) => {
      const matchSearch = m.nama.toLowerCase().includes(term);
      const matchProdi = !this.selectedProdi || m.prodi === this.selectedProdi;
      const matchAngkatan = !this.selectedAngkatan || m.angkatan === this.selectedAngkatan;
      return matchSearch && matchProdi && matchAngkatan;
    });
  }

  getFotoUrl(foto?: string): string {
    return foto ? foto : 'assets/default-user.png';
  }
}
