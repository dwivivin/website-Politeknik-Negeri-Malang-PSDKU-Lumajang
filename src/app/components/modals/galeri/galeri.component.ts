import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal-galeri',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './galeri.component.html',
  styleUrl: './galeri.component.css',
})
export class ModalGaleriComponent {
  @Input() open = false;
  @Input() status: 'Pending' | 'Approved' | 'Rejected' | string = 'Pending';

  @Input() form: any = {
    kategori: '',
    judul: '',
    tanggal: '',
    deskripsi: '',
    fileName: '',
  };

  organisasiList = [
    'Himpunan Mahasiswa Teknologi Informasi',
    'Himpunan Mahasiswa Sipil',
    'Himpunan Mahasiswa Teknologi Rekayasa Otomotif',
    'Himpunan Mahasiswa Akuntansi',
  ];

  ukmList = ['Abisatya Bumandhala', 'Wiraraja Polinema'];

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

  submitForm(): void {
    this.submit.emit();
  }
}
