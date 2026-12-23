import { CommonModule } from '@angular/common';
import { Component, HostListener, ElementRef } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  isSocialExpanded: boolean = false;

  // Inject ElementRef untuk mendeteksi area komponen ini
  constructor(private eRef: ElementRef) {}

  toggleSocial(): void {
    this.isSocialExpanded = !this.isSocialExpanded;
  }

  // Tambahkan fungsi listener ini
  @HostListener('document:click', ['$event'])
  clickout(event: MouseEvent) {
    // Ambil elemen social-card secara spesifik
    const socialCard = this.eRef.nativeElement.querySelector('.social-card');

    // Jika yang diklik BUKAN social-card dan BUKAN anak-anak dari social-card
    if (socialCard && !socialCard.contains(event.target as Node)) {
      this.isSocialExpanded = false;
    }
  }

  closeSocial(): void {
    this.isSocialExpanded = false;
  }
}
