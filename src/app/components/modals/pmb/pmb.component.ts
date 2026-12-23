import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { pmb } from '../../../models/pmb.model';
import { pmbService } from '../../../services/pmb.service';
import { StatusComponent } from '../../status';

@Component({
  selector: 'app-modals-pmb',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusComponent],
  templateUrl: './pmb.component.html',
  styleUrl: './pmb.component.css',
})
export class ModalsPmbComponent implements OnChanges {
  @Input() open = false;
  @Input() mode: 'create' | 'update' | 'tinjau' = 'create';
  @Input() context: 'keterangan' | 'brosur' = 'keterangan';
  @Input() initialData: any = null;
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  showModal = false;
  selectedFileName = '';
  env = environment;
  data: pmb[] = [];
  selectedFile?: File;

  constructor(private pmbService: pmbService) {}

  form: pmb = {
    jalur_pendaftaran: '',
    tanggal_mulai: '',
    tanggal_selesai: '',
    kondisi: true,
    nama_brosur: '',
    file: '',
  };

  get contextLabel(): string {
    return this.context === 'brosur' ? 'brosur' : 'keterangan';
  }

  get contextLabelLower(): string {
    return this.contextLabel.toLowerCase();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] || changes['context']) {
      this.selectedFile = undefined;
      this.selectedFileName = '';

      if (this.initialData?.payload) {
        if (this.context === 'brosur') {
          this.form = {
            jalur_pendaftaran: '',
            tanggal_mulai: '',
            tanggal_selesai: '',
            kondisi: this.initialData.payload.kondisi === 'AKTIF',
            nama_brosur: this.initialData.payload.nama_brosur ?? '',
            file: this.initialData.payload.file ?? '',
          };
        } else {
          this.form = {
            jalur_pendaftaran: this.initialData.payload.jalur_pendaftaran ?? '',
            tanggal_mulai: this.initialData.payload.tanggal_mulai ?? '',
            tanggal_selesai: this.initialData.payload.tanggal_selesai ?? '',
            kondisi: this.initialData.payload.kondisi === 'AKTIF',
            nama_brosur: '',
            file: this.initialData.payload.file ?? '',
          };
        }

        this.selectedFileName = this.form.file ?? '';
      } else {
        this.resetForm();
      }
    }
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

    if (this.context === 'keterangan') {
      if (!this.form.jalur_pendaftaran || !this.form.tanggal_mulai || !this.form.tanggal_selesai) {
        return alert('isi form lengkap');
      }
    } else {
      if (
        !this.form.nama_brosur ||
        this.form.kondisi === null ||
        this.form.kondisi === undefined ||
        (needFile && !this.selectedFile)
      ) {
        return alert('isi form lengkap');
      }
    }

    const payload = (fileUrl?: string) => {
      const kondisiLabel = this.form.kondisi ? 'AKTIF' : 'ARSIP';

      if (this.context === 'brosur') {
        return {
          namaTabel: 'pmb',
          action: this.mode === 'create' ? 'Create' : 'Update',
          status: this.initialData?.status === 'Approved' ? 'Approved' : 'Pending',
          id_user,
          payload: {
            nama_brosur: this.form.nama_brosur,
            kondisi: kondisiLabel,
            file: fileUrl ?? this.form.file ?? '',
          },
        };
      }

      return {
        namaTabel: 'pmb',
        action: this.mode === 'create' ? 'Create' : 'Update',
        status: this.initialData?.status === 'Approved' ? 'Approved' : 'Pending',
        id_user,
        payload: {
          jalur_pendaftaran: this.form.jalur_pendaftaran,
          tanggal_mulai: this.form.tanggal_mulai,
          tanggal_selesai: this.form.tanggal_selesai,
          kondisi: kondisiLabel,
          file: fileUrl ?? this.form.file ?? '',
        },
      };
    };

    const submitRequest = (fileUrl?: string) => {
      const body = payload(fileUrl);

      if (this.mode === 'create') {
        this.pmbService.createApproval(body).subscribe(() => {
          this.resetForm();
          this.submitted.emit();
          this.close.emit();
        });
      } else {
        if (!this.initialData?.id_approval_request) return alert('approvalId kosong');

        this.pmbService.updateApproval(this.initialData.id_approval_request, body).subscribe({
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

    // upload file hanya untuk context brosur
    if (this.context === 'brosur' && this.selectedFile) {
      const oldFile = this.form.file ?? '';

      this.pmbService.upload(this.selectedFile, this.form.nama_brosur || 'pmb-brosur', 'pmb').subscribe({
        next: (res) => {
          if (oldFile && oldFile !== res.url) {
            this.pmbService.deleteFile(oldFile).subscribe({
              next: () => submitRequest(res.url),
              error: () => submitRequest(res.url),
            });
          } else {
            submitRequest(res.url);
          }
        },
        error: (err) => console.error(err),
      });
    } else {
      const titleChanged = this.form.nama_brosur !== this.initialData?.payload?.nama_brosur;
      const oldFile = this.form.file ?? '';

      if (this.context === 'brosur' && this.mode === 'update' && titleChanged && oldFile) {
        this.pmbService.renameFile(oldFile, this.form.nama_brosur || 'pmb-brosur').subscribe({
          next: (res) => submitRequest(res.url),
          error: (err) => alert(err?.error?.message ?? 'Gagal rename'),
        });
      } else {
        submitRequest();
      }
    }
  }

  resetForm(): void {
    this.form = {
      jalur_pendaftaran: '',
      tanggal_mulai: '',
      tanggal_selesai: '',
      kondisi: true,
      nama_brosur: '',
      file: '',
    };
    this.selectedFileName = '';
    this.selectedFile = undefined;
  }

  closeModal(): void {
    this.close.emit();
  }
}
