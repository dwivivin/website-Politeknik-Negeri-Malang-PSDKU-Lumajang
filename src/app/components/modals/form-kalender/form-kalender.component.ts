import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-kalender',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-kalender.component.html',
  styleUrl: './form-kalender.component.css',
})
export class FormKalenderComponent {
  @Input() open = false;
  @Input() form: any = {
    kode: '',
    tahun: '',
    fileName: '',
    kondisiActive: true,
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
