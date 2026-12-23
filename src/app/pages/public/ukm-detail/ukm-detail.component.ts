import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

// Interface untuk struktur data yang lebih detail
interface Leader {
  name: string;
  role: string;
  photo: string; // URL foto
}

interface Event {
  title: string;
  date: string;
  description: string;
  image: string;
}

interface UkmDetail {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  bannerImage: string;
  description: string;
  vision: string; // Visi
  mission: string[]; // Misi (array poin-poin)
  leaders: Leader[]; // Data Struktural (Ketua, Wakil, Pembina)
  events: Event[]; // Proker Unggulan
  contact: {
    instagram: string;
    email: string;
    location: string;
  };
}

@Component({
  selector: 'app-ukm-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ukm-detail.component.html',
  styleUrls: [], // Kita pakai full Tailwind di HTML
})
export class UkmDetailComponent implements OnInit {
  ukm: UkmDetail | undefined;

  // DUMMY DATA (Nantinya ini bisa dipindah ke Service)
  // Saya buat 1 contoh lengkap untuk simulasi
  private ukmDatabase: UkmDetail[] = [
    {
      id: 'hmti',
      name: 'Himpunan Mahasiswa Teknologi Informasi',
      shortName: 'HMTI',
      logo: 'assets/logo/logo_hmti.png',
      bannerImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200',
      description:
        'Himpunan Mahasiswa Teknologi Informasi adalah wadah aspirasi dan kreasi mahasiswa IT. Kami berfokus pada pengembangan hard skill coding dan soft skill kepemimpinan.',
      vision:
        'Menjadi himpunan mahasiswa yang unggul dalam pengembangan teknologi informasi serta mencetak kader yang berintegritas dan profesional di era digital.',
      mission: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Ut enim ad minim veniam, quis nostrud exercitation ullamco.',
        'Duis aute irure dolor in reprehenderit in voluptate velit esse.',
      ],
      leaders: [
        {
          name: 'Dr. John Doe, M.Kom',
          role: 'Pembina',
          photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
        },
        {
          name: 'Ahmad Fulan',
          role: 'Ketua Himpunan',
          photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
        },
        {
          name: 'Sarah Mawar',
          role: 'Wakil Ketua',
          photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
        },
      ],
      events: [
        {
          title: 'IT COMPFEST 2024',
          date: 'Oktober 2024',
          description: 'Kompetisi IT tingkat nasional meliputi Web Design, UI/UX, dan Competitive Programming.',
          image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600',
        },
        {
          title: 'Workshop Flutter',
          date: 'Mei 2024',
          description: 'Pelatihan pengembangan aplikasi mobile cross-platform untuk pemula hingga mahir.',
          image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600',
        },
      ],
      contact: {
        instagram: '@hmti_polinema',
        email: 'hmti@polinema.ac.id',
        location: 'Gedung AS, Lantai 1, PSDKU Lumajang',
      },
    },
    // ... Data UKM lain bisa ditambahkan di sini (BEM, MAPALA, dll)
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // 1. Ambil ID dari URL (misal: /ukm-detail/hmti -> id='hmti')
    const ukmId = this.route.snapshot.paramMap.get('id');

    // 2. Security & Validation Check
    if (ukmId) {
      this.findUkmData(ukmId);
    } else {
      // Jika tidak ada ID, kembalikan ke halaman list
      this.router.navigate(['/ukm-page']);
    }
  }

  private findUkmData(id: string) {
    // Cari data di 'Database' local
    const foundUkm = this.ukmDatabase.find((u) => u.id === id);

    if (foundUkm) {
      this.ukm = foundUkm;
    } else {
      // SECURITY FALLBACK:
      // Jika user mengetik ID ngawur (misal: /ukm-detail/hacker123),
      // Redirect kembali ke halaman utama UKM agar tidak error.
      console.warn(`Security Warning: Access attempt to invalid UKM ID '${id}'`);
      this.router.navigate(['/ukm-page']);
    }
  }
}
