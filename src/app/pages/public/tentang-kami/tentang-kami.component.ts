import { Component, AfterViewInit, ViewChild, ElementRef, ChangeDetectorRef, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  fadeSlideUp,
  fadeSlideLeft,
  fadeSlideRight,
  staggerContainer,
} from '../../../shared/animations/custom-animations';
import { observeElement } from '../../../shared/utils/observer-utils';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';

@Component({
  selector: 'app-tentang-kami',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroSectionComponent], // Tambahkan RouterModule untuk routerLink
  templateUrl: './tentang-kami.component.html',
  styleUrls: ['./tentang-kami.component.css'],
  animations: [fadeSlideUp, fadeSlideLeft, fadeSlideRight, staggerContainer],
})
export class TentangKamiComponent implements AfterViewInit {
  // --- Data Variables ---
  direktur = {
    nama: 'Gunawan Budiprasetyo, S.T., M.MT., Ph.D.',
    nip: 'NIP. 197704242008121001',
    foto: 'assets/bahan/sambutan_kaprodi.JPG',
  };

  // --- Animation State Object ---
  animState = {
    heroTitle: 'hidden',
    heroText: 'hidden',
    profilHeader: 'hidden',
    profilText: 'hidden',
    profilStats: 'hidden',
    profilImage: 'hidden',
    sambutanHeader: 'hidden',
    sambutanFoto: 'hidden',
    sambutanText: 'hidden',
  };

  // --- ViewChild References ---
  @ViewChild('heroTitleRef') heroTitleRef!: ElementRef;
  @ViewChild('heroTextRef') heroTextRef!: ElementRef;
  @ViewChild('profilHeaderRef') profilHeaderRef!: ElementRef;
  @ViewChild('profilTextRef') profilTextRef!: ElementRef;
  @ViewChild('profilStatsRef') profilStatsRef!: ElementRef;
  @ViewChild('profilImageRef') profilImageRef!: ElementRef;
  @ViewChild('sambutanHeaderRef') sambutanHeaderRef!: ElementRef;
  @ViewChild('sambutanFotoRef') sambutanFotoRef!: ElementRef;
  @ViewChild('sambutanTextRef') sambutanTextRef!: ElementRef;

  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // --- HERO SECTION ---
    observeElement(
      this.heroTitleRef,
      () => {
        this.animState.heroTitle = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    ); // Muncul cepat

    observeElement(
      this.heroTextRef,
      () => {
        this.animState.heroText = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    );

    // --- PROFIL SECTION ---
    observeElement(this.profilHeaderRef, () => {
      this.animState.profilHeader = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(this.profilTextRef, () => {
      this.animState.profilText = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(this.profilStatsRef, () => {
      this.animState.profilStats = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(
      this.profilImageRef,
      () => {
        this.animState.profilImage = 'visible';
        this.cdr.detectChanges();
      },
      0.3,
    ); // Delay sedikit agar smooth

    // --- SAMBUTAN SECTION ---
    observeElement(this.sambutanHeaderRef, () => {
      this.animState.sambutanHeader = 'visible';
      this.cdr.detectChanges();
    });

    observeElement(
      this.sambutanFotoRef,
      () => {
        this.animState.sambutanFoto = 'visible';
        this.cdr.detectChanges();
      },
      0.3,
    );

    observeElement(
      this.sambutanTextRef,
      () => {
        this.animState.sambutanText = 'visible';
        this.cdr.detectChanges();
      },
      0.3,
    );
  }
}
