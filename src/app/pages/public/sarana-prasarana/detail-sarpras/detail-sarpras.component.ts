import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, switchMap } from 'rxjs';
import { HeroSectionComponent } from '../../../../shared/components/hero-section/hero-section.component';
import { sarprasService } from '../../../../services/sarpras.service';
import { CATEGORY_META, Facility, findFacility, toFacility } from '../sarpras.data';

@Component({
  selector: 'app-detail-sarpras',
  standalone: true,
  imports: [CommonModule, RouterLink, HeroSectionComponent],
  templateUrl: './detail-sarpras.component.html',
  styleUrls: ['./detail-sarpras.component.css'],
})
export class DetailSarprasComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private api = inject(sarprasService);

  item?: Facility;
  categoryMeta?: { title: string; icon: string };
  activeIndex = 0;
  loading = true;

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const slug = params.get('slug') ?? '';
          this.loading = true;
          return this.api.getBySlugGuest(slug).pipe(
            map((data) => toFacility(data) as Facility | null),
            // 404 = memang tidak ada; error lain (backend mati) = pakai data cadangan
            catchError((err) => of(err?.status === 404 ? null : (findFacility(slug)?.item ?? null))),
          );
        }),
      )
      .subscribe((item) => {
        this.item = item ?? undefined;
        this.categoryMeta = item ? CATEGORY_META[item.kategori] : undefined;
        this.activeIndex = 0;
        this.loading = false;
      });
  }

  get images(): string[] {
    if (!this.item) return [];
    return this.item.galeri?.length ? this.item.galeri : [this.item.image];
  }

  get activeImage(): string {
    return this.images[this.activeIndex] ?? '';
  }

  selectImage(index: number): void {
    this.activeIndex = index;
  }

  prev(): void {
    this.activeIndex = (this.activeIndex - 1 + this.images.length) % this.images.length;
  }

  next(): void {
    this.activeIndex = (this.activeIndex + 1) % this.images.length;
  }

  kembali(): void {
    this.router.navigate(['/sarana-prasarana']);
  }
}
