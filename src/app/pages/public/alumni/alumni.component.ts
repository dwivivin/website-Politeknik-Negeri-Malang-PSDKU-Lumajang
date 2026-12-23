import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';

interface Alumni {
  id: string;
  nama: string;
  prodi: string;
  tahunLulus: string;
  jabatan: string;
  perusahaan: string;
  industri: 'IT' | 'Sipil' | 'Akuntansi' | 'Lainnya';
  quote: string;
  impactStatement: string;
  foto?: string;
}

@Component({
  selector: 'app-alumni',
  standalone: true,
  imports: [CommonModule, FormsModule, HeroSectionComponent],
  templateUrl: './alumni.component.html',
  styleUrl: './alumni.component.css',
})
export class AlumniComponent implements OnInit {
  alumniList: Alumni[] = [
    {
      id: '1',
      nama: 'Rizky Ramadhan',
      prodi: 'Teknologi Informasi',
      tahunLulus: '2022',
      jabatan: 'Cloud Engineer',
      perusahaan: 'Tech Giant Indonesia',
      industri: 'IT',
      quote: 'Pendidikan di PSDKU memberikan fondasi logika yang sangat kuat.',
      impactStatement: 'Mengelola infrastruktur server untuk melayani 1 juta pengguna harian.',
      foto: 'assets/man-avatar.jpg',
    },
    {
      id: '2',
      nama: 'Selina Angel',
      prodi: 'Akuntansi',
      tahunLulus: '2021',
      jabatan: 'Senior Auditor',
      perusahaan: 'KAP Global',
      industri: 'Akuntansi',
      quote: 'Integritas adalah aset terbesar seorang akuntan.',
      impactStatement: 'Memastikan kepatuhan finansial di lebih dari 50 perusahaan manufaktur.',
      foto: 'assets/woman-avatar.png',
    },
    {
      id: '3',
      nama: 'Hendra Wijaya',
      prodi: 'Teknik Sipil',
      tahunLulus: '2020',
      jabatan: 'Site Manager',
      perusahaan: 'Pembangunan Nasional',
      industri: 'Sipil',
      quote: 'Membangun infrastruktur adalah membangun masa depan bangsa.',
      impactStatement: 'Memimpin proyek jembatan strategis di wilayah Jawa Timur.',
      foto: 'assets/man-avatar.jpg',
    },
    {
      id: '4',
      nama: 'Dian Purnama',
      prodi: 'Teknologi Informasi',
      tahunLulus: '2021',
      jabatan: 'Full Stack Developer',
      perusahaan: 'Startup Unicorn',
      industri: 'IT',
      quote: 'Kode bukan sekadar logika, tapi solusi untuk kehidupan nyata.',
      impactStatement: 'Mengembangkan aplikasi yang digunakan 500K+ user aktif.',
      foto: 'assets/woman-avatar.png',
    },
    {
      id: '5',
      nama: 'Anisa Rahma',
      prodi: 'Akuntansi',
      tahunLulus: '2020',
      jabatan: 'Tax Consultant',
      perusahaan: 'Big Four Consulting',
      industri: 'Akuntansi',
      quote: 'Perpajakan yang tepat adalah kontribusi nyata untuk negara.',
      impactStatement: 'Membantu optimalisasi pajak untuk 30+ perusahaan multinasional.',
      foto: 'assets/woman-avatar.png',
    },
    {
      id: '6',
      nama: 'Budi Santoso',
      prodi: 'Teknik Sipil',
      tahunLulus: '2019',
      jabatan: 'Structural Engineer',
      perusahaan: 'Waskita Karya',
      industri: 'Sipil',
      quote: 'Setiap struktur yang kuat dimulai dari perhitungan yang presisi.',
      impactStatement: 'Merancang fondasi gedung bertingkat di Jakarta.',
      foto: 'assets/man-avatar.jpg',
    },
  ];

  filteredAlumni: Alumni[] = [];
  featuredAlumni: Alumni | null = null;
  selectedIndustri: string = '';
  isFilterOpen: boolean = false;

  industriOptions = ['IT', 'Sipil', 'Akuntansi'];

  /**
   * Toggle filter expansion on click/tap
   */
  toggleFilter(): void {
    this.isFilterOpen = !this.isFilterOpen;
  }

  /**
   * Close filter after selection
   */
  closeFilter(): void {
    this.isFilterOpen = false;
  }

  ngOnInit(): void {
    this.setFeaturedAlumni();
    this.applyFilter();
  }

  setFeaturedAlumni(): void {
    this.featuredAlumni = this.alumniList[0];
  }

  applyFilter(industry: string = ''): void {
    this.selectedIndustri = industry;
    this.closeFilter(); // Close filter after selection
    this.filteredAlumni = this.alumniList.filter((a) => {
      if (this.featuredAlumni && a.id === this.featuredAlumni.id) {
        return false;
      }

      const matchIndustri = !this.selectedIndustri || a.industri === this.selectedIndustri;
      return matchIndustri;
    });
  }

  getFotoUrl(foto?: string): string {
    return foto ? foto : 'assets/default-user.png';
  }

  getIndustryStats(): Array<{ name: string; count: number }> {
    const stats: { [key: string]: number } = {};

    this.alumniList.forEach((a) => {
      stats[a.industri] = (stats[a.industri] || 0) + 1;
    });

    return Object.entries(stats)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }

  getMasonryCardClass(index: number): string {
    return '';
  }

  getQuoteTextClass(index: number): string {
    if (index % 5 === 0) {
      return 'text-2xl md:text-3xl';
    } else if (index % 7 === 0) {
      return 'text-xl md:text-2xl';
    }
    return 'text-lg md:text-xl';
  }

  /**
   * FIXED: Active button ALWAYS stays at position 0 (first position)
   * No sliding animation needed - it's always in the same place
   */
  getActiveButtonTransform(): string {
    return 'translateX(0)';
  }

  /**
   * NEW: Get the list of visible option buttons (excluding the currently active one)
   * This creates the proper button order when expanded
   */
  getVisibleOptions(): string[] {
    if (!this.isFilterOpen) {
      return [];
    }

    const allOptions = ['', ...this.industriOptions]; // '' represents SEMUA
    return allOptions.filter((opt) => opt !== this.selectedIndustri);
  }

  /**
   * Get display text for filter option
   */
  getOptionDisplayText(option: string): string {
    return option === '' ? 'SEMUA' : option;
  }
}
