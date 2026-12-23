import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { infoTerkini } from '../../../models/infoTerkini.model';
import { infoTerkiniService } from '../../../services/infoTerkini.service';
import { StatusComponent } from '../../status';

@Component({
  selector: 'app-modals-info-terkini',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusComponent],
  templateUrl: './info-terkini.component.html',
  styleUrl: './info-terkini.component.css',
})
export class ModalsInfoTerkiniComponent implements OnChanges {
  @Input() open = false;
  @Input() mode: 'create' | 'update' | 'tinjau' = 'create';
  @Input() initialData: any = null;
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  form: infoTerkini = this.emptyForm();

  constructor(private service: infoTerkiniService) {}

  private emptyForm(): infoTerkini {
    return { teks: '', link: '', statusTampil: 'Aktif' };
  }

  get readOnly(): boolean {
    if (this.mode === 'tinjau') return true;
    if (this.mode === 'create') return false;
    return !['Pending', 'Rejected', 'Approved', 'Pending_Update'].includes(this.initialData?.status);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      const p = this.initialData.payload ?? {};
      this.form = {
        teks: p.teks ?? '',
        link: p.link ?? '',
        statusTampil: p.statusTampil ?? 'Aktif',
      };
    }
  }

  submit(): void {
    const storedUser = localStorage.getItem('user');
    const userObj = storedUser ? JSON.parse(storedUser) : null;
    const id_user = userObj?.id_user ?? null;

    if (!this.form.teks?.trim()) {
      return alert('Teks wajib diisi');
    }

    const body = {
      namaTabel: 'info_terkini',
      action: this.mode === 'create' ? 'Create' : 'Update',
      status: this.initialData?.status === 'Approved' ? 'Pending_Update' : 'Pending',
      id_user,
      payload: {
        teks: this.form.teks.trim(),
        link: this.form.link?.trim() ?? '',
        statusTampil: this.form.statusTampil || 'Aktif',
      },
    };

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
  }

  resetForm(): void {
    this.form = this.emptyForm();
  }

  closeModal(): void {
    this.close.emit();
  }
}
