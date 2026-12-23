import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
// Interface
interface ProdiData {
  id: string;
  name: string;
  fullName: string;
  description: string;
  image: string;
  akreditasi: string;
  gelar: string;
  fasilitas: string[];
  matkulUnggulan: string[];
  testimoni: {
    nama: string;
    angkatan: string;
    pesan: string;
    pekerjaan: string;
    foto: string;
  }[];
  kompetensi: string[];
  profil: string[];
  peluangKerja: string;
  dosen: { nama: string; foto: string; keahlian: string }[];
  galeri: { image: string; title: string; description: string }[];
}

@Component({
  selector: 'app-prodi-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink],
  templateUrl: './prodi-detail.component.html',
  styleUrls: ['./prodi-detail.component.css'],
})
export class ProdiDetailComponent implements OnInit, AfterViewInit, OnDestroy {
  prodi: ProdiData | null = null;
  currentSlide: number = 0;
  isSliderFullScreen: boolean = false;
  displayGaleri: any[] = [];

  @ViewChild('sliderTrack') sliderTrack!: ElementRef<HTMLElement>;
  private scrollListener!: () => void;
  private debounceTimer: any;
  private routeSubscription!: Subscription; // ← TAMBAHAN INI

  // Data Prodi Lengkap
  private prodiList: ProdiData[] = [
    // ============= TEKNOLOGI INFORMASI =============
    {
      id: 'teknologi-informasi',
      name: 'Teknologi Informasi',
      fullName: 'D-III Teknologi Informasi',
      description:
        'Program studi D-III Teknologi Informasi dirancang khusus guna menghasilkan tenaga ahli yang kompeten dalam pengembangan perangkat lunak, manajemen basis data, dan infrastruktur IT modern.',
      image: 'assets/images/TI/TI.png',

      akreditasi: 'Baik',
      gelar: 'A.Md.Kom.',
      fasilitas: [
        'Lab Komputer Spesifikasi Tinggi (i7/Ryzen 7)',
        'Lab Jaringan & CISCO Academy',
        'Studio Multimedia & Kreatif',
        'Co-Working Space Mahasiswa',
      ],
      matkulUnggulan: [
        'Fullstack Web Development',
        'Mobile Programming (Flutter/Kotlin)',
        'Artificial Intelligence Basic',
        'Cloud Computing',
      ],
      testimoni: [
        {
          nama: 'Rafly Dioniswara Pramono Ganteng Sak Lumajang, A.Md.Kom.',
          angkatan: '2019',
          pekerjaan: 'Senior Frontend Dev di Tokopedia',
          pesan: 'Tergolong kampus baru di Lumajang, tetapi kualitas SDM pendidik dan Sarpras sangat memadai',
          foto: 'assets/ulasan/rafli-afis.jpeg',
        },
        {
          nama: 'Siti Aminah',
          angkatan: '2020',
          pekerjaan: 'System Analyst di Bank Mandiri',
          pesan:
            'Dosen-dosennya praktisi yang asik diajak diskusi, bukan cuma teori tapi praktek langsung studi kasus nyata.',
          foto: 'assets/default-user.png',
        },
      ],

      kompetensi: [
        'Mampu merancang aplikasi berbasis web dan mobile enterprise',
        'Menguasai administrasi server dan keamanan jaringan',
        'Analisis basis data skala besar (Big Data)',
        'Problem solving menggunakan algoritma efisien',
      ],
      profil: ['Fullstack Developer', 'DevOps Engineer', 'Database Administrator', 'IT Consultant', 'System Analyst'],
      peluangKerja:
        'Lulusan kami menjadi incaran unicorn teknologi, BUMN perbankan, hingga startup global. Tingkat serapan lulusan mencapai 95% dalam waktu kurang dari 3 bulan setelah wisuda.',
      dosen: [
        {
          nama: 'Dr. John Doe',
          foto: 'assets/default-user.png',
          keahlian: 'Software Engineering',
        },
        {
          nama: 'Jane Smith, M.Kom.',
          foto: 'assets/default-user.png',
          keahlian: 'Data Science',
        },
        {
          nama: 'Peter Jones, S.Kom.',
          foto: 'assets/default-user.png',
          keahlian: 'Cyber Security',
        },
      ],
      galeri: [
        {
          image: 'assets/hero-bg.png',
          title: 'Workshop Web Development',
          description: 'Pelatihan intensif teknologi MERN Stack.',
        },
        {
          image: 'assets/hero-bg.png',
          title: 'Kunjungan Industri',
          description: 'Visit ke kantor Google Indonesia.',
        },
      ],
    },

    // ============= TEKNIK SIPIL =============
    {
      id: 'teknik-sipil',
      name: 'Teknik Sipil',
      fullName: 'D-III Teknik Sipil',
      description:
        'Program studi D-III Teknik Sipil menghasilkan tenaga ahli madya yang profesional dalam bidang konstruksi bangunan, jalan, jembatan, dan infrastruktur modern dengan standar keselamatan tinggi.',
      image: 'assets/images/SIPIL/SIPIL.png',

      akreditasi: 'Baik',
      gelar: 'A.Md.T.',
      fasilitas: [
        'Lab Struktur & Material Konstruksi',
        'Lab Mekanika Tanah & Geoteknik',
        'Lab Survey & Pemetaan Digital',
        'Workshop Praktik Lapangan',
      ],
      matkulUnggulan: [
        'Rekayasa Jalan Raya',
        'Manajemen Konstruksi & RAB',
        'Struktur Beton & Baja',
        'Analisis Hidrologi',
      ],
      testimoni: [
        {
          nama: 'Agus Firmansyah',
          angkatan: '2018',
          pekerjaan: 'Site Engineer di PT Waskita Karya',
          pesan:
            'Praktikum langsung di proyek nyata membuat saya lebih percaya diri saat terjun ke lapangan. Ilmu yang diajarkan sangat aplikatif.',
          foto: 'assets/default-user.png',
        },
        {
          nama: 'Dewi Kartika',
          angkatan: '2019',
          pekerjaan: 'Quantity Surveyor di PT Adhi Karya',
          pesan:
            'Dosen-dosen berpengalaman di proyek besar nasional, sharing ilmunya sangat membantu untuk memahami dunia konstruksi yang sesungguhnya.',
          foto: 'assets/default-user.png',
        },
      ],

      kompetensi: [
        'Merencanakan dan menganalisis struktur bangunan gedung',
        'Menghitung volume dan RAB proyek konstruksi',
        'Melakukan survey dan pemetaan lahan',
        'Mengawasi pelaksanaan proyek konstruksi di lapangan',
      ],
      profil: [
        'Site Engineer',
        'Quantity Surveyor',
        'Drafter & Estimator',
        'Supervisor Lapangan',
        'Quality Control Inspector',
      ],
      peluangKerja:
        'Lulusan terserap di kontraktor BUMN seperti Waskita, Adhi Karya, Wijaya Karya, konsultan perencana, developer properti, dan instansi pemerintah. Tingkat kebutuhan tenaga sipil terus meningkat seiring pembangunan infrastruktur nasional.',
      dosen: [
        {
          nama: 'Ir. Budi Santoso, M.T.',
          foto: 'assets/default-user.png',
          keahlian: 'Struktur Beton',
        },
        {
          nama: 'Dr. Eng. Yuni Rahmawati',
          foto: 'assets/default-user.png',
          keahlian: 'Geoteknik',
        },
        {
          nama: 'Ahmad Fauzi, S.T., M.T.',
          foto: 'assets/default-user.png',
          keahlian: 'Manajemen Konstruksi',
        },
      ],
      galeri: [
        {
          image: 'assets/hero-bg.png',
          title: 'Praktikum Lab Struktur',
          description: 'Pengujian kekuatan beton dan baja.',
        },
        {
          image: 'assets/hero-bg.png',
          title: 'Kunjungan Proyek Tol',
          description: 'Studi lapangan ke proyek jalan tol Trans Jawa.',
        },
      ],
    },

    // ============= AKUNTANSI =============
    {
      id: 'akuntansi',
      name: 'Akuntansi',
      fullName: 'D-III Akuntansi',
      description:
        'Program studi D-III Akuntansi mencetak ahli madya akuntansi yang mahir dalam penyusunan laporan keuangan, perpajakan, audit, dan sistem informasi akuntansi sesuai standar nasional dan internasional.',
      image: 'assets/images/AK/AK.png',

      akreditasi: 'Baik',
      gelar: 'A.Md.Ak.',
      fasilitas: [
        'Lab Akuntansi Komputerisasi',
        'Lab Perpajakan & Audit',
        'Software Akuntansi (MYOB, Accurate, SAP)',
        'Ruang Simulasi Kantor Akuntan Publik',
      ],
      matkulUnggulan: [
        'Akuntansi Keuangan Menengah',
        'Perpajakan Indonesia',
        'Audit & Pemeriksaan Akuntansi',
        'Sistem Informasi Akuntansi',
      ],
      testimoni: [
        {
          nama: 'Rina Wulandari',
          angkatan: '2019',
          pekerjaan: 'Staff Accounting di PT Unilever Indonesia',
          pesan:
            'Materi perpajakan dan akuntansi keuangan yang detail sangat membantu saya cepat beradaptasi di perusahaan multinasional.',
          foto: 'assets/default-user.png',
        },
        {
          nama: 'Eko Prasetyo',
          angkatan: '2020',
          pekerjaan: 'Tax Consultant di KAP Ernst & Young',
          pesan:
            'Praktik menggunakan software akuntansi profesional sejak kuliah membuat saya siap kerja tanpa perlu training lama.',
          foto: 'assets/default-user.png',
        },
      ],

      kompetensi: [
        'Menyusun laporan keuangan sesuai PSAK dan IFRS',
        'Menghitung dan melaporkan pajak perusahaan (PPh, PPN)',
        'Melakukan audit internal dan pemeriksaan keuangan',
        'Mengoperasikan software akuntansi enterprise',
      ],
      profil: ['Staff Accounting', 'Tax Consultant', 'Internal Auditor', 'Finance Officer', 'Budget Analyst'],
      peluangKerja:
        'Alumni bekerja di perusahaan multinasional (Unilever, Nestle, Toyota), perbankan (BCA, Mandiri, BRI), Kantor Akuntan Publik Big Four, konsultan pajak, dan BUMN. Kebutuhan akuntan profesional terus tinggi di semua sektor industri.',
      dosen: [
        {
          nama: 'Dr. Sri Handayani, M.Ak.',
          foto: 'assets/default-user.png',
          keahlian: 'Akuntansi Keuangan',
        },
        {
          nama: 'Drs. Bambang Suharto, M.Si.',
          foto: 'assets/default-user.png',
          keahlian: 'Perpajakan',
        },
        {
          nama: 'Fitria Rahmawati, S.E., M.Ak.',
          foto: 'assets/default-user.png',
          keahlian: 'Audit & Assurance',
        },
      ],
      galeri: [
        {
          image: 'assets/hero-bg.png',
          title: 'Workshop Pajak',
          description: 'Pelatihan pengisian SPT dan e-Filing.',
        },
        {
          image: 'assets/hero-bg.png',
          title: 'Kunjungan ke KAP',
          description: 'Studi banding ke Kantor Akuntan Publik Deloitte.',
        },
      ],
    },

    // ============= TEKNIK REKAYASA OTOMOTIF =============
    {
      id: 'teknik-rekayasa-otomotif',
      name: 'Teknik Rekayasa Otomotif',
      fullName: 'D-IV Teknik Rekayasa Otomotif',
      description:
        'Program studi D-IV Teknik Rekayasa Otomotif menghasilkan sarjana terapan yang ahli dalam desain, perawatan, dan inovasi teknologi kendaraan modern termasuk electric vehicle dan autonomous driving.',
      image: 'assets/images/TRO/TRO.png',

      akreditasi: 'Baik',
      gelar: 'S.Tr.Ot.',
      fasilitas: [
        'Lab Mesin & Powertrain',
        'Lab Chasis & Sistem Rem',
        'Lab Electric Vehicle (EV)',
        'Bengkel Otomotif Lengkap',
        'Dyno Test & Engine Analyzer',
      ],
      matkulUnggulan: [
        'Teknologi Mesin Injeksi & Turbo',
        'Sistem Kontrol Elektronik Kendaraan',
        'Electric & Hybrid Vehicle Technology',
        'Automotive Design & CAD',
      ],
      testimoni: [
        {
          nama: 'Rafli Afis',
          angkatan: '2018',
          pekerjaan: 'Product Engineer di PT Astra Honda Motor',
          pesan:
            'Kurikulum yang up-to-date dengan teknologi terkini seperti EV dan sistem injeksi membuat saya siap berkompetisi di industri otomotif global.',
          foto: 'assets/default-user.png',
        },
        {
          nama: 'Fajar Maulana',
          angkatan: '2019',
          pekerjaan: 'Service Manager di Auto2000',
          pesan:
            'Praktikum langsung dengan kendaraan asli dan alat diagnostik modern sangat membantu saat bekerja di dealer resmi.',
          foto: 'assets/default-user.png',
        },
      ],

      kompetensi: [
        'Mendesain dan menganalisis sistem mesin kendaraan',
        'Melakukan diagnosis kerusakan dengan teknologi scanner',
        'Merawat dan memperbaiki electric vehicle',
        'Merancang modifikasi performa kendaraan',
      ],
      profil: [
        'Automotive Engineer',
        'Service Manager',
        'Product Development Specialist',
        'Quality Control Inspector',
        'Workshop Supervisor',
      ],
      peluangKerja:
        'Lulusan diserap oleh industri otomotif nasional dan multinasional seperti Astra, Toyota, Honda, Suzuki, Hyundai, serta bengkel resmi, konsultan otomotif, dan startup teknologi transportasi. Peluang karir terbuka lebar seiring booming kendaraan listrik dan teknologi ramah lingkungan.',
      dosen: [
        {
          nama: 'Dr. Ir. Hendra Wijaya, M.T.',
          foto: 'assets/default-user.png',
          keahlian: 'Powertrain Engineering',
        },
        {
          nama: 'Andi Prasetyo, S.T., M.Eng.',
          foto: 'assets/default-user.png',
          keahlian: 'Electric Vehicle',
        },
        {
          nama: 'Drs. Gunawan, M.T.',
          foto: 'assets/default-user.png',
          keahlian: 'Automotive Electronics',
        },
      ],
      galeri: [
        {
          image: 'assets/hero-bg.png',
          title: 'Test Drive EV',
          description: 'Uji coba mobil listrik di sirkuit.',
        },
        {
          image: 'assets/hero-bg.png',
          title: 'Kunjungan Pabrik',
          description: 'Factory visit ke pabrik Toyota Karawang.',
        },
      ],
    },
  ];

  constructor(private route: ActivatedRoute) {}

  // ✅ SOLUSI UTAMA: Subscribe ke params changes
  ngOnInit(): void {
    // Subscribe ke perubahan parameter route
    this.routeSubscription = this.route.params.subscribe((params) => {
      const prodiId = params['id'];
      console.log('Loading prodi:', prodiId); // Debug log

      if (prodiId) {
        this.loadProdiData(prodiId);
      }
    });
  }

  // ✅ METHOD BARU: Extract logic load data ke function terpisah
  private loadProdiData(prodiId: string): void {
    this.prodi = this.prodiList.find((p) => p.id === prodiId) || null;

    if (this.prodi) {
      console.log('Prodi loaded:', this.prodi.name);

      // Reset slider
      this.currentSlide = 0;
      this.setupSlider();

      // Scroll ke atas halaman
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      console.error('Prodi not found:', prodiId);
    }
  }

  private setupSlider(): void {
    if (!this.prodi || !this.prodi.galeri || this.prodi.galeri.length === 0) {
      this.displayGaleri = [];
      return;
    }
    const galeri = this.prodi.galeri;
    if (galeri.length > 1) {
      const first = galeri[0];
      const last = galeri[galeri.length - 1];
      this.displayGaleri = [last, ...galeri, first];
    } else {
      this.displayGaleri = [...galeri];
    }
    this.currentSlide = 0;
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.sliderTrack && this.prodi && this.prodi.galeri.length > 1) {
        const track = this.sliderTrack.nativeElement;
        const slideWidth = track.firstElementChild ? track.firstElementChild.clientWidth : 0;
        track.scrollTo({ left: slideWidth, behavior: 'auto' });

        this.scrollListener = () => {
          clearTimeout(this.debounceTimer);
          this.debounceTimer = setTimeout(() => this.updateCurrentSlideOnScroll(), 150);
        };
        this.sliderTrack.nativeElement.addEventListener('scroll', this.scrollListener);
      }
    }, 0);
  }

  // ✅ PENTING: Unsubscribe saat component destroy
  ngOnDestroy(): void {
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    if (this.sliderTrack && this.scrollListener) {
      this.sliderTrack.nativeElement.removeEventListener('scroll', this.scrollListener);
    }
  }

  private updateCurrentSlideOnScroll(): void {
    if (!this.prodi || !this.sliderTrack || this.prodi.galeri.length <= 1) return;
    const track = this.sliderTrack.nativeElement;
    const slideWidth = track.firstElementChild ? track.firstElementChild.clientWidth : 0;
    if (slideWidth === 0) return;
    const currentIndex = Math.round(track.scrollLeft / slideWidth);

    if (currentIndex === this.displayGaleri.length - 1) {
      track.scrollTo({ left: slideWidth, behavior: 'auto' });
      this.currentSlide = 0;
      return;
    }
    if (currentIndex === 0) {
      const realLastLeft = (this.displayGaleri.length - 2) * slideWidth;
      track.scrollTo({ left: realLastLeft, behavior: 'auto' });
      this.currentSlide = this.prodi.galeri.length - 1;
      return;
    }
    this.currentSlide = currentIndex - 1;
  }

  nextSlide(): void {
    if (!this.sliderTrack) return;
    const track = this.sliderTrack.nativeElement;
    const slideWidth = track.firstElementChild ? track.firstElementChild.clientWidth : 0;
    track.scrollBy({ left: slideWidth, behavior: 'smooth' });
  }

  prevSlide(): void {
    if (!this.sliderTrack) return;
    const track = this.sliderTrack.nativeElement;
    const slideWidth = track.firstElementChild ? track.firstElementChild.clientWidth : 0;
    track.scrollBy({ left: -slideWidth, behavior: 'smooth' });
  }

  onDotClick(index: number): void {
    if (!this.sliderTrack) return;
    const track = this.sliderTrack.nativeElement;
    const slideWidth = track.firstElementChild ? track.firstElementChild.clientWidth : 0;
    track.scrollTo({ left: (index + 1) * slideWidth, behavior: 'smooth' });
  }

  toggleSliderFullScreen(): void {
    this.isSliderFullScreen = !this.isSliderFullScreen;
  }
}
