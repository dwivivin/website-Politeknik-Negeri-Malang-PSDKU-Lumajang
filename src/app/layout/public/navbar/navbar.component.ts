import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { infoTerkini } from '../../../models/infoTerkini.model';
import { infoTerkiniService } from '../../../services/infoTerkini.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit {
  // 1. Variabel untuk melacak bagian mana yang terbuka di menu mobile (Accordion)
  openSection: string = '';

  // 2. Backing field untuk Getter/Setter isMenuOpen
  private _isMenuOpen = false;

  // Running text (Info Terkini) -- diambil dari backend /api/info-terkini
  // tickerItems = satu putaran teks, diulang sampai cukup panjang supaya tidak ada celah kosong
  tickerItems: infoTerkini[] = [];
  tickerDuration = 28;

  // Dipakai kalau backend tidak bisa dihubungi
  private readonly fallbackInfo: infoTerkini[] = [
    {
      teks: 'Informasi akademik dan pengumuman terbaru Politeknik Negeri Malang PSDKU Lumajang.',
      link: '/berita',
    },
  ];

  constructor(
    public router: Router,
    private infoApi: infoTerkiniService,
  ) {}

  ngOnInit(): void {
    this.infoApi.getAllGuest().subscribe({
      next: (list) => this.buildTicker(list),
      error: () => this.buildTicker(this.fallbackInfo),
    });
  }

  private buildTicker(list: infoTerkini[]): void {
    const base = list.filter((i) => i.teks && i.teks.trim());
    if (!base.length) {
      this.tickerItems = []; // tidak ada info aktif -> bar disembunyikan
      return;
    }
    const items: infoTerkini[] = [];
    let chars = 0;
    while (chars < 320) {
      for (const i of base) {
        items.push(i);
        chars += i.teks!.length;
      }
    }
    this.tickerItems = items;
    this.tickerDuration = Math.max(20, Math.round(chars / 13));
  }

  isExternal(link?: string): boolean {
    return !!link && /^https?:\/\//i.test(link);
  }

  // 3. Getter & Setter untuk isMenuOpen
  // Ini PENTING untuk mengatasi masalah scroll "bocor" di iOS
  get isMenuOpen(): boolean {
    return this._isMenuOpen;
  }

  set isMenuOpen(value: boolean) {
    this._isMenuOpen = value;
    if (value) {
      // Kunci scroll body saat menu terbuka
      document.body.classList.add('overflow-hidden');
    } else {
      // Lepas kunci scroll saat menu tertutup
      document.body.classList.remove('overflow-hidden');

      // Reset accordion saat menu ditutup (opsional, agar rapi saat dibuka lagi)
      this.openSection = '';
    }
  }

  // 4. Logika Toggle Accordion Mobile
  toggleSection(section: string) {
    if (this.openSection === section) {
      this.openSection = ''; // Tutup jika diklik lagi
    } else {
      this.openSection = section; // Buka section baru
    }
  }

  // 5. Logika Scroll ke Footer (Kontak)
  scrollToFooter(event?: Event) {
    if (event) event.preventDefault();

    // Tutup menu mobile dulu
    this.isMenuOpen = false;

    const targetId = 'hubungi';

    // Fungsi helper untuk melakukan scroll
    const scrollAction = () => {
      const el = document.getElementById(targetId);
      if (el) {
        // Offset sedikit (misal -100px) agar tidak tertutup navbar sticky
        const headerOffset = 100;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    };

    // Cek apakah kita sedang di halaman Beranda ('/')
    if (this.router.url === '/' || this.router.url.startsWith('/#')) {
      // Jika sudah di Home, langsung scroll
      scrollAction();
    } else {
      // Jika di halaman lain, pindah ke Home dulu, tunggu sebentar, baru scroll
      this.router.navigate(['/']).then(() => {
        // Timeout diperlukan agar DOM Home selesai di-render sebelum mencari ID
        setTimeout(() => {
          scrollAction();
        }, 300); // 300ms biasanya cukup aman
      });
    }
  }

  closeDropdown() {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }
}