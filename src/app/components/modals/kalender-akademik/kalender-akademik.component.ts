import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { kalender_akademik } from '../../../models/kalender_akademik.model';
import { kalender_akademikService } from '../../../services/kalender_akademik.service';
import { StatusComponent } from '../../status';

@Component({
  selector: 'app-modals-kalender-akademik',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusComponent],
  templateUrl: './kalender-akademik.component.html',
  styleUrl: './kalender-akademik.component.css',
})
export class ModalsKalenderAkademikComponent implements OnChanges {
  @Input() open = false;
  @Input() mode: 'create' | 'update' | 'tinjau' = 'create';
  @Input() initialData: any = null;
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  showModal = false;
  selectedFileName = '';
  env = environment;
  data: kalender_akademik[] = [];
  selectedFile?: File;
  isSubmitting = false;

  constructor(private kalender_akademikService: kalender_akademikService) {}

  form: kalender_akademik = {
    tahun_akademik: '',
    kondisi: false,
    file: '',
    gambar: '',
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      this.form = {
        tahun_akademik: this.initialData.payload.tahun_akademik ?? '',
        kondisi: this.initialData.payload.kondisi === 'AKTIF',
        file: this.initialData.payload.file ?? '',
        gambar: this.initialData.payload.gambar ?? '',
      };
      this.selectedFileName = this.form.file ?? '';
    }
  }

  private getErrorMessage(err: any, fallback = 'Gagal'): string {
    if (typeof err?.error === 'string' && err.error.trim()) return err.error;
    if (err?.error?.message) return err.error.message;
    if (err?.message) return err.message;
    return fallback;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      this.selectedFile = undefined;
      this.selectedFileName = '';
      return;
    }

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

    if (!isPdf) {
      alert('Silakan upload file PDF, bukan gambar.');
      this.selectedFile = undefined;
      this.selectedFileName = '';
      input.value = '';
      return;
    }

    this.selectedFile = file;
    this.selectedFileName = file.name;
  }

  submit(): void {
    if (this.isSubmitting) return;

    const storedUser = localStorage.getItem('user');
    const userObj = storedUser ? JSON.parse(storedUser) : null;
    const id_user = userObj?.id_user ?? null;

    const needFile = this.mode === 'create';
    const kondisiLabel = this.form.kondisi ? 'AKTIF' : 'ARSIP';

    if (
      !this.form.tahun_akademik ||
      this.form.kondisi === null ||
      this.form.kondisi === undefined ||
      (needFile && !this.selectedFile)
    ) {
      return alert('isi form lengkap');
    }

    this.isSubmitting = true;

    const payload = (fileUrl?: string, gambarUrl?: string) => ({
      namaTabel: 'kalender_akademik',
      action: this.mode === 'create' ? 'Create' : 'Update',
      status: this.initialData?.status === 'Approved' ? 'Pending_Update' : 'Pending',
      id_user,
      payload: {
        tahun_akademik: this.form.tahun_akademik,
        kondisi: kondisiLabel,
        file: fileUrl ?? this.form.file ?? '',
        gambar: gambarUrl ?? this.form.gambar ?? '',
      },
    });

    const done = () => {
      this.isSubmitting = false;
    };

    const submitRequest = (fileUrl?: string, gambarUrl?: string) => {
      const body = payload(fileUrl, gambarUrl);

      if (this.mode === 'create') {
        this.kalender_akademikService.createApproval(body).subscribe({
          next: (res: any) => {
            this.resetForm();
            this.submitted.emit();
            this.close.emit();
            this.notify.emit(res?.message ?? 'Data berhasil di simpan');
            done();
          },
          error: (err) => {
            const msg = this.getErrorMessage(err, 'Gagal menyimpan data');
            alert(msg);
            this.notify.emit(msg);
            done();
          },
        });
      } else {
        if (!this.initialData?.id_approval_request) {
          done();
          return alert('approvalId kosong');
        }

        this.kalender_akademikService.updateApproval(this.initialData.id_approval_request, body).subscribe({
          next: (res: any) => {
            this.resetForm();
            this.submitted.emit();
            this.close.emit();
            this.notify.emit(res?.message ?? 'Berhasil');
            done();
          },
          error: (err) => {
            const msg = this.getErrorMessage(err, 'Gagal update data');
            alert(msg);
            this.notify.emit(msg);
            done();
          },
        });
      }
    };

    if (this.selectedFile) {
      const oldFile = this.form.file ?? '';
      const isPdf =
        this.selectedFile.type === 'application/pdf' || this.selectedFile.name.toLowerCase().endsWith('.pdf');

      if (!isPdf) {
        done();
        return alert('Silakan upload file PDF, bukan gambar.');
      }

      this.kalender_akademikService
        .upload(this.selectedFile, 'kalender-akademik-' + this.form.tahun_akademik, 'kalender_akademik')
        .subscribe({
          next: (res) => {
            if (oldFile && oldFile !== res.url) {
              this.kalender_akademikService.deleteFile(oldFile).subscribe({
                next: () => submitRequest(res.url, res.imageUrl),
                error: () => submitRequest(res.url, res.imageUrl),
              });
            } else {
              submitRequest(res.url, res.imageUrl);
            }
          },
          error: (err) => {
            const msg = this.getErrorMessage(err, 'Gagal upload file');
            alert(msg); // ini untuk tampilkan "Maksimal 1 halaman"
            this.notify.emit(msg);
            done();
          },
        });
    } else {
      const titleChanged = this.form.tahun_akademik !== this.initialData?.payload?.tahun_akademik;
      const oldFile = this.form.file ?? '';

      if (this.mode === 'update' && titleChanged && oldFile) {
        this.kalender_akademikService.renameFile(oldFile, this.form.tahun_akademik).subscribe({
          next: (res) => submitRequest(res.url, res.imageUrl ?? this.form.gambar ?? ''),
          error: (err) => {
            const msg = this.getErrorMessage(err, 'Gagal rename');
            alert(msg);
            this.notify.emit(msg);
            done();
          },
        });
      } else {
        submitRequest(undefined, this.form.gambar);
      }
    }
  }

  resetForm(): void {
    this.form = {
      tahun_akademik: '',
      kondisi: false,
      file: '',
      gambar: '',
    };
    this.selectedFileName = '';
    this.selectedFile = undefined;
  }

  closeModal(): void {
    this.close.emit();
  }
}
