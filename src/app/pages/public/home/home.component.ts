import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
  ChangeDetectorRef,
  QueryList,
  ViewChildren,
  OnDestroy,
  OnInit,
  NgZone,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { beritaService } from '../../../services/berita.service';
import { environment } from '../../../../environments/environment';

// 1. IMPORT ANIMATION & UTILS
import {
  fadeSlideUp,
  fadeSlideLeft,
  fadeSlideRight,
  staggerContainer,
  fadeSlideIn,
} from '../../../shared/animations/custom-animations';
import { observeElement, observeArray } from '../../../shared/utils/observer-utils';
import { AppComponent } from '../../../app.component';

export interface Partner {
  name: string;
  logo: string;
  address: string;
  phone: string;
  email: string;
}
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  // 2. REGISTER ANIMATIONS
  animations: [fadeSlideUp, fadeSlideLeft, fadeSlideRight, staggerContainer, fadeSlideIn],
})
export class HomeComponent implements AfterViewInit, OnDestroy, OnInit {
  // --- ANIMATION STATE OBJECT ---
  // Menggantikan banyak variabel boolean yang berserakan
  animState = {
    accessCards: 'hidden',
    aboutSection: 'hidden', // Untuk wrapper About
    aboutImage: 'hidden',
    aboutText: 'hidden',
    visionMission: 'hidden',
    aboutButtons: 'hidden',
    prodiHeader: 'hidden',
    facilitiesHeader: 'hidden',
    facilitiesGrid: 'hidden',
    testimonialsHeader: 'hidden',
    testimonialsGrid: 'hidden',
    bookSection: 'hidden',
    partnerHeader: 'hidden',
    ctaSection: 'hidden',
  };

  // State Array untuk elemen list (karena munculnya satu-satu saat discroll)
  prodiItemStates: boolean[] = [];
  statsVisible: boolean[] = [];

  // --- VIEW CHILDREN (JANGKAR ELEMENT) ---
  // Single Elements
  @ViewChild('accessCardsRef') accessCardsRef!: ElementRef;
  @ViewChild('aboutSectionRef') aboutSectionRef!: ElementRef;
  @ViewChild('aboutImageRef') aboutImageRef!: ElementRef;
  @ViewChild('aboutTextRef') aboutTextRef!: ElementRef;
  @ViewChild('visionMissionRef') visionMissionRef!: ElementRef;
  @ViewChild('aboutButtonsRef') aboutButtonsRef!: ElementRef;
  @ViewChild('prodiHeaderRef') prodiHeaderRef!: ElementRef;
  @ViewChild('facilitiesHeaderRef') facilitiesHeaderRef!: ElementRef;
  @ViewChild('facilitiesGridRef') facilitiesGridRef!: ElementRef;
  @ViewChild('testimonialsHeaderRef') testimonialsHeaderRef!: ElementRef;
  @ViewChild('testimonialsGridRef') testimonialsGridRef!: ElementRef;
  @ViewChild('bookSectionRef') bookSectionRef!: ElementRef;
  @ViewChild('partnerHeaderRef') partnerHeaderRef!: ElementRef;
  @ViewChild('ctaSectionRef') ctaSectionRef!: ElementRef;
  @ViewChild('galleryContainer') galleryContainer!: ElementRef;
  // Multiple Elements (List)
  @ViewChildren('prodiItem') prodiItems!: QueryList<ElementRef>;
  @ViewChildren('statsItem') statsItems!: QueryList<ElementRef>;
  @ViewChildren('scrollerTrack') scrollerTracks!: QueryList<ElementRef>; // Untuk Marquee

  // --- LOGIC VARIABLES ---
  private isBrowser: boolean;
  private animationInterval: any; // Untuk Marquee speed control
  private galleryScrollHandler: ((e: Event) => void) | null = null;
  private keyboardHandler: ((e: KeyboardEvent) => void) | null = null;

  // Hero Slider logic
  currentSlide = 0;
  autoPlayInterval: any;
  galleryAutoPlayInterval: any;
  scrollSpeed = 340;
  heroSlides: any[] = [
    {
      title: 'Membentuk Generasi <span class="text-[#FF7F11]">Profesional</span>',
      subtitle: 'Unggul Dengan Kualitas Praktik Terbaik',
      ctaText: 'Daftar Sekarang',
      ctaLink: '/pmb',
      backgroundImage: 'assets/hero-bg.png',
      badge: 'Pendaftaran 2026',
    },
  ];

  // Data Arrays
  accessItems = [
    {
      id: 1,
      title: 'Pendaftaran (PMB)',
      desc: 'Informasi jalur penerimaan mahasiswa baru, syarat pendaftaran, dan biaya.',
      icon: 'fa-user-graduate',
      link: '/pmb',
    },
    {
      id: 2,
      title: 'Program Studi',
      desc: 'Jelajahi pilihan jurusan vokasi dan fasilitas akademik yang kami sediakan.',
      icon: 'fa-book-open-reader',
      link: '/prodi-page',
    },
    {
      id: 3,
      title: 'Berita Kampus',
      desc: 'Update informasi terbaru, pengumuman penting, dan prestasi mahasiswa.',
      icon: 'fa-newspaper',
      link: '/berita',
    },
    {
      id: 4,
      title: 'Kalender Akademik',
      desc: 'Informasi jadwal perkuliahan, ujian, dan kegiatan akademik tiap semester.',
      icon: 'fa-calendar-days',
      link: '/kalender',
    },
    {
      id: 5,
      title: 'Portal Karir',
      desc: 'Informasi lowongan pekerjaan dan persiapan karir untuk mahasiswa dan alumni.',
      icon: 'fa-briefcase',
      link: '/job-portal',
    },
    {
      id: 6,
      title: 'Jurnal',
      desc: 'Akses publikasi penelitian dan karya ilmiah dosen dan mahasiswa.',
      icon: 'fa-book',
      link: '/jurnal',
    },
  ];

  prodiList = [
    {
      name: 'D-III Teknologi Informasi',
      desc: 'Fokus pada pengembangan keterampilan pemrograman, analisis sistem, dan jaringan.',
      img: '../../../../assets/images/TI/TI.png',
      link: '/prodi/teknologi-informasi',
    },
    {
      name: 'D-IV Teknologi Rekayasa Otomotif',
      desc: 'Menghasilkan sarjana terapan kompeten dalam manajerial dan perbaikan kendaraan.',
      img: '../../../../assets/images/TRO/TRO.png',
      link: '/prodi/teknik-rekayasa-otomotif',
    },
    {
      name: 'D-III Teknik Sipil',
      desc: 'Ahli madya bidang bangunan gedung, air dan transportasi.',
      img: '../../../../assets/images/SIPIL/SIPIL.png',
      link: '/prodi/teknik-sipil',
    },
    {
      name: 'D-III Akuntansi',
      desc: 'Ahli madya bidang akuntansi manajemen, biaya, dan perpajakan.',
      img: '../../../../assets/images/AK/AK.png',
      link: '/prodi/akuntansi',
    },
  ];

  stats = [
    {
      value: '1200+',
      label: 'Mahasiswa Aktif',
      icon: 'fa-users',
      link: '/mahasiswa',
    },
    {
      value: '850+',
      label: 'Alumni Sukses',
      icon: 'fa-user-graduate',
      link: '/alumni',
    },
    {
      value: '20+',
      label: 'Tenaga Pengajar',
      icon: 'fa-solid fa-user-tie',
      link: '/data-dosen',
    },
    {
      value: '50+',
      label: 'Mitra Industri',
      icon: 'fa-handshake',
      link: '/mitra',
    },
  ];

  testimonials = [
    {
      name: 'Andi Pratama',
      role: 'Software Engineer',
      prodi: 'TI 2022',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      message: 'Kurikulum up-to-date membuat saya siap menghadapi tantangan industri.',
      rating: 5,
    },
    {
      name: 'Siti Nurhaliza',
      role: 'Akuntan',
      prodi: 'Akuntansi 2021',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      message: 'Dosen kompeten dan fasilitas lengkap membuat belajar menyenangkan.',
      rating: 5,
    },
    {
      name: 'Budi Santoso',
      role: 'Engineer',
      prodi: 'TRO 2023',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      message: 'Program magang memudahkan saya mendapat pekerjaan sebelum lulus.',
      rating: 5,
    },
  ];

  facilities = [
    {
      name: 'Lab Komputer',
      desc: 'Spesifikasi tinggi',
      image: '../../../../assets/saranaprasarana/labkom.jpg',
      icon: 'fa-desktop',
    },
    {
      name: 'Bengkel Otomotif',
      desc: 'Standar industri',
      image: '../../../../assets/saranaprasarana/bengkel_otomotif.jpg',
      icon: 'fa-car',
    },
    {
      name: 'Perpustakaan',
      desc: 'Akses jurnal',
      image: '../../../../assets/saranaprasarana/perpustakaan.jpg',
      icon: 'fa-book',
    },
    {
      name: 'Bengkel Sipil',
      desc: 'Ruang kreatif',
      image: '../../../../assets/saranaprasarana/bengkel_sipil.jpg',
      icon: 'fa-camera',
    },
  ];

  selectedPartner: Partner | null = null;

  partners: Partner[] = [
    {
      name: 'Evergreen',
      logo: 'assets/partners/Logo_Evergreen.png',
      address: 'Jl. Raya Darmo Permai III, Surabaya, Jawa Timur 60189',
      phone: '(031) 7329xxx',
      email: 'contact@evergreen-indonesia.com',
    },
    {
      name: 'CodeSpace',
      logo: 'assets/partners/Logo_Codespace.png',
      address: 'CoHive 101, Kawasan Mega Kuningan, Jakarta Selatan 12950',
      phone: '(021) 5082xxxx',
      email: 'hello@codespace.id',
    },
    {
      name: 'KUA Lumajang',
      logo: 'assets/partners/Logo_Kementerian_Agama.png',
      address: 'Jl. Alun-Alun Selatan No. 7, Tompokersan, Lumajang',
      phone: '(0334) 881xxx',
      email: 'kua.lumajang@kemenag.go.id',
    },
    {
      name: 'RSUD Dr. Iskak',
      logo: 'assets/partners/Logo_RSUD_Dr.Iskak.jpg',
      address: 'Jl. Dr. Wahidin Sudiro Husodo, Tulungagung, Jawa Timur',
      phone: '(0355) 322609',
      email: 'humas@rsudiskak.com',
    },
    {
      name: 'RSUD Haryoto',
      logo: 'assets/partners/Logo_RSUD_Haryoto.png',
      address: 'Jl. Basuki Rahmat No. 5, Tompokersan, Lumajang',
      phone: '(0334) 881666',
      email: 'rsudharyoto@lumajangkab.go.id',
    },
    {
      name: 'DPRD Lumajang',
      logo: 'assets/partners/Logo-DPRD.jpeg',
      address: 'Jl. Mas Suharto No. 1, Jogotrunan, Lumajang',
      phone: '(0334) 881023',
      email: 'setwan@dprd.lumajangkab.go.id',
    },
    {
      name: 'RS Bhayangkara',
      logo: 'assets/partners/Logo-RS.Bhayangkara.png',
      address: 'Jl. Kyai Ilyas No. 5, Lumajang, Jawa Timur',
      phone: '(0334) 881771',
      email: 'rsbhayangkaralumajang@polri.go.id',
    },
    {
      name: 'Schooltech',
      logo: 'assets/partners/Logo-SchoolTech.png',
      address: 'Malang Creative Center Lt. 4, Kota Malang',
      phone: '0812-3456-xxxx',
      email: 'partnership@schooltech.co.id',
    },
    {
      name: 'PT Bidik Inovasi',
      logo: 'assets/partners/PT_Bidik Inovasi_Global.png',
      address: 'Perumahan Graha Dewata, Malang, Jawa Timur',
      phone: '(0341) 437xxxx',
      email: 'hrd@bidikinovasi.com',
    },
    {
      name: 'SD Islam Tompokersan',
      logo: 'assets/partners/Logo_SDI.png',
      address: 'Jl. Letjen Haryono 134, Tompokersan, Lumajang',
      phone: '(0334) 882xxx',
      email: 'info@sdi-tompokersan.sch.id',
    },
    {
      name: 'PT. Tata Cipta',
      logo: 'assets/partners/sigarpunbulat.png',
      address: 'Jl. Soekarno Hatta No. 9, Malang, Jawa Timur',
      phone: '(0341) 401xxx',
      email: 'admin@tatacipta.co.id',
    },
  ];

  // Book Logic vars
  bookOpen = false;
  currentBookPage = 0;
  bookPages: any[] = [];
  featuredNews = {
    title: '206 Mahasiswa Baru PSDKU Polinema Lumajang Ikuti Kuliah Umum',
    desc: 'Sebanyak 206 mahasiswa baru PSDKU Politeknik Negeri Malang...',
    date: '28/08/2025',
    category: 'Pelatihan',
    image: '../../../../assets/images/kuliahumum_2025.jpeg',
    link: 'https://d-onenews.com/...',
  };
  newsList = [];
  private flipAudio: HTMLAudioElement | null = null;

  openPartnerModal(partner: Partner) {
    this.selectedPartner = partner;

    if (this.isBrowser) {
      // 1. Matikan Lenis Scroll (Agar halaman tidak bisa digulir)
      AppComponent.lenisInstance?.stop();

      // 2. Sembunyikan Scrollbar Browser (Agar UI scrollbar hilang)
      document.body.classList.add('overflow-hidden');
    }
  }

  closeModal() {
    this.selectedPartner = null;

    if (this.isBrowser) {
      // 1. Nyalakan kembali Lenis
      AppComponent.lenisInstance?.start();

      // 2. Munculkan kembali Scrollbar
      document.body.classList.remove('overflow-hidden');
    }
  }

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
    private beritaService: beritaService,
    private ngZone: NgZone,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.prodiItemStates = this.prodiList.map(() => false);
    this.statsVisible = this.stats.map(() => false);

    if (this.isBrowser) {
      this.flipAudio = new Audio();
      this.flipAudio.src = '../../../../assets/sound/page_flip.mp3';
      this.flipAudio.load();
      this.flipAudio.volume = 0.5;
    }
  }

  ngOnInit() {
    // Book Data Setup
    this.bookPages = [
      { type: 'cover', ...this.featuredNews },
      { type: 'featured', ...this.featuredNews },
      { type: 'cta' },
    ];
    this.loadLatestNews();
    this.startAutoPlay();
    if (this.isBrowser) {
      this.startGalleryAutoPlay();
    }
  }

  loadLatestNews() {
    this.beritaService.getAllGuest().subscribe((data) => {
      // Sort news by date descending
      const sorted = data.sort((a, b) => {
        return new Date(b.tanggal || '').getTime() - new Date(a.tanggal || '').getTime();
      });

      const latest5 = sorted.slice(0, 5);

      // Update heroSlides
      const newsSlides = latest5.map((n) => ({
        title: n.judul!,
        subtitle: this.stripHtml(n.deskripsi!).substring(0, 100) + '...',
        ctaText: 'Selengkapnya',
        ctaLink: '/berita/' + n.slug,
        backgroundImage: this.getNewsFileUrl(n.file!),
        badge: 'Berita',
      }));

      // Keep only one "Daftar Sekarang" slide and add the news slides?
      // Let's replace the whole heroSlides if data is available,
      // but keep the PMB one as the first one.
      const mainSlide = {
        title: 'Membentuk Generasi <span class="text-[#FF7F11]">Profesional</span>',
        subtitle: 'Unggul Dengan Kualitas Praktik Terbaik',
        ctaText: 'Daftar Sekarang',
        ctaLink: '/pmb',
        backgroundImage: 'assets/hero-bg.png',
        badge: 'Pendaftaran 2026',
      };

      this.heroSlides = [mainSlide, ...newsSlides];

      // Also update featuredNews for the book section
      if (latest5.length > 0) {
        this.featuredNews = {
          title: latest5[0].judul!,
          desc: this.stripHtml(latest5[0].deskripsi!).substring(0, 150) + '...',
          date: latest5[0].tanggal!,
          category: latest5[0].kategori!,
          image: this.getNewsFileUrl(latest5[0].file!),
          link: '/berita/' + latest5[0].slug,
        };

        // Rebuild referensi array baru agar Angular deteksi otomatis
        this.bookPages = [
          { type: 'cover', ...this.featuredNews },
          { type: 'featured', ...this.featuredNews },
          { type: 'cta' },
        ];
      }
      this.cdr.detectChanges();
    });
  }

  // --- LOGIKA UTAMA LIVE CAROUSEL LOOPING ---
  startGalleryAutoPlay(): void {
    if (!this.isBrowser) return;

    this.ngZone.runOutsideAngular(() => {
      this.galleryAutoPlayInterval = setInterval(() => {
        this.scrollGallery('right');
      }, 4000);
    });
  }

  stopGalleryAutoPlay(): void {
    if (this.galleryAutoPlayInterval) {
      clearInterval(this.galleryAutoPlayInterval);
    }
  }

  resetGalleryAutoPlay(): void {
    this.stopGalleryAutoPlay();
    this.startGalleryAutoPlay();
  }

  scrollGallery(direction: 'left' | 'right', isManual: boolean = false): void {
    if (!this.galleryContainer) return;

    if (isManual) {
      this.resetGalleryAutoPlay();
    }

    const container = this.galleryContainer.nativeElement as HTMLElement;

    // Hentikan animasi sebelumnya jika ada
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }

    const itemWidth = 352;
    const start = container.scrollLeft;
    const maxScrollLeft = container.scrollWidth - container.clientWidth;

    // Jika tidak ada target aktif (atau target sudah tercapai),
    // set target awal berdasarkan scrollLeft saat ini
    if (this.targetScroll === null) {
      this.targetScroll = start;
    }

    // Tambahkan jarak pada target secara akumulatif
    this.targetScroll += direction === 'left' ? -itemWidth : itemWidth;

    // Terapkan batasan bungkus (wrap-around) di ujung galeri
    if (this.targetScroll < -10) {
      this.targetScroll = maxScrollLeft;
    } else if (this.targetScroll > maxScrollLeft + 10) {
      this.targetScroll = 0;
    }

    const duration = 400;
    let startTime: number | null = null;

    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    // Matikan snap sementara agar tidak bertabrakan dengan animasi JS
    container.style.scrollSnapType = 'none';

    // Salin nilai target ke variabel lokal agar tidak berubah jika user klik lagi
    // selama animasi berjalan
    const finalTarget = this.targetScroll;
    const finalStart = container.scrollLeft;

    this.ngZone.runOutsideAngular(() => {
      const animate = (time: number) => {
        if (startTime === null) {
          startTime = time;
        }

        const progress = Math.min((time - startTime) / duration, 1);

        container.scrollLeft = finalStart + (finalTarget - finalStart) * ease(progress);

        if (progress < 1) {
          this.animationId = requestAnimationFrame(animate);
        } else {
          container.scrollLeft = finalTarget;

          // Aktifkan kembali snap
          container.style.scrollSnapType = 'x mandatory';

          this.animationId = null;
          this.targetScroll = null; // Reset target agar perhitungan selanjutnya akurat
          this.updateGalleryActiveItem();
        }
      };

      this.animationId = requestAnimationFrame(animate);
    });
  }

  private stripHtml(html: string): string {
    return html.replace(/<[^>]*>?/gm, '');
  }

  private getNewsFileUrl(url?: string): string {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    const uploadsBaseUrl = environment.apiUrl.replace(/\/api$/, '');
    return url.startsWith('/') ? `${uploadsBaseUrl}${url}` : `${uploadsBaseUrl}/${url}`;
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    this.ngZone.runOutsideAngular(() => {
      setTimeout(() => {
        const container = this.galleryContainer.nativeElement as HTMLElement;
        const middleIndex = Math.floor(this.accessItems.length / 2);
        const middleElement = container.children[middleIndex] as HTMLElement;

        if (middleElement) {
          const scrollPos = middleElement.offsetLeft - container.clientWidth / 2 + middleElement.clientWidth / 2;
          container.scrollTo({ left: scrollPos, behavior: 'instant' });
        }
        this.updateGalleryActiveItem();
      }, 50);

      // Scroll listener untuk gallery active item
      const galleryEl = this.galleryContainer.nativeElement as HTMLElement;
      this.galleryScrollHandler = this.updateGalleryActiveItem.bind(this);
      galleryEl.addEventListener('scroll', this.galleryScrollHandler as EventListener);

      // Keyboard listener untuk navigasi tombol panah
      this.keyboardHandler = this.handleKeyboardNavigation.bind(this);
      document.addEventListener('keydown', this.keyboardHandler as EventListener);
    });

    // 1. Akses Cepat (Cards)
    observeElement(this.accessCardsRef, () => {
      this.animState.accessCards = 'visible';
      this.cdr.detectChanges();
    });

    // 2. About Section Parts
    observeElement(
      this.aboutSectionRef,
      () => {
        this.animState.aboutSection = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    );

    observeElement(this.aboutImageRef, () => {
      this.animState.aboutImage = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(this.aboutTextRef, () => {
      this.animState.aboutText = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(this.visionMissionRef, () => {
      this.animState.visionMission = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(this.aboutButtonsRef, () => {
      this.animState.aboutButtons = 'visible';
      this.cdr.detectChanges();
    });

    // 3. Stats (Counter Animation)
    // Kita gunakan observeArray untuk mentrigger counter angka
    observeArray(this.statsItems, (index) => {
      this.statsVisible[index] = true;
      // Panggil fungsi counter
      const element = this.statsItems.get(index)?.nativeElement.querySelector('.stat-value');
      if (element) this.animateCounter(element, this.stats[index].value);
      this.cdr.detectChanges();
    });

    // 4. Prodi List (Alternating Slide)
    observeElement(this.prodiHeaderRef, () => {
      this.animState.prodiHeader = 'visible';
      this.cdr.detectChanges();
    });

    observeArray(
      this.prodiItems,
      (index) => {
        this.prodiItemStates[index] = true;
        this.cdr.detectChanges();
      },
      0.2,
    );

    // 5. Facilities
    observeElement(this.facilitiesHeaderRef, () => {
      this.animState.facilitiesHeader = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(this.facilitiesGridRef, () => {
      this.animState.facilitiesGrid = 'visible'; // Trigger Stagger
      this.cdr.detectChanges();
    });

    // 6. Testimonials
    observeElement(this.testimonialsHeaderRef, () => {
      this.animState.testimonialsHeader = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(this.testimonialsGridRef, () => {
      this.animState.testimonialsGrid = 'visible'; // Trigger Stagger
      this.cdr.detectChanges();
    });

    // 7. Book Section
    observeElement(this.bookSectionRef, () => {
      this.animState.bookSection = 'visible';
      this.cdr.detectChanges();
    });

    // 8. Partners & CTA
    observeElement(this.partnerHeaderRef, () => {
      this.animState.partnerHeader = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(this.ctaSectionRef, () => {
      this.animState.ctaSection = 'visible';
      this.cdr.detectChanges();
    });
  }

  ngOnDestroy() {
    if (this.animationInterval) clearInterval(this.animationInterval);
    this.stopAutoPlay();

    // Hapus scroll listener gallery
    if (this.isBrowser && this.galleryContainer && this.galleryScrollHandler) {
      const el = this.galleryContainer.nativeElement as HTMLElement;
      el.removeEventListener('scroll', this.galleryScrollHandler);
    }

    // Hapus keyboard listener
    if (this.isBrowser && this.keyboardHandler) {
      document.removeEventListener('keydown', this.keyboardHandler as EventListener);
    }

    if (this.isBrowser) {
      AppComponent.lenisInstance?.start();
      document.body.classList.remove('overflow-hidden');
    }
  }

  // --- HELPER METHODS (Counter, Marquee, Slider, Book) ---

  // 1. Counter Logic
  private animateCounter(element: HTMLElement, target: string) {
    const isPercentage = target.includes('%');
    const isPlus = target.includes('+');
    const numericValue = parseInt(target.replace(/[^\d]/g, ''));
    let current = 0;
    const increment = numericValue / 50;
    const stepTime = 2000 / 50;

    this.ngZone.runOutsideAngular(() => {
      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          current = numericValue;
          clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (isPercentage ? '%' : isPlus ? '+' : '');
      }, stepTime);
    });
  }

  // 2. Marquee Logic (Slow/Speed)
  slowDownAnimation() {
    this.animateSpeed(0);
  }
  speedUpAnimation() {
    this.animateSpeed(1);
  }

  private animateSpeed(targetSpeed: number) {
    if (this.animationInterval) clearInterval(this.animationInterval);
    this.ngZone.runOutsideAngular(() => {
      this.animationInterval = setInterval(() => {
        let allFinished = true;
        this.scrollerTracks.forEach((track) => {
          const animations = track.nativeElement.getAnimations();
          animations.forEach((animation: Animation) => {
            const diff = targetSpeed - animation.playbackRate;
            if (Math.abs(diff) < 0.05) {
              animation.playbackRate = targetSpeed;
            } else {
              animation.playbackRate += diff * 0.1;
              allFinished = false;
            }
          });
        });
        if (allFinished) clearInterval(this.animationInterval);
      }, 20);
    });
  }

  // 3. Slider Logic
  startAutoPlay() {
    if (this.isBrowser) {
      this.ngZone.runOutsideAngular(() => {
        this.autoPlayInterval = setInterval(() => {
          this.ngZone.run(() => {
            this.nextSlide();
          });
        }, 5000);
      });
    }
  }
  stopAutoPlay() {
    if (this.autoPlayInterval) clearInterval(this.autoPlayInterval);
  }
  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
    this.resetAutoPlay();
  }
  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.heroSlides.length - 1 : this.currentSlide - 1;
    this.resetAutoPlay();
  }
  goToSlide(i: number) {
    this.currentSlide = i;
    this.resetAutoPlay();
  }
  resetAutoPlay() {
    this.stopAutoPlay();
    this.startAutoPlay();
  }

  // 4. Book Logic
  flipPage(direction: 'next' | 'prev') {
    let changed = false;
    if (direction === 'next' && this.currentBookPage < this.bookPages.length - 1) {
      this.currentBookPage++;
      changed = true;
    } else if (direction === 'prev' && this.currentBookPage > 0) {
      this.currentBookPage--;
      changed = true;
    }

    if (changed && this.isBrowser) {
      this.flipAudio?.play().catch((e) => console.warn(e));
    }
  }

  getZIndex(index: number): number {
    return index < this.currentBookPage ? index + 1 : this.bookPages.length - index + 100;
  }

  // 5. Gallery Scroll Logic
  private animationId: number | null = null;
  private targetScroll: number | null = null;

  // 6. Gallery — update active card based on scroll position
  private updateGalleryActiveItem(): void {
    if (!this.galleryContainer) return;

    const container = this.galleryContainer.nativeElement as HTMLElement;
    const items = container.querySelectorAll<HTMLElement>(':scope > a');
    const containerCenter = container.scrollLeft + container.clientWidth / 2;

    let closestIdx = 0;
    let closestDist = Infinity;

    items.forEach((item, idx) => {
      const itemCenter = item.offsetLeft + item.clientWidth / 2;
      const dist = Math.abs(itemCenter - containerCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    items.forEach((item, idx) => {
      item.classList.remove('active', 'left-item', 'right-item');
      if (idx < closestIdx) {
        item.classList.add('left-item');
      } else if (idx > closestIdx) {
        item.classList.add('right-item');
      }
    });
    const activeItem = items[closestIdx];
    if (activeItem) {
      activeItem.classList.add('active');
    }
  }

  // 7. Keyboard Navigation untuk Gallery (ArrowLeft / ArrowRight)
  private handleKeyboardNavigation(event: KeyboardEvent): void {
    // Abaikan jika user sedang mengetik di input / textarea
    const activeTagName = document.activeElement?.tagName;
    if (
      activeTagName === 'INPUT' ||
      activeTagName === 'TEXTAREA' ||
      document.activeElement?.hasAttribute('contenteditable')
    ) {
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.scrollGallery('left', true);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.scrollGallery('right', true);
    }
  }
}
