import {
  Component,
  AfterViewInit,
  ViewChild,
  ElementRef,
  ChangeDetectorRef,
  Inject,
  PLATFORM_ID,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  fadeSlideUp,
  fadeSlideLeft,
  fadeSlideRight,
  staggerContainer,
  rushSlideLeft,
  scaleIn,
} from '../../../shared/animations/custom-animations';
import { observeElement } from '../../../shared/utils/observer-utils';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';
import { AppComponent } from '../../../app.component';
import { pmbService } from '../../../services/pmb.service';
import { pmb, pmbPreviewImage } from '../../../models/pmb.model';

type JalurCard = {
  nama: string;
  singkatan: string;
  deskripsi: string;
  tanggalList: string[];
  badge: string;
  color: string;
  link: string;
  linkText: string;
};

@Component({
  selector: 'app-pmb',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroSectionComponent],
  templateUrl: './pmb.component.html',
  styleUrls: ['./pmb.component.css'],
  animations: [fadeSlideUp, fadeSlideLeft, rushSlideLeft, fadeSlideRight, staggerContainer, scaleIn],
})
export class PmbComponent implements OnInit, AfterViewInit, OnDestroy {
  data: JalurCard[] = [];
  isPageLoading = false;
  isBrosurLoading = false;

  brosurPdfUrl = '';
  brosurTitle = '';

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
    private pmbService: pmbService,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  private readonly jalurStatic: Record<string, Omit<JalurCard, 'tanggalList'>> = {
    SNBP: {
      nama: 'SNBP',
      singkatan: 'Seleksi Nasional Berdasarkan Prestasi',
      deskripsi: 'Jalur undangan berdasarkan nilai rapor dan prestasi akademik/non-akademik siswa SMA/SMK/MA.',
      badge: 'Nasional',
      color: 'bg-[#F2F7FF] border-[#D7E6FF] text-[#051D47]',
      link: 'https://portal-snpmb.bppp.kemdikbud.go.id',
      linkText: 'Portal SNPMB',
    },
    SNBT: {
      nama: 'SNBT',
      singkatan: 'Seleksi Nasional Berdasarkan Tes',
      deskripsi: 'Seleksi masuk perguruan tinggi negeri menggunakan tes UTBK (Ujian Tulis Berbasis Komputer).',
      badge: 'Nasional',
      color: 'bg-[#F2F7FF] border-[#D7E6FF] text-[#051D47]',
      link: 'https://portal-snpmb.bppp.kemdikbud.go.id',
      linkText: 'Portal SNPMB',
    },
    MANDIRI: {
      nama: 'MANDIRI',
      singkatan: 'Seleksi Mandiri Polinema',
      deskripsi: 'Jalur seleksi yang diselenggarakan secara mandiri oleh Polinema (Tes Tulis & Gelombang).',
      badge: 'Kampus',
      color: 'bg-[#FFF4E8] border-[#FFE2C6] text-[#E96B0A]',
      link: 'http://spmb.polinema.ac.id',
      linkText: 'Web SPMB Polinema',
    },
  };

  private isAktif(kondisi: boolean | string | undefined): boolean {
    if (typeof kondisi === 'boolean') return kondisi;
    return String(kondisi || '').toUpperCase() === 'AKTIF';
  }

  load(): void {
    this.isPageLoading = true;

    this.pmbService.getAllGuest().subscribe((rows: pmb[]) => {
      const active = rows.filter((r) => this.isAktif(r?.kondisi));

      const grouped: Record<string, pmb[]> = {};
      for (const r of active) {
        const key = String(r?.jalur_pendaftaran || '').toUpperCase();
        if (!grouped[key]) grouped[key] = [];
        grouped[key].push(r);
      }

      this.data = Object.keys(this.jalurStatic)
        .map((key) => {
          const base = this.jalurStatic[key];
          if (!base) return null;

          const list = (grouped[key] || []).map((r) =>
            this.formatTanggalRange(r?.tanggal_mulai || '', r?.tanggal_selesai || ''),
          );

          return {
            ...base,
            tanggalList: list.length ? list : ['-'],
          };
        })
        .filter(Boolean) as JalurCard[];

      this.isPageLoading = false;

      this.isBrosurLoading = true;
      const brosurRows = active.filter((r) => !!r?.nama_brosur && !!r?.file);

      const selected = brosurRows.sort((a, b) => (b.id_pmb ?? 0) - (a.id_pmb ?? 0))[0];

      const previews = (selected?.previewImages || [])
        .slice()
        .sort((a: pmbPreviewImage, b: pmbPreviewImage) => (a.page_no ?? 0) - (b.page_no ?? 0))
        .map((x: pmbPreviewImage) => x.image_url)
        .filter(Boolean);

      this.brosurFullImages = previews;
      this.brosurPdfUrl = selected?.file || '';
      this.brosurTitle = selected?.nama_brosur || '';
      this.previewIndex = 0;
      this.isBrosurLoading = false;
    });
  }

  ngOnInit(): void {
    this.load();
  }

  isModalOpen = false;
  private isBrowser: boolean;

  zoomLevel = 1;
  minZoom = 1;
  maxZoom = 4;

  translateX = 0;
  translateY = 0;
  lastTranslateX = 0;
  lastTranslateY = 0;
  isDragging = false;
  dragStartX = 0;
  dragStartY = 0;

  private initialTouchDistance = 0;
  private touchStartY = 0;
  private lastScale = 1;

  previewIndex = 0;
  brosurFullImages: string[] = [];

  utilityMenu = [
    {
      title: 'Mekanisme Pembayaran',
      icon: 'fa-solid fa-credit-card',
      link: 'http://spmb.polinema.ac.id/portal/pembayaran',
      desc: 'Panduan tata cara pembayaran pendaftaran.',
    },
    {
      title: 'Daftar Ulang',
      icon: 'fa-solid fa-file-signature',
      link: 'https://daftarulang.polinema.ac.id/',
      desc: 'Proses registrasi bagi peserta yang lolos.',
    },
    {
      title: 'Hasil Seleksi',
      icon: 'fa-solid fa-bullhorn',
      link: 'https://hasilseleksi.polinema.ac.id/',
      desc: 'Cek pengumuman kelulusan semua jalur.',
    },
  ];

  prodiList = [
    {
      code: 'D3',
      name: 'Teknologi Sipil',
      icon: 'fa-solid fa-building',
      link: '/prodi/teknik-sipil',
    },
    {
      code: 'D3',
      name: 'Teknologi Informasi',
      icon: 'fa-solid fa-laptop-code',
      link: '/prodi/teknologi-informasi',
    },
    {
      code: 'D3',
      name: 'Akuntansi',
      icon: 'fa-solid fa-calculator',
      link: '/prodi/akuntansi',
    },
    {
      code: 'D4',
      name: 'Teknologi Rekayasa Otomotif',
      icon: 'fa-solid fa-car',
      link: '/prodi/teknik-rekayasa-otomotif',
    },
  ];

  animState = {
    prodi: 'hidden',
    jalur: 'hidden',
    brosur: 'hidden',
    utility: 'hidden',
  };

  @ViewChild('prodiRef') prodiRef!: ElementRef;
  @ViewChild('jalurRef') jalurRef!: ElementRef;
  @ViewChild('brosurRef') brosurRef!: ElementRef;
  @ViewChild('utilityRef') utilityRef!: ElementRef;

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    observeElement(
      this.prodiRef,
      () => {
        this.animState.prodi = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    );

    observeElement(
      this.jalurRef,
      () => {
        this.animState.jalur = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    );

    observeElement(
      this.brosurRef,
      () => {
        this.animState.brosur = 'visible';
        this.cdr.detectChanges();
      },
      0.2,
    );

    observeElement(
      this.utilityRef,
      () => {
        this.animState.utility = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    );
  }

  toggleModal(state: boolean) {
    this.isModalOpen = state;
    if (this.isBrowser) {
      if (state) {
        AppComponent.lenisInstance?.stop();
        document.body.classList.add('overflow-hidden');
        this.resetZoomAndPan();
      } else {
        AppComponent.lenisInstance?.start();
        document.body.classList.remove('overflow-hidden');
      }
    }
  }

  resetZoomAndPan() {
    this.zoomLevel = 1;
    this.translateX = 0;
    this.translateY = 0;
    this.lastTranslateX = 0;
    this.lastTranslateY = 0;
    this.lastScale = 1;
  }

  nextPreview(event: Event) {
    event.stopPropagation();
    if (this.previewIndex < this.brosurFullImages.length - 1) {
      this.previewIndex++;
    }
  }

  prevPreview(event: Event) {
    event.stopPropagation();
    if (this.previewIndex > 0) {
      this.previewIndex--;
    }
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  resetZoom() {
    this.zoomLevel = 1;
    this.lastScale = 1;
  }

  private parseDate(dateStr?: string): Date | null {
    if (!dateStr) return null;
    const [y, m, d] = dateStr.split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  private formatTanggalRange(mulai?: string, selesai?: string): string {
    const start = this.parseDate(mulai);
    const end = this.parseDate(selesai);

    if (!start && !end) return '-';

    const fmtFull = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const fmtMonth = new Intl.DateTimeFormat('id-ID', { month: 'short' });

    if (start && end) {
      if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
        const month = fmtMonth.format(start);
        return `${start.getDate()} ${month} - ${end.getDate()} ${month} ${end.getFullYear()}`;
      }
      return `${fmtFull.format(start)} - ${fmtFull.format(end)}`;
    }

    return fmtFull.format(start ?? end!);
  }

  onMouseDown(event: MouseEvent) {
    if (this.zoomLevel > 1) {
      event.preventDefault();
      this.isDragging = true;
      this.dragStartX = event.clientX;
      this.dragStartY = event.clientY;
    }
  }

  onMouseMove(event: MouseEvent) {
    if (this.isDragging && this.zoomLevel > 1) {
      event.preventDefault();
      const deltaX = event.clientX - this.dragStartX;
      const deltaY = event.clientY - this.dragStartY;
      this.translateX = this.lastTranslateX + deltaX;
      this.translateY = this.lastTranslateY + deltaY;
    }
  }

  onMouseUpOrLeave() {
    if (this.isDragging) {
      this.isDragging = false;
      this.lastTranslateX = this.translateX;
      this.lastTranslateY = this.translateY;
    }
  }

  onWheel(event: WheelEvent) {
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.2 : 0.2;
    const newZoom = this.zoomLevel + delta;

    this.zoomLevel = Math.min(Math.max(newZoom, this.minZoom), this.maxZoom);

    if (this.zoomLevel === 1) {
      this.translateX = 0;
      this.translateY = 0;
      this.lastTranslateX = 0;
      this.lastTranslateY = 0;
    }
  }

  onTouchStart(event: TouchEvent) {
    if (event.touches.length === 2) {
      this.initialTouchDistance = this.getDistance(event.touches);
    } else if (event.touches.length === 1) {
      this.isDragging = true;
      this.dragStartX = event.touches[0].clientX;
      this.dragStartY = event.touches[0].clientY;
      this.touchStartY = event.touches[0].clientY;
    }
  }

  onTouchMove(event: TouchEvent) {
    if (event.touches.length === 2) {
      event.preventDefault();
      const currentDistance = this.getDistance(event.touches);
      if (this.initialTouchDistance > 0) {
        const scaleChange = currentDistance / this.initialTouchDistance;
        this.zoomLevel = Math.min(Math.max(this.lastScale * scaleChange, this.minZoom), this.maxZoom);
      }
    } else if (event.touches.length === 1 && this.isDragging) {
      if (this.zoomLevel > 1) {
        event.preventDefault();
        const clientX = event.touches[0].clientX;
        const clientY = event.touches[0].clientY;

        const deltaX = clientX - this.dragStartX;
        const deltaY = clientY - this.dragStartY;

        this.translateX = this.lastTranslateX + deltaX;
        this.translateY = this.lastTranslateY + deltaY;
      }
    }
  }

  onTouchEnd(event: TouchEvent) {
    if (event.touches.length < 2) {
      this.lastScale = this.zoomLevel;
    }

    if (this.isDragging) {
      this.isDragging = false;
      this.lastTranslateX = this.translateX;
      this.lastTranslateY = this.translateY;
    }

    if (this.zoomLevel === 1 && event.changedTouches.length === 1) {
      const touchEndY = event.changedTouches[0].clientY;
      const diffY = this.touchStartY - touchEndY;

      if (diffY > 100) {
        this.toggleModal(false);
      }
    }
  }

  private getDistance(touches: TouchList): number {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  ngOnDestroy() {
    if (this.isBrowser) {
      AppComponent.lenisInstance?.start();
      document.body.classList.remove('overflow-hidden');
    }
  }
}
