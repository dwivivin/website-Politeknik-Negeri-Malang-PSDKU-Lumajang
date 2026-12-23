import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { dosen } from '../../../models/dosen.model';
import { dosenService } from '../../../services/dosen.service';
import { StatusComponent } from '../../status';
import { prodi } from '../../../models/prodi.model';

@Component({
  selector: 'app-modals-dosen',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusComponent],
  templateUrl: './dosen.component.html',
  styleUrl: './dosen.component.css',
})
export class ModalsDosenComponent implements OnChanges {
  @Input() open = false;
  @Input() mode: 'create' | 'update' | 'tinjau' = 'create';
  @Input() initialData: any = null;
  @Input() prodiList: prodi[] = [];
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  showModal = false;
  env = environment;
  data: dosen[] = [];

  constructor(private dosenService: dosenService) {}

  load() {
    this.dosenService.getdtoProdi().subscribe((data) => {
      this.prodiList = data;
    });
  }

  ngOnInit(): void {
    this.load();
  }

  form: dosen = {
    nama: '',
    nip: '',
    jabatan_fungsional: '',
    isActive: true,
    id_prodi: undefined,
  };

  resetForm(): void {
    this.form = {
      nama: '',
      nip: '',
      jabatan_fungsional: '',
      isActive: true,
      id_prodi: undefined,
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      this.form = {
        nama: this.initialData.payload.nama ?? '',
        nip: this.initialData.payload.nip ?? '',
        jabatan_fungsional: this.initialData.payload.jabatan_fungsional ?? '',
        isActive: this.initialData.payload.isActive ?? true,
        id_prodi: this.initialData.payload.id_prodi || this.initialData.payload.prodi?.id,
      };
    }
  }

  submit(): void {
    const storedUser = localStorage.getItem('user');
    const userObj = storedUser ? JSON.parse(storedUser) : null;
    const id_user = userObj?.id_user ?? null;

    if (!this.form.nama || !this.form.nip || !this.form.jabatan_fungsional || !this.form.id_prodi) {
      return alert('isi form lengkap');
    }

    const payload = {
      namaTabel: 'dosen',
      action: this.mode === 'create' ? 'Create' : 'Update',
      status: 'Pending',
      id_user,
      payload: {
        id: this.mode === 'update' ? this.initialData.payload.id_dosen || this.initialData.payload.id : undefined,
        nama: this.form.nama,
        nip: this.form.nip,
        jabatan_fungsional: this.form.jabatan_fungsional,
        isActive: this.form.isActive,
        id_prodi: this.form.id_prodi,
      },
    };

    if (this.mode === 'create') {
      this.dosenService.createApproval(payload).subscribe(() => {
        this.resetForm();
        this.submitted.emit();
        this.close.emit();
      });
    } else {
      if (!this.initialData?.id_approval_request) return alert('approvalId kosong');
      this.dosenService.updateApproval(this.initialData.id_approval_request, payload).subscribe({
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

  closeModal(): void {
    this.close.emit();
  }
}
