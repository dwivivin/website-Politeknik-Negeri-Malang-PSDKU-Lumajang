import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal-jadwal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './jadwal.component.html',
  styleUrl: './jadwal.component.css',
})
export class ModalJadwalComponent {
  @Input() open = false;
  @Input() status: 'Pending' | 'Approved' | 'Rejected' | string = 'Pending';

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
  hariList = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
  useCustomKelas = false;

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
