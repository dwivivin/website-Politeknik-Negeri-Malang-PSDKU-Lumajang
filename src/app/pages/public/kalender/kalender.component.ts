import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppComponent } from '../../../app.component';
import { kalender_akademik } from '../../../models/kalender_akademik.model';
import { kalender_akademikService } from '../../../services/kalender_akademik.service';
import { environment } from '../../../../environments/environment';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';

@Component({
  selector: 'app-kalender',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroSectionComponent],
  templateUrl: './kalender.component.html',
  styleUrls: ['./kalender.component.css'],
})
export class KalenderComponent implements OnInit {
  data: kalender_akademik[] = [];

  constructor(private kalenderAkademikService: kalender_akademikService) {}

  encodeURIComponent = encodeURIComponent;
  env = environment;
  selectedCalendar: kalender_akademik | null = null;
  showPreviewModal = false;

  ngOnInit(): void {
    this.kalenderAkademikService.getAllGuest().subscribe((data) => {
      this.data = data;
      this.selectedCalendar = this.data.find((a) => a.kondisi === true) || this.data[0] || null;
    });
  }

  selectCalendar(cal: kalender_akademik): void {
    this.selectedCalendar = cal;
    this.closePreviewModal();

    setTimeout(() => {
      const element = document.getElementById('calendar-preview');
      if (element && AppComponent.lenisInstance) {
        AppComponent.lenisInstance.scrollTo(element, {
          duration: 1.5,
          offset: -20,
          force: true,
        });
      }
    }, 50);
  }

  openPreviewModal(): void {
    if (this.selectedCalendar?.gambar) {
      this.showPreviewModal = true;
      document.body.style.overflow = 'hidden';
    }
  }

  getDownloadUrl() {
    return this.env.apiUrl + '/download?url=' + encodeURIComponent(this.selectedCalendar?.file || '');
  }

  handlePreviewClick(): void {
    if (this.selectedCalendar?.gambar) {
      this.openPreviewModal();
    }
  }

  closePreviewModal(): void {
    this.showPreviewModal = false;
    document.body.style.overflow = 'auto';
  }

  formatDate(dateStr: string): string {
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    };
    return new Date(dateStr).toLocaleDateString('id-ID', options);
  }

  handleImageError(event: any) {
    event.target.src = 'https://placehold.co/1920x1080/f3f4f6/9ca3af?text=Preview+Tidak+Tersedia';
  }
}
