import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-loker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-loker.component.html',
  styleUrl: './form-loker.component.css',
})
export class FormLokerComponent {
  @Input() open = false;
  @Input() form: any = {
    posisi: '',
    perusahaan: '',
    lokasi: '',
    lokasiCustom: '',
    industriCustom: '',
    industri: '',
    pengalaman: '',
    gaji: '',
    tipe: '',
    fileName: '',
    pendaftaranDibuka: '',
    pendaftaranDitutup: '',
  };

  lokasiList = ['Lumajang', 'Bandung', 'Surabaya', 'Malang', 'Bandung', 'Bali'];

  industriList = ['Technology', 'Finance', 'Healthcare', 'Education', 'Marketing'];

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<void>();

  closeModal(): void {
    this.form.lokasi = '';
    this.form.lokasiCustom = '';
    this.close.emit();
  }

  submitForm(): void {
    this.submit.emit();
  }
}
