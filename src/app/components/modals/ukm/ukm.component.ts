import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface UkmFormData {
  nama: string;
  ketua: string;
  penanggungJawab: string;
  namaProdi: string;
  contactPerson: string;
  periode: string;
  status: UkmStatus;
  deskripsi: string;
}

type UkmStatus = 'Aktif' | 'Nonaktif';

@Component({
  selector: 'app-modal-ukm',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ukm.component.html',
  styleUrl: './ukm.component.css',
})
export class ModalUkmComponent {
  @Input() open = false;
  @Input() status: 'Pending' | 'Approved' | 'Rejected' | string = 'Pending';

  @Input() form: UkmFormData = {
    nama: '',
    ketua: '',
    penanggungJawab: '',
    namaProdi: '',
    contactPerson: '',
    periode: '',
    status: 'Aktif',
    deskripsi: '',
  };

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<void>();

  selectedLogoName = '';
  selectedStructName = '';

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

  onStructureSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.selectedStructName = file?.name || '';
  }
}
