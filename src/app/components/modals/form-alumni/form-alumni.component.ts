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
  selector: 'app-form-alumni',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-alumni.component.html',
  styleUrl: './form-alumni.component.css',
})
export class FormAlumniComponent {
  @Input() open = false;
  @Input() prodiList: string[] = [];
  @Input() loading = false;

  @Output() closed = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<{
    data: AlumniFormData;
    file: File | null;
  }>();

  selectedFile: File | null = null;
  selectedFileName = '';

  form: AlumniFormData = {
    nim: '',
    nama: '',
    jenisKelamin: '',
    prodi: '',
    tahunLulus: '',
    pekerjaan: '',
    perusahaan: '',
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
    if (!this.form.nim || !this.form.nama || !this.form.jenisKelamin || !this.form.prodi || !this.form.tahunLulus) {
      return;
    }
    this.submitted.emit({ data: { ...this.form }, file: this.selectedFile });
  }
}
