import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface OrmawaFormData {
  nama: string;
  ketua: string;
  penanggungJawab: string;
  namaProdi: string;
  contactPerson: string;
  periode: string;
  status: OrmawaStatus;
  deskripsi: string;
}

type OrmawaStatus = 'Aktif' | 'Nonaktif';

@Component({
  selector: 'app-modal-ormawa',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ormawa.component.html',
  styleUrl: './ormawa.component.css',
})
export class ModalOrmawaComponent {
  @Input() open = false;
  @Input() status: 'Pending' | 'Approved' | 'Rejected' | string = 'Pending';

  @Input() form: OrmawaFormData = {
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
