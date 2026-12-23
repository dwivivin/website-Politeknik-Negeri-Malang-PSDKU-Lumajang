import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { pengumuman } from '../../../models/pengumuman.model';
import { pengumumanService } from '../../../services/pengumuman.service';
import { StatusComponent } from '../../status';

@Component({
  selector: 'app-modals-pengumuman',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusComponent],
  templateUrl: './pengumuman.component.html',
  styleUrl: './pengumuman.component.css',
})
export class ModalsPengumumanComponent implements OnChanges {
  @Input() open = false;
  @Input() mode: 'create' | 'update' | 'tinjau' = 'create';
  @Input() initialData: any = null;
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  showModal = false;
  selectedFileName = '';
  env = environment;
  data: pengumuman[] = [];

  constructor(private pengumumanService: pengumumanService) {}

  form: pengumuman = {
    judul: '',
    kategori: '',
    deskripsi: '',
    tanggal: '',
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      this.form = {
        judul: this.initialData.payload.judul ?? '',
        kategori: this.initialData.payload.kategori ?? '',
        deskripsi: this.initialData.payload.deskripsi ?? '',
        tanggal: this.initialData.payload.tanggal ?? '',
        file: this.initialData.payload.file ?? '',
      };
      this.selectedFileName = this.form.file ?? '';
    }
  }

  // file selected
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.selectedFile = file;
    this.selectedFileName = file?.name || '';
  }

  selectedFile?: File;

  submit(): void {
    const storedUser = localStorage.getItem('user');
    const userObj = storedUser ? JSON.parse(storedUser) : null;
    const id_user = userObj?.id_user ?? null;

    const needFile = this.mode === 'create';
    if (
      !this.form.judul ||
      !this.form.kategori ||
      !this.form.deskripsi ||
      !this.form.tanggal ||
      (needFile && !this.selectedFile)
    ) {
      return alert('isi form lengkap');
    }

    const payload = (fileUrl?: string) => ({
      namaTabel: 'pengumuman',
      action: this.mode === 'create' ? 'Create' : 'Update',
      status: 'Pending',
      id_user,
      payload: {
        judul: this.form.judul,
        kategori: this.form.kategori,
        deskripsi: this.form.deskripsi,
        tanggal: this.form.tanggal,
        file: fileUrl ?? this.form.file ?? '',
      },
    });

    const submitRequest = (fileUrl?: string) => {
      const body = payload(fileUrl);

      if (this.mode === 'create') {
        this.pengumumanService.createApproval(body).subscribe(() => {
          this.resetForm();
          this.submitted.emit();
          this.close.emit();
        });
      } else {
        if (!this.initialData?.id_approval_request) return alert('approvalId kosong');
        this.pengumumanService.updateApproval(this.initialData.id_approval_request, body).subscribe({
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
    };

    // ...
    if (this.selectedFile) {
      const oldFile = this.form.file ?? '';

      this.pengumumanService.upload(this.selectedFile, this.form.judul, 'pengumuman').subscribe({
        next: (res) => {
          if (oldFile && oldFile !== res.url) {
            this.pengumumanService.deleteFile(oldFile).subscribe({
              next: () => submitRequest(res.url),
              error: () => submitRequest(res.url), // tetap lanjut
            });
          } else {
            submitRequest(res.url);
          }
        },
        error: (err) => console.error(err),
      });
    } else {
      // TAMBAH DI SINI
      const titleChanged = this.initialData?.judul !== this.form.judul;
      const oldFile = this.form.file ?? '';

      if (this.mode === 'update' && titleChanged && oldFile) {
        this.pengumumanService.renameFile(oldFile, this.form.judul).subscribe({
          next: (res) => submitRequest(res.url),
          error: (err) => alert(err?.error?.message ?? 'Gagal rename'),
        });
      } else {
        submitRequest(); // pakai file lama
      }
    }
  }

  resetForm(): void {
    this.form = {
      judul: '',
      kategori: '',
      deskripsi: '',
      tanggal: '',
      file: '',
    };
    this.selectedFileName = '';
    this.selectedFile = undefined;
  }

  // close modal
  closeModal(): void {
    this.close.emit();
  }
}
