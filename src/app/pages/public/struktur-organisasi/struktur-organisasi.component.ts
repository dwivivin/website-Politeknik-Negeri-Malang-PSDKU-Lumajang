import { Component, AfterViewInit, ViewChild, ElementRef, ChangeDetectorRef, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';
// Import animasi yang sama dengan Visi Misi
import { fadeSlideUp, staggerContainer, scaleIn, fadeSlideIn } from '../../../shared/animations/custom-animations';
import { observeElement } from '../../../shared/utils/observer-utils';

interface Leader {
  name: string;
  nip: string;
  position: string;
  photo: string;
  education: string[];
  career: string[];
}

@Component({
  selector: 'app-struktur-organisasi',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroSectionComponent],
  templateUrl: './struktur-organisasi.component.html',
  animations: [fadeSlideUp, staggerContainer, scaleIn, fadeSlideIn],
})
export class StrukturOrganisasiComponent implements AfterViewInit {
  // --- State Management ---
  activeTab: 'struktur' | 'pimpinan' = 'struktur';
  pimpinanBannerImage = 'assets/bahan/fotbar-pimpinan.png';
  chartImageUrl: string = 'assets/bahan/struktur-organisasi.png';

  // --- Zoom Logic State ---
  isZoomed = false;
  zoomScale = 2.5;
  originX = 50;
  originY = 50;

  // --- Animation States ---
  animState = {
    strukturSection: 'hidden',
    pimpinanBanner: 'hidden',
    leadersList: 'hidden',
  };

  // --- ViewChild Refs ---
  // Menggunakan static: false karena elemen berada di dalam *ngIf
  @ViewChild('strukturRef') strukturRef?: ElementRef;
  @ViewChild('bannerRef') bannerRef?: ElementRef;
  @ViewChild('leadersRef') leadersRef?: ElementRef;

  private isBrowser: boolean;

  // --- Data Pimpinan ---
  leaders: Leader[] = [
    {
      name: 'Ir. Supriatna Adhisuwignjo, ST., MT.',
      nip: '19710108 199903 1 001',
      position: 'Direktur',
      photo: 'assets/pimpinan/direktur.jpg',
      education: ['S2 - Teknik Elektro, Universitas Brawijaya', 'S1 - Teknik Elektro, Universitas Brawijaya'],
      career: ['Direktur Polinema (2021 - Sekarang)', 'Wakil Direktur I (2018 - 2021)', 'Ketua Jurusan Teknik Elektro'],
    },
    {
      name: 'Assoc. Prof. Ratih Indri Hapsari, ST., MT., Ph.D.',
      nip: '19760706 200003 2 001',
      position: 'Wakil Direktur I',
      photo: 'assets/pimpinan/wadir1.jpg',
      education: [
        'Ph.D. - Water Resources Engineering, Kyoto University',
        'S2 - Water Resources Engineering, Kyoto University',
      ],
      career: ['Wakil Direktur I Bidang Akademik', 'Staf Ahli Wakil Direktur I', 'Dosen Teknik Sipil'],
    },
    {
      name: 'Jaswadi, SE., M.Si., Ak., CA., CPA.',
      nip: '19741126 199903 1 001',
      position: 'Wakil Direktur II',
      photo: 'assets/pimpinan/wadir2.jpg',
      education: ['S2 - Ilmu Akuntansi, Universitas Gadjah Mada', 'S1 - Akuntansi, Universitas Brawijaya'],
      career: [
        'Wakil Direktur II Bidang Umum dan Keuangan',
        'Kepala Unit Satuan Pengawasan Internal',
        'Dosen Akuntansi',
      ],
    },
    {
      name: 'Dr. Eng. Anggit Grahito Wicaksono, ST., MT.',
      nip: '19790520 200501 1 001',
      position: 'Wakil Direktur III',
      photo: 'assets/man-avatar.jpg',
      education: ['Ph.D. - Electrical Engineering, Kyushu University', 'S2 - Teknik Elektro, ITS Surabaya'],
      career: ['Wakil Direktur III Bidang Kemahasiswaan', 'Kepala UPT Komputer', 'Dosen Teknik Kimia'],
    },
  ];

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    this.setupObservers();
  }

  // Fungsi untuk mensetup observer.
  // Dipanggil saat Init dan saat Tab berubah.
  private setupObservers() {
    if (!this.isBrowser) return;

    // Beri sedikit delay agar DOM *ngIf ter-render
    setTimeout(() => {
      if (this.activeTab === 'struktur' && this.strukturRef) {
        observeElement(this.strukturRef, () => {
          this.animState.strukturSection = 'visible';
          this.cdr.detectChanges();
        });
      } else if (this.activeTab === 'pimpinan') {
        if (this.bannerRef) {
          observeElement(this.bannerRef, () => {
            this.animState.pimpinanBanner = 'visible';
            this.cdr.detectChanges();
          });
        }
        if (this.leadersRef) {
          observeElement(
            this.leadersRef,
            () => {
              this.animState.leadersList = 'visible';
              this.cdr.detectChanges();
            },
            0.2,
          );
        }
      }
    }, 100);
  }

  setActiveTab(tab: 'struktur' | 'pimpinan') {
    this.activeTab = tab;
    // Reset state animasi saat tab ganti agar bisa di-trigger ulang
    this.resetAnimState();
    // Setup observer ulang untuk elemen baru yang muncul dari *ngIf
    this.setupObservers();
  }

  private resetAnimState() {
    this.animState = {
      strukturSection: 'hidden',
      pimpinanBanner: 'hidden',
      leadersList: 'hidden',
    };
  }

  // --- Zoom Logic ---

  handleMouseMove(e: MouseEvent) {
    if (!this.isZoomed) return;

    const container = e.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();

    // Hitung posisi kursor dalam persen terhadap container
    this.originX = ((e.clientX - rect.left) / rect.width) * 100;
    this.originY = ((e.clientY - rect.top) / rect.height) * 100;
  }

  toggleZoom() {
    this.isZoomed = !this.isZoomed;
  }

  resetZoom() {
    this.isZoomed = false;
  }
}
