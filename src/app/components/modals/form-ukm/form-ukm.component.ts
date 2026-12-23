import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-ukm',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-ukm.component.html',
  styleUrls: ['./form-ukm.component.css'],
})
export class FormUkmComponent implements OnChanges {
  @Input() open = false;
  @Input() loading = false;
  @Input() initialData: UkmFormData | null = null;

  @Output() closed = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<{
    data: UkmFormData;
    logoFile: File | null;
    structureFile: File | null;
  }>();

  selectedLogoFile: File | null = null;
  selectedStructFile: File | null = null;
  selectedLogoName = '';
  selectedStructName = '';

  form: UkmFormData = this.getEmptyForm();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open']?.currentValue) {
      this.form = this.initialData ? { ...this.initialData } : this.getEmptyForm();
      this.selectedLogoFile = null;
      this.selectedStructFile = null;
      this.selectedLogoName = '';
      this.selectedStructName = '';
    }
  }

  onLogoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.selectedLogoFile = file;
    this.selectedLogoName = file?.name || '';
  }

  onStructureSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.selectedStructFile = file;
    this.selectedStructName = file?.name || '';
  }

  submit(): void {
    if (!this.form.nama || !this.form.ketua) {
      return;
    }
    this.submitted.emit({
      data: { ...this.form },
      logoFile: this.selectedLogoFile,
      structureFile: this.selectedStructFile,
    });
  }

  close(): void {
    this.closed.emit();
  }

  private getEmptyForm(): UkmFormData {
    return {
      nama: '',
      ketua: '',
      penanggungJawab: '',
      namaProdi: '',
      contactPerson: '',
      periode: '',
      status: 'Aktif',
      deskripsi: '',
    };
  }
}

export interface UkmFormData {
  nama: string;
  ketua: string;
  penanggungJawab: string;
  namaProdi: string;
  contactPerson: string;
  periode: string;
  status: UkmStatus;
  deskripsi: string;
}

type UkmStatus = 'Aktif' | 'Nonaktif';
