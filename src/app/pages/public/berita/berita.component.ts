import {
  Component,
  AfterViewInit,
  ViewChild,
  ElementRef,
  ChangeDetectorRef,
  Inject,
  PLATFORM_ID,
  HostListener,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { fadeSlideUp, staggerContainer } from '../../../shared/animations/custom-animations';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';
import { beritaService } from '../../../services/berita.service';
import { pengumumanService } from '../../../services/pengumuman.service';
import { environment } from '../../../../environments/environment';
import { forkJoin } from 'rxjs';

interface BeritaItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  views?: string;
  readTime?: number;
}

interface AgendaItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description?: string;
}

@Component({
  selector: 'app-berita',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, HeroSectionComponent],
  templateUrl: './berita.component.html',
  styleUrl: './berita.component.css',
  animations: [fadeSlideUp, staggerContainer],
})
export class BeritaPageComponent implements AfterViewInit {
  // Search & Filter
  searchQuery = '';
  selectedCategory = 'all';
  viewMode: 'grid' | 'list' = 'grid';
  isFiltering = false;

  // Loading & Pagination
  loading = false;
  hasMoreNews = true;
  currentPage = 1;
  pageSize = 6;

  // Bookmarks
  bookmarkedNews: string[] = [];

  // News Data
  allNewsRaw: any[] = [];
  featuredNews: any = null;
  latestNews: any[] = [];
  otherNews: any[] = [];
  filteredNews: any[] = [];
  breakingNews: any[] = [];

  private isBrowser: boolean;

  categories = [
    { value: 'all', label: 'Semua' },
    { value: 'Akademik', label: 'Akademik' },
    { value: 'Kemahasiswaan', label: 'Kemahasiswaan' },
    { value: 'Umum', label: 'Umum' },
    { value: 'Pengumuman', label: 'Pengumuman' },
    // { value: 'Event', label: 'Event' }, // TODO: Aktifkan jika enum Event sudah ditambahkan di backend
  ];

  agendaList: AgendaItem[] = [
    {
      id: 'agenda-1',
      title:
        'Seminar Nasional: KNOW YOURSELF - Strategi Adaptif di Era Digital Untuk Sukses Karir di Bidang Informatika',
      date: '15 Jan',
      time: '08:00 - 12:00',
      location: 'Aula Utama',
      description: 'Seminar dengan pembicara profesional dari industri teknologi.',
    },
    {
      id: 'agenda-2',
      title: 'Workshop Laravel Advanced: Building Scalable Applications',
      date: '20 Jan',
      time: '13:00 - 17:00',
      location: 'Lab Komputer 3',
      description: 'Hands-on workshop untuk mengembangkan aplikasi skala besar.',
    },
    {
      id: 'agenda-3',
      title: 'Career Fair 2026: Connecting Talent with Opportunity',
      date: '25 Jan',
      time: '09:00 - 15:00',
      location: 'Gedung Serba Guna',
      description: 'Pameran karir dengan 50+ perusahaan teknologi.',
    },
  ];

  infoUpdates: BeritaItem[] = [];

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
    private bs: beritaService,
    private ps: pengumumanService,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.loadBookmarks();
    this.loadAllNews();
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
  }

  loadAllNews(): void {
    this.loading = true;
    forkJoin({
      news: this.bs.getAllGuest(),
      announcements: this.ps.getAllGuest(),
    }).subscribe({
      next: (data: { news: any[]; announcements: any[] }) => {
        // Mark type and add default category if missing
        const combined = [
          ...data.news.map((n) => ({ ...n, _type: 'berita' })),
          ...data.announcements.map((a) => ({ ...a, _type: 'pengumuman', id_berita: 'ann-' + a.id_pengumuman })),
        ];

        // Sort by date newest
        this.allNewsRaw = combined.sort((a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime());

        this.processNewsLayout();

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Error loading news/announcements:', err);
        this.loading = false;
      },
    });
  }

  processNewsLayout(): void {
    const news = [...this.allNewsRaw];
    if (news.length === 0) return;

    // 1. Featured & Latest Grid (Interleaved by category)
    const categoryMap: { [key: string]: any[] } = {};
    news.forEach((item) => {
      const cat = item.kategori || 'Umum';
      if (!categoryMap[cat]) {
        categoryMap[cat] = [];
      }
      categoryMap[cat].push(item);
    });

    const categoryNames = Object.keys(categoryMap);
    const top5: any[] = [];
    let catIdx = 0;
    const catPointers: { [key: string]: number } = {};
    categoryNames.forEach((name) => (catPointers[name] = 0));

    while (top5.length < 5 && top5.length < news.length) {
      const catName = categoryNames[catIdx % categoryNames.length];
      const pointer = catPointers[catName];

      if (pointer < categoryMap[catName].length) {
        top5.push(categoryMap[catName][pointer]);
        catPointers[catName]++;
      }

      catIdx++;

      let hasMore = false;
      categoryNames.forEach((name) => {
        if (catPointers[name] < categoryMap[name].length) hasMore = true;
      });
      if (!hasMore && top5.length < 5) break;
    }

    if (top5.length > 0) {
      this.featuredNews = this.mapToBeritaItem(top5[0]);
      this.latestNews = top5.slice(1).map((item) => this.mapToBeritaItem(item));
    }

    // 2. Breaking News (Top 3 newest)
    this.breakingNews = news.slice(0, 3).map((item) => this.mapToBeritaItem(item));

    // 3. Other News (Everything else)
    const top5Ids = top5.map((item) => item.id_berita);
    this.otherNews = news.filter((item) => !top5Ids.includes(item.id_berita));

    // 4. Info Updates (Take 4 from other news for the bottom section)
    this.infoUpdates = this.otherNews.slice(0, 4).map((item) => this.mapToBeritaItem(item));

    this.updateDisplayedNews();
  }

  updateDisplayedNews(): void {
    this.isFiltering = this.selectedCategory !== 'all' || this.searchQuery.trim() !== '';
    let filtered = this.isFiltering ? [...this.allNewsRaw] : [...this.otherNews];

    if (this.selectedCategory !== 'all') {
      if (this.selectedCategory.toLowerCase() === 'pengumuman') {
        filtered = filtered.filter((news) => news._type === 'pengumuman');
      } else {
        filtered = filtered.filter(
          (news) => (news.kategori || '').toLowerCase() === this.selectedCategory.toLowerCase(),
        );
      }
    }

    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (news) =>
          (news.judul || '').toLowerCase().includes(query) || (news.deskripsi || '').toLowerCase().includes(query),
      );
    }

    const endIdx = this.currentPage * this.pageSize;
    this.filteredNews = filtered.slice(0, endIdx).map((item) => this.mapToBeritaItem(item));
    this.hasMoreNews = this.filteredNews.length < filtered.length;
  }

  mapToBeritaItem(item: any): any {
    const cleanExcerpt = this.stripHtml(item.deskripsi || '');

    // Pastikan path gambar benar, tangani jika sudah ada path lengkap atau foldernya
    let imageUrl = item.file || '';
    if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('/uploads')) {
      // Jika hanya nama file, tambahkan /uploads/berita/ (asumsi folder berita berdasarkan modal)
      // Jika ternyata langsung di uploads, kita bisa coba deteksi atau gunakan default
      imageUrl = `${environment.apiBase}/uploads/${imageUrl}`;
    } else if (imageUrl && imageUrl.startsWith('/uploads')) {
      imageUrl = `${environment.apiBase}${imageUrl}`;
    } else if (!imageUrl) {
      imageUrl = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600';
    }

    const isAnnouncement = item._type === 'pengumuman';

    return {
      id: isAnnouncement ? `announcement-${item.id_pengumuman}` : item.slug,
      title: item.judul,
      excerpt: cleanExcerpt,
      category: item.kategori || 'Umum',
      typeLabel: isAnnouncement ? 'Pengumuman' : 'Berita',
      date: this.formatDate(item.tanggal),
      image: imageUrl,
      views: item.view?.toString() || '0',
      readTime: Math.ceil(cleanExcerpt.split(' ').length / 200) || 1,
      _type: item._type,
    };
  }

  stripHtml(html: string): string {
    if (!html) return '';
    return html.replace(/<[^>]*>?/gm, '').substring(0, 160) + (html.length > 160 ? '...' : '');
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // Filter Methods
  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.currentPage = 1;
    this.updateDisplayedNews();
  }

  onSearch(): void {
    this.currentPage = 1;
    this.updateDisplayedNews();
  }

  // Bookmark Methods
  toggleBookmark(newsId: string, event: Event): void {
    event.stopPropagation();
    const index = this.bookmarkedNews.indexOf(newsId);
    if (index > -1) {
      this.bookmarkedNews = this.bookmarkedNews.filter((id) => id !== newsId);
    } else {
      this.bookmarkedNews = [...this.bookmarkedNews, newsId];
    }
    if (this.isBrowser) {
      localStorage.setItem('bookmarkedNews', JSON.stringify(this.bookmarkedNews));
    }
  }

  isBookmarked(newsId: string): boolean {
    return this.bookmarkedNews.includes(newsId);
  }

  private loadBookmarks(): void {
    if (this.isBrowser) {
      const saved = localStorage.getItem('bookmarkedNews');
      if (saved) {
        this.bookmarkedNews = JSON.parse(saved);
      }
    }
  }

  // Pagination
  loadMore(): void {
    this.loading = true;
    setTimeout(() => {
      this.currentPage++;
      this.updateDisplayedNews();
      this.loading = false;
    }, 500);
  }

  // Agenda Detail
  openAgendaDetail(agenda: AgendaItem): void {
    console.log('Open agenda:', agenda);
  }

  // Newsletter
  subscribeNewsletter(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const email = (form.querySelector('input[type="email"]') as HTMLInputElement).value;
    alert(`Terima kasih! ${email} telah berlangganan newsletter kami.`);
    form.reset();
  }
}
