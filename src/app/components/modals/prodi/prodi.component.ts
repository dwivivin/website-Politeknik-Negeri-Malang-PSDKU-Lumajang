import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { prodi } from '../../../models/prodi.model';
import { prodiService } from '../../../services/prodi.service';

@Component({
  selector: 'app-modals-prodi',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prodi.component.html',
  styleUrl: './prodi.component.css',
})
export class ModalsProdiComponent implements OnChanges {
  @Input() open = false;
  @Input() mode: 'create' | 'update' | 'tinjau' = 'create';
  @Input() initialData: any = null;
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  showModal = false;
  selectedFileName = '';
  env = environment;
  data: prodi[] = [];
  selectedFile?: File;

  constructor(private prodiService: prodiService) {}

  form: prodi = {
    kode: '',
    nama: '',
    jenjang: '',
    isActive: true,
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      this.form = {
        kode: this.initialData.payload.kode ?? '',
        nama: this.initialData.payload.nama ?? '',
        jenjang: this.initialData.payload.jenjang ?? '',
        isActive: this.initialData.payload.isActive ?? true,
      };
    }
  }

  // file selected
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.selectedFile = file;
    this.selectedFileName = file?.name || '';
  }

  submit(): void {
    const storedUser = localStorage.getItem('user');
    const userObj = storedUser ? JSON.parse(storedUser) : null;
    const id_user = userObj?.id_user ?? null;

    if (!this.form.kode || !this.form.nama || !this.form.jenjang) {
      return alert('isi form lengkap');
    }

    const payload = () => ({
      namaTabel: 'prodi',
      action: this.mode === 'create' ? 'Create' : 'Update',
      status: 'Pending',
      id_user,
      payload: {
        id: this.mode === 'update' ? this.initialData.payload.id : undefined,
        kode: this.form.kode,
        nama: this.form.nama,
        jenjang: this.form.jenjang,
        isActive: this.form.isActive,
      },
    });

    const body = payload();

    if (this.mode === 'create') {
      this.prodiService.createApproval(body).subscribe(() => {
        this.resetForm();
        this.submitted.emit();
        this.close.emit();
      });
    } else {
      if (!this.initialData?.id_approval_request) return alert('approvalId kosong');
      this.prodiService.updateApproval(this.initialData.id_approval_request, body).subscribe({
        next: (res: any) => {
          this.resetForm();
          this.submitted.emit();
          this.close.emit();
          this.notify.emit(res?.message ?? 'Berhasil');
        },
        error: (err) => {
          alert(err?.error?.message ?? 'Gagal');
        },
      });
    }
  }

  resetForm(): void {
    this.form = {
      kode: '',
      nama: '',
      jenjang: '',
      isActive: true,
    };
    this.selectedFileName = '';
    this.selectedFile = undefined;
  }
  // close modal
  closeModal(): void {
    this.close.emit();
  }
}
