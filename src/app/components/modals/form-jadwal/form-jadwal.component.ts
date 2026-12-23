import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-jadwal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-jadwal.component.html',
  styleUrl: './form-jadwal.component.css',
})
export class FormJadwalComponent {
  @Input() open = false;
  @Input() form: any = {
    kelas: '',
    kelasCustom: '',
    hari: '',
    waktuMulai: '',
    waktuSelesai: '',
    matkul: '',
    sks: '',
    dosen: '',
    ruang: '',
  };

  kelasList = ['Kelas 1A', 'Kelas 1B', 'Kelas 2A', 'Kelas 2B', 'Kelas 3A', 'Kelas 3B'];

  useCustomKelas = false;
  hariList = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

  submitForm(): void {
    this.submit.emit();
  }

  handleKelasChange(value: string): void {
    this.useCustomKelas = value === 'custom';
    if (!this.useCustomKelas) {
      this.form.kelasCustom = '';
    }
  }

  resetKelasSelect(): void {
    this.useCustomKelas = false;
    this.form.kelas = '';
    this.form.kelasCustom = '';
  }
}
