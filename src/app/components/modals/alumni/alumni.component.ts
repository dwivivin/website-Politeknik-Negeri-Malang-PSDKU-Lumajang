import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface AlumniFormData {
  nim: string;
  nama: string;
  jenisKelamin: string;
  prodi: string;
  tahunLulus: string;
  pekerjaan: string;
  perusahaan: string;
}

@Component({
  selector: 'app-modal-alumni',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alumni.component.html',
  styleUrl: './alumni.component.css',
})
export class ModalAlumniComponent {
  @Input() open = false;
  @Input() status: 'Pending' | 'Approved' | 'Rejected' | string = 'Pending';
  @Input() prodiList: string[] = [];

  @Input() form: AlumniFormData = {
    nim: '',
    nama: '',
    jenisKelamin: '',
    prodi: '',
    tahunLulus: '',
    pekerjaan: '',
    perusahaan: '',
  };

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<void>();

  selectedFileName = '';

  closeModal(): void {
    this.close.emit();
  }

  submitForm(): void {
    this.submit.emit();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.selectedFileName = file?.name || '';
  }
}
