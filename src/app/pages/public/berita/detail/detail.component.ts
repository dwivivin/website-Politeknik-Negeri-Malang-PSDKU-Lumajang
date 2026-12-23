import { Component, OnInit, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { beritaService } from '../../../../services/berita.service';
import { pengumumanService } from '../../../../services/pengumuman.service';
import { berita } from '../../../../models/berita.model';
import { ViewEncapsulation } from '@angular/core';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.css'],
  encapsulation: ViewEncapsulation.None,
})
export class BeritaDetailComponent implements OnInit {
  newsId: string = '';
  news: berita | null = null;
  loading = true;
  shareMenuOpen = false;
  env = environment;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private beritaService: beritaService,
    private pengumumanService: pengumumanService,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.newsId = params['slug'];
      this.loadNewsDetail();
    });
  }

  loadNewsDetail(): void {
    this.loading = true;

    if (this.newsId.startsWith('announcement-')) {
      const id = parseInt(this.newsId.replace('announcement-', ''), 10);
      this.pengumumanService.getByIdGuest(id).subscribe({
        next: (res: any) => {
          if (res) {
            this.news = {
              ...res,
              id_berita: res.id_pengumuman,
              view: res.view ?? 0,
            };
            // Fire-and-forget: increment view count — only in browser (not SSR)
            if (isPlatformBrowser(this.platformId)) {
              this.pengumumanService.incrementView(res.id_pengumuman).subscribe({
                next: (resView) => {
                  if (this.news && resView?.view != null) this.news.view = resView.view;
                },
              });
            }
          }
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: () => {
          this.loading = false;
          this.cdr.detectChanges();
        },
      });
    } else {
      this.beritaService.getBySlugGuest(this.newsId).subscribe({
        next: (res) => {
          this.news = res;
          // Fire-and-forget: increment view count — only in browser (not SSR)
          if (isPlatformBrowser(this.platformId)) {
            this.beritaService.incrementView(res.id_berita!).subscribe({
              next: (resView) => {
                if (this.news && resView?.view != null) this.news.view = resView.view;
              },
            });
          }
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: () => {
          this.loading = false;
          this.cdr.detectChanges();
        },
      });
    }
  }

  share(platform: string): void {
    if (!this.news) return;
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(this.news.judul || '');

    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${text}%20${url}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
    }

    if (isPlatformBrowser(this.platformId) && shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
    this.shareMenuOpen = false;
  }

  copyLink(): void {
    if (isPlatformBrowser(this.platformId)) {
      navigator.clipboard.writeText(window.location.href);
      alert('Link berhasil disalin!');
    }
    this.shareMenuOpen = false;
  }

  getImageUrl(): string {
    if (!this.news || !this.news.file) {
      return 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600';
    }

    let path = this.news.file;
    if (path.startsWith('http')) return path;

    if (path.startsWith('/uploads')) {
      return `${environment.apiBase}${path}`;
    }

    // Default fallback: assumed to be in /uploads/ folder
    return `${environment.apiBase}/uploads/${path}`;
  }

  goBack(): void {
    this.router.navigate(['/berita']);
  }
}
