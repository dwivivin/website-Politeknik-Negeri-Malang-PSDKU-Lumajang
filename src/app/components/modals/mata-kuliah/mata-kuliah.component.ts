import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { mataKuliah } from '../../../models/mata-kuliah.model';
import { mataKuliahService } from '../../../services/mata-kuliah.service';

@Component({
  selector: 'app-modals-mata-kuliah',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mata-kuliah.component.html',
  styleUrl: './mata-kuliah.component.css',
})
export class ModalsMataKuliahComponent implements OnChanges {
  @Input() open = false;
  @Input() mode: 'create' | 'update' | 'tinjau' = 'create';
  @Input() initialData: any = null;
  @Input() kurikulumList: any[] = [];
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  showModal = false;

  constructor(private mkService: mataKuliahService) {}

  form: mataKuliah = {
    kode: '',
    nama: '',
    sks_teori: 0,
    sks_praktikum: 0,
    jam: 0,
    jenis: 'Wajib',
    id_kurikulum: undefined,
  };

  load() {
    this.mkService.getKurikulumList().subscribe((data: any[]) => {
      this.kurikulumList = data;
    });
  }

  ngOnInit(): void {
    this.load();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      this.form = {
        kode: this.initialData.payload.kode ?? '',
        nama: this.initialData.payload.nama ?? '',
        sks_teori: this.initialData.payload.sks_teori ?? 0,
        sks_praktikum: this.initialData.payload.sks_praktikum ?? 0,
        jam: this.initialData.payload.jam ?? 0,
        jenis: this.initialData.payload.jenis ?? 'Wajib',
        id_kurikulum: this.initialData.payload.id_kurikulum || this.initialData.payload.id,
      };
    }
  }

  submit(): void {
    const storedUser = localStorage.getItem('user');
    const userObj = storedUser ? JSON.parse(storedUser) : null;
    const id_user = userObj?.id_user ?? null;

    if (
      !this.form.kode ||
      !this.form.nama ||
      this.form.sks_teori === undefined ||
      this.form.sks_praktikum === undefined ||
      this.form.jam === undefined ||
      !this.form.jenis ||
      !this.form.id_kurikulum
    ) {
      return alert('Isi form lengkap');
    }

    const payload = {
      namaTabel: 'mata_kuliah',
      action: this.mode === 'create' ? 'Create' : 'Update',
      status: this.initialData?.status === 'Approved' ? 'Approved' : 'Pending',
      id_user,
      payload: {
        kode: this.form.kode,
        nama: this.form.nama,
        sks_teori: this.form.sks_teori,
        sks_praktikum: this.form.sks_praktikum,
        jam: this.form.jam,
        jenis: this.form.jenis,
        id: this.form.id_kurikulum,
      },
    };

    if (this.mode === 'create') {
      this.mkService.createApproval(payload).subscribe(() => {
        this.resetForm();
        this.submitted.emit();
        this.close.emit();
      });
    } else {
      if (!this.initialData?.id_approval_request) return alert('approvalId kosong');
      this.mkService.updateApproval(this.initialData.id_approval_request, payload).subscribe({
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
      sks_teori: 0,
      sks_praktikum: 0,
      jam: 0,
      jenis: 'Wajib',
      id_kurikulum: undefined,
    };
  }

  closeModal(): void {
    this.close.emit();
  }
}
