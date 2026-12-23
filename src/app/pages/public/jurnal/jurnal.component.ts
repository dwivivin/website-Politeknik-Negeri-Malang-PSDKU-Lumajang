import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';

interface JurnalItem {
  title: string;
  category: string;
  year: number;
  volume: string;
  authors: string[];
  abstract: string;
  keywords: string[];
  link: string;
}

@Component({
  selector: 'app-jurnal',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeroSectionComponent],
  templateUrl: './jurnal.component.html',
  styleUrl: './jurnal.component.css',
})
export class JurnalComponent {
  searchQuery = '';
  selectedCategory = 'Semua';
  selectedYear = 'Semua';

  categories = ['Semua', 'Teknologi Informasi', 'Teknik Sipil', 'Otomotif', 'Akuntansi'];
  years = ['Semua', '2026', '2025', '2024', '2023'];

  journals: JurnalItem[] = [
    {
      title: 'Implementasi Sistem Informasi Akademik Berbasis Web untuk Monitoring Layanan Kampus',
      category: 'Teknologi Informasi',
      year: 2026,
      volume: 'Vol. 4 No. 1',
      authors: ['Rizky Aditya', 'Dewi Kartika', 'Ahmad Fauzan'],
      abstract:
        'Penelitian ini membahas rancangan sistem informasi akademik yang membantu proses monitoring layanan kampus secara terintegrasi dan mudah diakses.',
      keywords: ['Sistem Informasi', 'Akademik', 'Web'],
      link: '#',
    },
    {
      title: 'Analisis Mutu Beton Ramah Lingkungan Menggunakan Material Lokal Lumajang',
      category: 'Teknik Sipil',
      year: 2025,
      volume: 'Vol. 3 No. 2',
      authors: ['Nadia Putri', 'Bima Santoso'],
      abstract:
        'Kajian ini mengevaluasi karakteristik kuat tekan beton dengan variasi material lokal sebagai alternatif bahan konstruksi yang efisien.',
      keywords: ['Beton', 'Material Lokal', 'Konstruksi'],
      link: '#',
    },
    {
      title: 'Optimasi Perawatan Kendaraan Ringan Berbasis Data Riwayat Servis',
      category: 'Otomotif',
      year: 2025,
      volume: 'Vol. 3 No. 1',
      authors: ['Ilham Maulana', 'Siti Rahma'],
      abstract:
        'Artikel ini menyajikan pendekatan pengelolaan jadwal perawatan kendaraan dengan memanfaatkan data riwayat servis untuk meningkatkan keandalan operasional.',
      keywords: ['Otomotif', 'Perawatan', 'Data Servis'],
      link: '#',
    },
    {
      title: 'Digitalisasi Pencatatan Keuangan UMKM untuk Meningkatkan Akurasi Laporan',
      category: 'Akuntansi',
      year: 2024,
      volume: 'Vol. 2 No. 2',
      authors: ['Maya Lestari', 'Hendra Wijaya'],
      abstract:
        'Penelitian ini meninjau penggunaan aplikasi pencatatan keuangan sederhana untuk membantu UMKM menyusun laporan yang lebih akurat dan konsisten.',
      keywords: ['Akuntansi', 'UMKM', 'Digitalisasi'],
      link: '#',
    },
    {
      title: 'Pengembangan Media Pembelajaran Interaktif untuk Praktikum Pemrograman Dasar',
      category: 'Teknologi Informasi',
      year: 2023,
      volume: 'Vol. 1 No. 1',
      authors: ['Arif Nugroho', 'Lina Marlina'],
      abstract:
        'Studi ini mengembangkan media pembelajaran interaktif yang dirancang untuk meningkatkan pemahaman mahasiswa pada materi praktikum pemrograman dasar.',
      keywords: ['Pembelajaran', 'Praktikum', 'Pemrograman'],
      link: '#',
    },
  ];

  get filteredJournals(): JurnalItem[] {
    const query = this.searchQuery.trim().toLowerCase();

    return this.journals.filter((journal) => {
      const matchesQuery =
        !query ||
        journal.title.toLowerCase().includes(query) ||
        journal.abstract.toLowerCase().includes(query) ||
        journal.authors.join(' ').toLowerCase().includes(query) ||
        journal.keywords.join(' ').toLowerCase().includes(query);

      const matchesCategory = this.selectedCategory === 'Semua' || journal.category === this.selectedCategory;
      const matchesYear = this.selectedYear === 'Semua' || journal.year.toString() === this.selectedYear;

      return matchesQuery && matchesCategory && matchesYear;
    });
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = 'Semua';
    this.selectedYear = 'Semua';
  }
}
