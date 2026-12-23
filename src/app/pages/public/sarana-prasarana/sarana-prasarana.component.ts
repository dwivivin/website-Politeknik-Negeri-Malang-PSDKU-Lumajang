import {
  Component,
  OnInit,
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
import { Router } from '@angular/router';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';
import { fadeSlideUp, staggerContainer } from '../../../shared/animations/custom-animations';
import { observeElement } from '../../../shared/utils/observer-utils';
import { sarprasService } from '../../../services/sarpras.service';
import { FACILITIES, Facility, FacilityCategory, buildCategories, toFacility } from './sarpras.data';

type SarprasFilter = 'semua' | 'akademik' | 'non-akademik';

@Component({
  selector: 'app-sarana-prasarana',
  standalone: true,
  imports: [CommonModule, HeroSectionComponent],
  templateUrl: './sarana-prasarana.component.html',
  styleUrls: ['./sarana-prasarana.component.css'],
  animations: [fadeSlideUp, staggerContainer],
})
export class SaranaPrasaranaComponent implements OnInit, AfterViewInit {
  // --- Filter State ---
  selectedFilter: SarprasFilter = 'semua';

  // --- Data dari backend (API /api/sarpras). Objek kategori dibiarkan tetap,
  // hanya isi items yang diganti, supaya animasi per kategori tidak ter-reset. ---
  facilities: FacilityCategory[] = buildCategories([]);

  get filteredFacilities(): FacilityCategory[] {
    if (this.selectedFilter === 'semua') {
      return this.facilities;
    }
    return this.facilities.filter((category) => category.key === this.selectedFilter);
  }

  setFilter(filter: SarprasFilter): void {
    this.selectedFilter = filter;
  }

  // --- Animation State ---
  animState = {
    heroTitle: 'hidden',
    heroText: 'hidden',
  };

  categoryStates: string[] = this.facilities.map(() => 'hidden');

  // --- View References ---
  @ViewChild('heroTitleRef') heroTitleRef!: ElementRef;
  @ViewChild('heroTextRef') heroTextRef!: ElementRef;
  @ViewChildren('categoryRef') categoryRefs!: QueryList<ElementRef>;

  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private sarprasApi: sarprasService,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    this.sarprasApi.getAllGuest().subscribe({
      next: (list) => this.setItems(list.map(toFacility)),
      // backend tidak bisa dihubungi -> pakai data cadangan
      error: () => this.setItems(FACILITIES.flatMap((c) => c.items)),
    });
  }

  private setItems(items: Facility[]): void {
    this.facilities.forEach((cat) => {
      cat.items = items.filter((i) => i.kategori === cat.key);
    });
    this.cdr.detectChanges();
  }

  // Tombol "Lihat Detail" -> /sarana-prasarana/:slug
  onLihatDetail(item: Facility): void {
    this.router.navigate(['/sarana-prasarana', item.slug]);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    observeElement(
      this.heroTitleRef,
      () => {
        this.animState.heroTitle = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    );

    observeElement(
      this.heroTextRef,
      () => {
        this.animState.heroText = 'visible';
        this.cdr.detectChanges();
      },
      0.1,
    );

    this.categoryRefs.forEach((ref, index) => {
      observeElement(
        ref,
        () => {
          this.categoryStates[index] = 'visible';
          this.cdr.detectChanges();
        },
        0.2,
      );
    });
  }
}
