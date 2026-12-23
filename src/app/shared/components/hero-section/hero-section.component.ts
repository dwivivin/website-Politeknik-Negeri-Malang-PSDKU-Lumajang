import {
  Component,
  Input,
  ElementRef,
  ViewChild,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

// Import Animasi & Utils
import { fadeSlideRight, staggerContainer } from '../../animations/custom-animations'; // Sesuaikan path
import { observeElement } from '../../utils/observer-utils'; // Sesuaikan path

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-section.component.html',
  animations: [fadeSlideRight, staggerContainer],
})
export class HeroSectionComponent implements AfterViewInit {
  // Input untuk Teks Background Besar
  @Input() bgText: string = '';

  // State Animasi Internal
  animState = {
    heroBg: 'hidden',
    heroContent: 'hidden',
  };

  // View Child untuk target Observer
  @ViewChild('heroBgRef') heroBgRef!: ElementRef;
  @ViewChild('heroContentRef') heroContentRef!: ElementRef;

  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    // 1. Observe Background Text
    observeElement(this.heroBgRef, () => {
      this.animState.heroBg = 'visible';
      this.cdr.detectChanges();
    });

    // 2. Observe Content (Title, Breadcrumb, etc)
    observeElement(this.heroContentRef, () => {
      this.animState.heroContent = 'visible';
      this.cdr.detectChanges();
    });
  }
}
