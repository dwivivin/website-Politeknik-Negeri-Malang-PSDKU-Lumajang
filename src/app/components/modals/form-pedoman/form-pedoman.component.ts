import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-pedoman',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-pedoman.component.html',
  styleUrl: './form-pedoman.component.css',
})
export class FormPedomanComponent {
  @Input() open = false;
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
    {
      label: 'Teknologi Rekayasa Otomotif',
      value: 'Teknologi Rekayasa Otomotif',
    },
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
