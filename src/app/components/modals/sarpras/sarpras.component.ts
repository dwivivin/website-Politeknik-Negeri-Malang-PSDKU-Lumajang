import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { sarpras } from '../../../models/sarpras.model';
import { sarprasService } from '../../../services/sarpras.service';
import { StatusComponent } from '../../status';

@Component({
  selector: 'app-modals-sarpras',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusComponent],
  templateUrl: './sarpras.component.html',
  styleUrl: './sarpras.component.css',
})
export class ModalsSarprasComponent implements OnChanges {
  @Input() open = false;
  @Input() mode: 'create' | 'update' | 'tinjau' = 'create';
  @Input() initialData: any = null;
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  selectedFile?: File;
  selectedFileName = '';
  private uploadsBaseUrl = environment.apiUrl.replace(/\/api$/, '');

  form: sarpras = this.emptyForm();

  constructor(private service: sarprasService) {}

  private emptyForm(): sarpras {
    return {
      judul: '',
      kategori: '',
      deskripsi: '',
      lokasi: '',
      statusFasilitas: 'Aktif',
      fasilitas: '',
      file: '',
    };
  }

  // form hanya boleh diubah saat tambah atau edit data yang statusnya masih bisa diubah
  get readOnly(): boolean {
    if (this.mode === 'tinjau') return true;
    if (this.mode === 'create') return false;
    return !['Pending', 'Rejected', 'Approved', 'Pending_Update'].includes(this.initialData?.status);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      const p = this.initialData.payload ?? {};
      this.form = {
        judul: p.judul ?? '',
        kategori: p.kategori ?? '',
        deskripsi: p.deskripsi ?? '',
        lokasi: p.lokasi ?? '',
        statusFasilitas: p.statusFasilitas ?? 'Aktif',
        fasilitas: p.fasilitas ?? '',
        file: p.file ?? '',
      };
      this.selectedFileName = this.form.file ?? '';
      this.selectedFile = undefined;
    }
  }

  getFileUrl(url?: string): string {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return url.startsWith('/') ? `${this.uploadsBaseUrl}${url}` : `${this.uploadsBaseUrl}/${url}`;
  }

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

    const needFile = this.mode === 'create';
    if (!this.form.judul || !this.form.kategori || !this.form.deskripsi || (needFile && !this.selectedFile)) {
      return alert('isi form lengkap');
    }

    const buildBody = (fileUrl?: string) => ({
      namaTabel: 'sarpras',
      action: this.mode === 'create' ? 'Create' : 'Update',
      status: this.initialData?.status === 'Approved' ? 'Pending_Update' : 'Pending',
      id_user,
      payload: {
        judul: this.form.judul,
        kategori: this.form.kategori,
        deskripsi: this.form.deskripsi,
        lokasi: this.form.lokasi ?? '',
        statusFasilitas: this.form.statusFasilitas || 'Aktif',
        fasilitas: this.form.fasilitas ?? '',
        slug: '', // dibuat otomatis oleh backend dari judul
        file: fileUrl ?? this.form.file ?? '',
      },
    });

    const submitRequest = (fileUrl?: string) => {
      const body = buildBody(fileUrl);

      if (this.mode === 'create') {
        this.service.createApproval(body).subscribe({
          next: () => {
            this.resetForm();
            this.submitted.emit();
            this.close.emit();
          },
          error: (err) => alert(err?.error?.message ?? 'Gagal'),
        });
      } else {
        if (!this.initialData?.id_approval_request) return alert('approvalId kosong');
        this.service.updateApproval(this.initialData.id_approval_request, body).subscribe({
          next: (res: any) => {
            this.resetForm();
            this.submitted.emit();
            this.close.emit();
            this.notify.emit(res?.message ?? 'Berhasil');
          },
          error: (err) => alert(err?.error?.message ?? 'Gagal'),
        });
      }
    };

    if (this.selectedFile) {
      const oldFile = this.form.file ?? '';
      this.service.upload(this.selectedFile, this.form.judul, 'sarpras').subscribe({
        next: (res) => {
          if (oldFile && oldFile !== res.url) {
            this.service.deleteFile(oldFile).subscribe({
              next: () => submitRequest(res.url),
              error: () => submitRequest(res.url),
            });
          } else {
            submitRequest(res.url);
          }
        },
        error: (err) => alert(err?.error?.message ?? 'Gagal upload file'),
      });
    } else {
      const titleChanged = this.initialData?.payload?.judul !== this.form.judul;
      const oldFile = this.form.file ?? '';

      if (this.mode === 'update' && titleChanged && oldFile) {
        this.service.renameFile(oldFile, this.form.judul ?? '').subscribe({
          next: (res) => submitRequest(res.url),
          error: (err) => alert(err?.error?.message ?? 'Gagal rename'),
        });
      } else {
        submitRequest();
      }
    }
  }

  resetForm(): void {
    this.form = this.emptyForm();
    this.selectedFileName = '';
    this.selectedFile = undefined;
  }

  closeModal(): void {
    this.close.emit();
  }
}
