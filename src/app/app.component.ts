//app.cmponent.ts
import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import Lenis from 'lenis'; // Pastikan sudah install 'lenis' (bukan @studio-freight)

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit, OnDestroy {
  // RUBAH BAGIAN INI: Gunakan 'public static' agar bisa diakses dari mana saja
  public static lenisInstance: Lenis | undefined;
  private rafId: number | undefined;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone,
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initLenis();
    }
  }

  private initLenis() {
    this.ngZone.runOutsideAngular(() => {
      AppComponent.lenisInstance = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1.1,
        lerp: 0.1,
      });

      const raf = (time: number) => {
        AppComponent.lenisInstance?.raf(time);
        this.rafId = requestAnimationFrame(raf);
      };

      this.rafId = requestAnimationFrame(raf);
    });
  }

  ngOnDestroy() {
    if (AppComponent.lenisInstance) {
      AppComponent.lenisInstance.destroy();
      AppComponent.lenisInstance = undefined; // Bersihkan static
    }
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
  }
}
