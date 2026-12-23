import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { kurikulum } from '../../../models/kurikulum.model';
import { kurikulumService } from '../../../services/kurikulum.service';
import { StatusComponent } from '../../status';
import { prodi } from '../../../models/prodi.model';

@Component({
  selector: 'app-modals-kurikulum',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusComponent],
  templateUrl: './kurikulum.component.html',
  styleUrl: './kurikulum.component.css',
})
export class ModalsKurikulumComponent implements OnChanges {
  @Input() open = false;
  @Input() mode: 'create' | 'update' | 'tinjau' = 'create';
  @Input() initialData: any = null;
  @Input() prodiList: prodi[] = [];
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  showModal = false;
  env = environment;
  data: kurikulum[] = [];
  // modal link
  showLinkModal = false;
  linkTextInput = '';
  linkUrlInput = '';
  linkHasSelection = false;
  linkFrom = 0;
  linkTo = 0;
  linkInsertPos = 0;

  constructor(private kurikulumService: kurikulumService) {}

  load() {
    this.kurikulumService.getdtoProdi().subscribe((data: prodi[]) => {
      this.prodiList = data;
    });
  }

  ngOnInit(): void {
    this.load();
  }

  form: kurikulum = {
    kode: '',
    tahun_berlaku: new Date().getFullYear(),
    kondisi: 'Aktif',
    prodi: null,
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      this.form = {
        kode: this.initialData.payload.kode ?? '',
        tahun_berlaku: this.initialData.payload.tahun_berlaku ?? new Date().getFullYear(),
        kondisi: this.initialData.payload.status ?? 'Aktif',
        prodi: this.initialData.payload.id,
      };
    }
  }
  submit(): void {
    const storedUser = localStorage.getItem('user');
    const userObj = storedUser ? JSON.parse(storedUser) : null;
    const id_user = userObj?.id_user ?? null;

    if (!this.form.kode || !this.form.tahun_berlaku || !this.form.kondisi || !this.form.prodi) {
      return alert('isi form lengkap');
    }

    const payload = {
      namaTabel: 'kurikulum',
      action: this.mode === 'create' ? 'Create' : 'Update',
      status: this.initialData?.status === 'Approved' ? 'Approved' : 'Pending',
      id_user,
      payload: {
        kode: this.form.kode,
        tahun_berlaku: this.form.tahun_berlaku,
        status: this.form.kondisi,
        id: this.form.prodi,
      },
    };

    if (this.mode === 'create') {
      this.kurikulumService.createApproval(payload).subscribe(() => {
        this.resetForm();
        this.submitted.emit();
        this.close.emit();
      });
    } else {
      if (!this.initialData?.id_approval_request) return alert('approvalId kosong');
      this.kurikulumService.updateApproval(this.initialData.id_approval_request, payload).subscribe({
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
      tahun_berlaku: new Date().getFullYear(),
      kondisi: 'Aktif',
      prodi: null,
    };
  }

  // close modal
  closeModal(): void {
    this.close.emit();
  }
}
