import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface KerjasamaFormData {
  kode: string;
  mitra: string;
  jenis: string;
  kontak: string;
  telepon: string;
  email: string;
  periodeMulai: string;
  periodeSelesai: string;
  status: KerjasamaStatus;
  logoName: string;
  dokumenName: string;
}

type KerjasamaStatus = 'Aktif' | 'Nonaktif';

@Component({
  selector: 'app-modal-kerjasama',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './kerjasama.component.html',
  styleUrl: './kerjasama.component.css',
})
export class ModalKerjasamaComponent {
  @Input() open = false;
  @Input() status: 'Pending' | 'Approved' | 'Rejected' | string = 'Pending';

  @Input() form: KerjasamaFormData = {
    kode: '',
    mitra: '',
    jenis: '',
    kontak: '',
    telepon: '',
    email: '',
    periodeMulai: '',
    periodeSelesai: '',
    status: 'Aktif',
    logoName: '',
    dokumenName: '',
  };

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<void>();

  jenisList = ['Magang & Rekrutmen', 'Riset & Pengabdian', 'Beasiswa', 'Kurikulum Industri'];

  selectedLogoName = '';
  selectedDokumenName = '';

  closeModal(): void {
    this.close.emit();
  }

  submitForm(): void {
    this.submit.emit();
  }

  onLogoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.selectedLogoName = file?.name || '';
  }

  onDokumenSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.selectedDokumenName = file?.name || '';
  }
}
