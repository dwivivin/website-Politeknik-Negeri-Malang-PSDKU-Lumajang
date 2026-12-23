import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface KerjasamaFormData {
  mitra: string;
  alamat: string;
  telepon: string;
  email: string;
  logoName: string;
}

@Component({
  selector: 'app-form-kerjasama',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-kerjasama.component.html',
  styleUrls: ['./form-kerjasama.component.css'],
})
export class FormKerjasamaComponent {
  @Input() open = false;
  @Input() form: KerjasamaFormData = {
    mitra: '',
    alamat: '',
    telepon: '',
    email: '',
    logoName: '',
  };

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<void>();

  selectedLogoName = '';

  closeModal(): void {
    this.close.emit();
  }

  submitForm(): void {
    this.submit.emit();
  }

  onLogoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.selectedLogoName = file?.name || '';
    this.form.logoName = this.selectedLogoName;
  }
}
