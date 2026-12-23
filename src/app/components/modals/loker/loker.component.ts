import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal-loker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './loker.component.html',
  styleUrl: './loker.component.css',
})
export class ModalLokerComponent {
  @Input() open = false;
  @Input() status: 'Pending' | 'Approved' | 'Rejected' | string = 'Pending';

  @Input() form: any = {
    posisi: '',
    perusahaan: '',
    lokasi: '',
    lokasiCustom: '',
    industri: '',
    industriCustom: '',
    pengalaman: '',
    gaji: '',
    tipe: '',
    fileName: '',
    pendaftaranDibuka: '',
    pendaftaranDitutup: '',
  };

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

  submitForm(): void {
    this.submit.emit();
  }
}
