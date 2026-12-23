import { Component, ElementRef, OnDestroy, AfterViewInit, ViewChild, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';
import Lenis from 'lenis';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { AppComponent } from '../../../app.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, TopbarComponent],
  template: `
    <!--
      BEST PRACTICE ADMIN LAYOUT (TailAdmin Style):
      - Collapsible sidebar on the left
      - Main content area fills remaining space
      - Topbar is STICKY at the top of the content area
      - Content scrolls independently with Lenis smooth scroll
    -->
    <div class="flex h-screen overflow-hidden bg-[#F1F5F9] font-['Inter']">
      <!-- SIDEBAR: Fixed, Full Height, Collapsible -->
      <aside
        class="hidden lg:flex fixed inset-y-0 left-0 z-50 transition-all duration-300"
        [class.w-72]="!sidebarCollapsed"
        [class.w-20]="sidebarCollapsed"
      >
        <app-sidebar [isCollapsed]="sidebarCollapsed" (collapsedChange)="onSidebarToggle($event)" class="w-full">
        </app-sidebar>
      </aside>

      <!-- MAIN WRAPPER: Takes remaining space, offset by sidebar width -->
      <div
        class="flex flex-1 flex-col min-w-0 transition-all duration-300"
        [class.lg:ml-72]="!sidebarCollapsed"
        [class.lg:ml-20]="sidebarCollapsed"
      >
        <!-- TOPBAR: Sticky at the top of the scrollable area -->
        <app-topbar class="sticky top-0 z-40 flex-shrink-0" (toggleSidebar)="onMobileMenuToggle()"> </app-topbar>

        <!-- SCROLLABLE CONTENT AREA (Lenis: wrapper=main overflow-hidden, content=inner div) -->
        <main #mainContent class="flex flex-col flex-1 overflow-hidden">
          <!-- Lenis content: inner div that holds all scrollable content -->
          <div #lenisContent class="min-h-full flex flex-col">
            <div class="p-6 md:p-8 lg:p-10 flex-1">
              <router-outlet></router-outlet>
            </div>

            <!-- FOOTER -->
            <footer class="px-10 py-4 text-center text-xs text-slate-400 border-t border-slate-200 bg-white">
              &copy; {{ currentYear }} Polinema PSDKU Lumajang. All Rights Reserved.
            </footer>
          </div>
        </main>
      </div>

      <!-- MOBILE SIDEBAR OVERLAY -->
      <div *ngIf="mobileMenuOpen" class="lg:hidden fixed inset-0 z-50 flex">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" (click)="mobileMenuOpen = false"></div>
        <!-- Sidebar -->
        <div class="relative w-72 animate-slide-in">
          <app-sidebar [isCollapsed]="false"></app-sidebar>
          <!-- Close button -->
          <button
            (click)="mobileMenuOpen = false"
            class="absolute top-6 right-4 w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      /* Lenis scoped scroll: main is overflow-hidden, inner div scrolls via transform */
      main {
        position: relative;
      }

      @keyframes slideIn {
        from {
          transform: translateX(-100%);
        }
        to {
          transform: translateX(0);
        }
      }
      .animate-slide-in {
        animation: slideIn 0.3s ease-out forwards;
      }
    `,
  ],
})
export class AdminLayoutComponent implements AfterViewInit, OnDestroy {
  @ViewChild('mainContent') mainContentRef!: ElementRef<HTMLElement>;
  @ViewChild('lenisContent') lenisContentRef!: ElementRef<HTMLElement>;

  currentYear = new Date().getFullYear();
  sidebarCollapsed = false;
  mobileMenuOpen = false;

  private adminLenis: Lenis | undefined;
  private rafId: number | undefined;
  private routerSub: Subscription | undefined;
  private resizeObserver: ResizeObserver | undefined;
  private mutationObserver: MutationObserver | undefined;

  constructor(
    private router: Router,
    private ngZone: NgZone,
  ) {
    // Load saved sidebar state
    const saved = localStorage.getItem('sidebar-collapsed');
    if (saved) {
      this.sidebarCollapsed = saved === 'true';
    }
  }

  ngAfterViewInit(): void {
    this.initAdminLenis();
    this.listenRouterForResize();
    this.observeContentResize();
  }

  private initAdminLenis(): void {
    const wrapper = this.mainContentRef.nativeElement; // <main> = clipping viewport
    const content = this.lenisContentRef.nativeElement; // inner div = scrollable content

    // Pause global Lenis so it doesn't conflict with admin Lenis
    AppComponent.lenisInstance?.stop();

    // Correct Lenis scoped pattern: wrapper clips, content overflows inside it
    this.adminLenis = new Lenis({
      wrapper: wrapper,
      content: content,
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1,
      lerp: 0.12,
      overscroll: false,
    });

    // Run RAF outside Angular zone to avoid unnecessary change detection
    this.ngZone.runOutsideAngular(() => {
      const raf = (time: number) => {
        this.adminLenis?.raf(time);
        this.rafId = requestAnimationFrame(raf);
      };
      this.rafId = requestAnimationFrame(raf);
    });
  }

  /**
   * Listen to router navigation end events.
   * After each route change: scroll back to top, then after content renders, resize Lenis.
   */
  private listenRouterForResize(): void {
    this.routerSub = this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      // Scroll back to top on route change
      this.adminLenis?.scrollTo(0, { immediate: true });

      // Wait for Angular to render new route content, then resize Lenis
      setTimeout(() => {
        this.adminLenis?.resize();
      }, 400);
    });
  }

  /**
   * Observe any size change on the content div (e.g., API data loads, accordions expand).
   * Whenever content height changes, tell Lenis to recalculate scroll limits.
   */
  private observeContentResize(): void {
    const content = this.lenisContentRef.nativeElement;

    // ResizeObserver: deteksi perubahan tinggi/lebar container
    this.resizeObserver = new ResizeObserver(() => {
      this.ngZone.runOutsideAngular(() => {
        this.adminLenis?.resize();
      });
    });
    this.resizeObserver.observe(content);

    // MutationObserver: deteksi penambahan/penghapusan elemen child
    // Ini diperlukan karena saat SSR hydration, data dari API masuk
    // sebagai child nodes baru (@for/ngFor), bukan perubahan ukuran container.
    // ResizeObserver kadang tidak menangkap ini secara instan.
    this.mutationObserver = new MutationObserver(() => {
      this.ngZone.runOutsideAngular(() => {
        this.adminLenis?.resize();
      });
    });
    this.mutationObserver.observe(content, {
      childList: true, // tangkap penambahan/penghapusan child nodes
      subtree: true, // termasuk seluruh keturunan (tabel, baris, dll)
    });
  }

  ngOnDestroy(): void {
    if (this.adminLenis) {
      this.adminLenis.destroy();
      this.adminLenis = undefined;
    }

    // Resume global Lenis
    AppComponent.lenisInstance?.start();
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
    this.routerSub?.unsubscribe();
    this.resizeObserver?.disconnect();
    this.mutationObserver?.disconnect();
  }

  onSidebarToggle(collapsed: boolean) {
    this.sidebarCollapsed = collapsed;
  }

  onMobileMenuToggle() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
}
