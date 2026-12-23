import { Component, inject, OnInit } from '@angular/core';
import {
  Router,
  RouterOutlet,
  Event,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError,
} from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { LoadingService } from '../../../services/loading.service';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, LoaderComponent, CommonModule],
  templateUrl: './public-layout.component.html',
  styleUrl: './public-layout.component.css',
})
export class PublicLayoutComponent implements OnInit {
  // Inject Router dan LoadingService
  private router = inject(Router);
  public loadingService = inject(LoadingService);

  ngOnInit() {
    this.router.events.subscribe((event: Event) => {
      // 1. Saat Navigasi MULAI -> Nyalakan Loader
      if (event instanceof NavigationStart) {
        this.loadingService.show();
      }

      // 2. Saat Navigasi SELESAI / BATAL / ERROR -> Matikan Loader
      if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        // KITA PAKAI SETTIMEOUT AGAR LEBIH SMOOTH
        // (Memberi jeda 500ms agar loader tidak "kedip" terlalu cepat)
        setTimeout(() => {
          this.loadingService.hide();
        }, 500);
      }
    });
  }
}
