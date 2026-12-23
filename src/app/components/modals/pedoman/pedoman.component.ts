import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal-pedoman',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pedoman.component.html',
  styleUrl: './pedoman.component.css',
})
export class ModalPedomanComponent {
  @Input() open = false;
  @Input() status: 'Pending' | 'Approved' | 'Rejected' | string = 'Pending';

  @Input() form: any = {
    prodi: '',
    jenjang: '',
    tahun: '',
    fileName: '',
    kondisiActive: true,
  };

  prodiList = [
    { label: 'Teknologi Informasi', value: 'Teknologi Informasi' },
    { label: 'Teknik Sipil', value: 'Teknik Sipil' },
    { label: 'Akuntansi', value: 'Akuntansi' },
    { label: 'Teknologi Rekayasa Otomotif', value: 'Teknologi Rekayasa Otomotif' },
  ];

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

  submitForm(): void {
    this.submit.emit();
  }
}
