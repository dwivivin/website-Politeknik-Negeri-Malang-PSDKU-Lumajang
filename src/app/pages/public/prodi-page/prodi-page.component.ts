//prodi-page.component.ts
import {
  Component,
  AfterViewInit,
  ViewChild,
  ViewChildren,
  QueryList,
  ElementRef,
  ChangeDetectorRef,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';
import { fadeSlideUp, staggerContainer } from '../../../shared/animations/custom-animations';
import { observeElement } from '../../../shared/utils/observer-utils';
import { RouterModule } from '@angular/router';

interface ProgramStudi {
  name: string;
  image: string;
  link: string;
}

@Component({
  selector: 'app-prodi-page',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroSectionComponent],
  templateUrl: './prodi-page.component.html',
  styleUrls: ['./prodi-page.component.css'],
  animations: [fadeSlideUp, staggerContainer],
})
export class ProdiPageComponent {
  programs: ProgramStudi[] = [
    {
      name: 'D-III Teknologi Informasi',
      image: '../../../../assets/images/TI/TI.png',
      link: '/prodi/teknologi-informasi',
    },
    {
      name: 'D-III Teknik Sipil',
      image: '../../../../assets/images/SIPIL/SIPIL.png',
      link: '/prodi/teknik-sipil',
    },
    {
      name: 'D-IV Teknik Rekayasa Otomotif',
      image: '../../../../assets/images/TRO/TRO.png',
      link: '/prodi/teknik-rekayasa-otomotif',
    },
    {
      name: 'D-III Akuntansi',
      image: '../../../../assets/images/AK/AK.png',
      link: '/prodi/akuntansi',
    },
  ];

  animState = {
    heroTitle: 'hidden',
    heroText: 'hidden',
  };
  // --- View References ---
  @ViewChild('heroTitleRef') heroTitleRef!: ElementRef;
  @ViewChild('heroTextRef') heroTextRef!: ElementRef;
  @ViewChildren('prodiRef') categoryRefs!: QueryList<ElementRef>;

  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // 1. Observe Hero Title
    observeElement(
      this.heroTitleRef,
      () => {
        this.animState.heroTitle = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    );

    // 2. Observe Hero Text
    observeElement(
      this.heroTextRef,
      () => {
        this.animState.heroText = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    );

    // 3. Observe Categories (Dynamic Loop)
  }
}
