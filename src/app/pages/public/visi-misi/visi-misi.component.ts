import { Component, AfterViewInit, ViewChild, ElementRef, ChangeDetectorRef, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';
// Pastikan path animasi sesuai dengan project Anda
import {
  fadeSlideUp,
  fadeSlideRight,
  fadeSlideLeft,
  staggerContainer,
  scaleIn,
} from '../../../shared/animations/custom-animations';
import { observeElement } from '../../../shared/utils/observer-utils';

@Component({
  selector: 'app-visi-misi',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroSectionComponent],
  templateUrl: './visi-misi.component.html',
  animations: [fadeSlideUp, fadeSlideRight, fadeSlideLeft, staggerContainer, scaleIn],
})
export class VisiMisiComponent implements AfterViewInit {
  // --- Data Riset Polinema PSDKU ---
  visi = 'Menjadi Lembaga Pendidikan Tinggi Vokasi yang Unggul dalam Persaingan Global.';

  misiList = [
    {
      icon: 'fa-solid fa-graduation-cap',
      text: 'Menyelenggarakan dan mengembangkan pendidikan vokasi yang berkualitas, inovatif, dan berdaya saing sesuai kebutuhan industri.',
    },
    {
      icon: 'fa-solid fa-flask',
      text: 'Menyelenggarakan penelitian terapan dan pengabdian kepada masyarakat yang bermanfaat bagi pengembangan IPTEK dan kesejahteraan.',
    },
    {
      icon: 'fa-solid fa-gavel',
      text: 'Menyelenggarakan sistem pengelolaan pendidikan dengan berdasar pada prinsip-prinsip tata pamong yang baik (Good Governance).',
    },
    {
      icon: 'fa-solid fa-handshake',
      text: 'Mengembangkan kerjasama yang saling menguntungkan dengan berbagai pihak, baik dalam maupun luar negeri.',
    },
  ];

  tujuanList = [
    'Menghasilkan lulusan yang memiliki kompetensi hard skill dan soft skill yang unggul.',
    'Menghasilkan karya penelitian terapan yang dapat dihilirisasi ke industri.',
    'Mewujudkan iklim akademik yang kondusif dan berorientasi pada kewirausahaan.',
    'Meningkatkan kualitas layanan manajemen berbasis teknologi informasi.',
  ];

  sasaranList = [
    'Meningkatnya kualitas input, proses, dan output pembelajaran.',
    'Meningkatnya reputasi institusi di tingkat nasional dan internasional.',
    'Tercapainya efisiensi dan efektivitas pengelolaan sumber daya.',
    'Terwujudnya kemandirian institusi melalui unit usaha dan kerjasama.',
  ];

  // --- Animation States ---
  animState = {
    heroTitle: 'hidden',
    heroText: 'hidden',
    visiSection: 'hidden',
    misiSection: 'hidden',
    tujuanSasaran: 'hidden',
  };

  // --- ViewChild Refs ---
  @ViewChild('heroTitleRef') heroTitleRef!: ElementRef;
  @ViewChild('heroTextRef') heroTextRef!: ElementRef;
  @ViewChild('visiRef') visiRef!: ElementRef;
  @ViewChild('misiRef') misiRef!: ElementRef;
  @ViewChild('tujuanSasaranRef') tujuanSasaranRef!: ElementRef;

  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // Trigger Animasi Scroll (Sekali jalan saat elemen terlihat)

    // Hero
    observeElement(this.heroTitleRef, () => {
      this.animState.heroTitle = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(
      this.heroTextRef,
      () => {
        this.animState.heroText = 'visible';
        this.cdr.detectChanges();
      },
      0.2,
    );

    // Visi
    observeElement(this.visiRef, () => {
      this.animState.visiSection = 'visible';
      this.cdr.detectChanges();
    });

    // Misi List
    observeElement(
      this.misiRef,
      () => {
        this.animState.misiSection = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    );

    // Tujuan & Sasaran
    observeElement(this.tujuanSasaranRef, () => {
      this.animState.tujuanSasaran = 'visible';
      this.cdr.detectChanges();
    });
  }
}
