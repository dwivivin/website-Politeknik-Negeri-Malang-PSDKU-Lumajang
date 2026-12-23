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
  selector: 'app-form-mahasiswa',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-mahasiswa.component.html',
  styleUrl: './form-mahasiswa.component.css',
})
export class FormMahasiswaComponent {
  @Input() open = false;
  @Input() prodiList: string[] = [];
  @Input() loading = false;

  @Output() closed = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<{ data: MahasiswaFormData; file: File | null }>();

  selectedFile: File | null = null;
  selectedFileName = '';

  form: MahasiswaFormData = {
    nim: '',
    nama: '',
    jenisKelamin: '',
    prodi: '',
    semester: '',
  };

  close(): void {
    this.closed.emit();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.selectedFile = file;
    this.selectedFileName = file?.name || '';
  }

  submit(): void {
    if (!this.form.nim || !this.form.nama || !this.form.jenisKelamin || !this.form.prodi || !this.form.semester) {
      return;
    }
    this.submitted.emit({ data: { ...this.form }, file: this.selectedFile });
  }
}
