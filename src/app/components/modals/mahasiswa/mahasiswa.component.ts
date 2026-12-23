import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface MahasiswaFormData {
  nim: string;
  nama: string;
  jenisKelamin: string;
  prodi: string;
  semester: string;
}

@Component({
  selector: 'app-modal-mahasiswa',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mahasiswa.component.html',
  styleUrl: './mahasiswa.component.css',
})
export class ModalMahasiswaComponent {
  @Input() open = false;
  @Input() status: 'Pending' | 'Approved' | 'Rejected' | string = 'Pending';
  @Input() prodiList: string[] = [];

  @Input() form: MahasiswaFormData = {
    nim: '',
    nama: '',
    jenisKelamin: '',
    prodi: '',
    semester: '',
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
