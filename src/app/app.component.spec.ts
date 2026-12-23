import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import Lenis from 'lenis';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit, OnDestroy {
  private lenis: Lenis | undefined;
  private rafId: number | undefined;

  constructor(private router: Router) {}

  ngOnInit() {
    // Pantau setiap perubahan route
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event: any) => {
      const url = event.urlAfterRedirects || event.url;

      // Jika URL mengandung '/admin', matikan smooth scroll
      if (url.includes('/admin')) {
        this.destroyLenis();
      } else {
        // Jika bukan admin, jalankan/restart smooth scroll
        this.initLenis();
      }
    });
  }

  private initLenis() {
    // Hindari duplikasi instance
    if (this.lenis) return;

    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1,
    });

    const raf = (time: number) => {
      this.lenis?.raf(time);
      this.rafId = requestAnimationFrame(raf);
    };

    this.rafId = requestAnimationFrame(raf);
  }

  private destroyLenis() {
    if (this.lenis) {
      this.lenis.destroy();
      this.lenis = undefined;
    }
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = undefined;
    }
  }

  ngOnDestroy() {
    this.destroyLenis();
  }
}
