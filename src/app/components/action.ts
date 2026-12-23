import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ApprovalRequestService } from '../../app/services/approvalRequest.service';
import { ModalsPengumumanComponent } from './modals/pengumuman/pengumuman.component';
import { ModalsBeritaComponent } from './modals/berita/berita.component';
import { ModalsProdiComponent } from './modals/prodi/prodi.component';
import { ModalsPmbComponent } from './modals/pmb/pmb.component';
import { ModalsKalenderAkademikComponent } from './modals/kalender-akademik/kalender-akademik.component';
import { ModalsKurikulumComponent } from './modals/kurikulum/kurikulum.component';
import { ModalsDosenComponent } from './modals/dosen/dosen.component';
import { ModalsSarprasComponent } from './modals/sarpras/sarpras.component';
import { ModalsInfoTerkiniComponent } from './modals/info-terkini/info-terkini.component';

@Component({
  selector: 'app-action',
  standalone: true,
  imports: [
    ModalsPengumumanComponent,
    ModalsBeritaComponent,
    ModalsProdiComponent,
    ModalsPmbComponent,
    ModalsKalenderAkademikComponent,
    ModalsKurikulumComponent,
    ModalsDosenComponent,
    ModalsSarprasComponent,
    ModalsInfoTerkiniComponent,
  ],
  template: `
    <td class="pl-2 pr-6 py-4 text-right">
      <div class="flex items-center justify-end gap-2">
        <button
          type="button"
          class="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all"
          (click)="edit()"
          title="Edit"
        >
          <i class="fa-solid fa-pen-to-square"></i>
        </button>
        <button
          type="button"
          class="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all"
          title="Delete"
          (click)="confirmDelete()"
        >
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    </td>

    @switch (nameTable) {
      @case ('pengumuman') {
        <app-modals-pengumuman
          [open]="showEditModal"
          [mode]="'update'"
          [initialData]="row"
          (close)="showEditModal = false"
          (submitted)="onSubmitted()"
          (notify)="showToast($event)"
        >
        </app-modals-pengumuman>
      }
      @case ('berita') {
        <app-modals-berita
          [open]="showEditModal"
          [mode]="'update'"
          [initialData]="row"
          (close)="showEditModal = false"
          (submitted)="onSubmitted()"
          (notify)="showToast($event)"
        >
        </app-modals-berita>
      }
      @case ('prodi') {
        <app-modals-prodi
          [open]="showEditModal"
          [mode]="'update'"
          [initialData]="row"
          (close)="showEditModal = false"
          (submitted)="onSubmitted()"
          (notify)="showToast($event)"
        >
        </app-modals-prodi>
      }
      @case ('pmb') {
        <app-modals-pmb
          [open]="showEditModal"
          [mode]="'update'"
          [context]="context"
          [initialData]="row"
          (close)="showEditModal = false"
          (submitted)="onSubmitted()"
          (notify)="showToast($event)"
        >
        </app-modals-pmb>
      }
      @case ('kalender_akademik') {
        <app-modals-kalender-akademik
          [open]="showEditModal"
          [mode]="'update'"
          [initialData]="row"
          (close)="showEditModal = false"
          (submitted)="onSubmitted()"
          (notify)="showToast($event)"
        >
        </app-modals-kalender-akademik>
      }
      @case ('kurikulum') {
        <app-modals-kurikulum
          [open]="showEditModal"
          [mode]="'update'"
          [initialData]="row"
          (close)="showEditModal = false"
          (submitted)="onSubmitted()"
          (notify)="showToast($event)"
        >
        </app-modals-kurikulum>
      }
      @case ('dosen') {
        <app-modals-dosen
          [open]="showEditModal"
          [mode]="'update'"
          [initialData]="row"
          (close)="showEditModal = false"
          (submitted)="onSubmitted()"
          (notify)="showToast($event)"
        >
        </app-modals-dosen>
      }
      @case ('sarpras') {
        <app-modals-sarpras
          [open]="showEditModal"
          [mode]="'update'"
          [initialData]="row"
          (close)="showEditModal = false"
          (submitted)="onSubmitted()"
          (notify)="showToast($event)"
        >
        </app-modals-sarpras>
      }
      @case ('info_terkini') {
        <app-modals-info-terkini
          [open]="showEditModal"
          [mode]="'update'"
          [initialData]="row"
          (close)="showEditModal = false"
          (submitted)="onSubmitted()"
          (notify)="showToast($event)"
        >
        </app-modals-info-terkini>
      }
      @default {
        <!-- no modal -->
      }
    }
  `,
})
export class ActionComponent {
  @Input() id?: number;
  @Input() nameTable?: string;
  @Input() context: 'keterangan' | 'brosur' = 'keterangan';
  // tambahan untuk pmb, bisa diisi 'keterangan' atau 'brosur'
  @Input() row: any; // kirim data baris dari parent
  @Output() deleted = new EventEmitter<number>();
  @Output() refreshed = new EventEmitter<void>();
  @Output() editRequested = new EventEmitter<void>();

  showEditModal = false;

  constructor(private approvalRequestService: ApprovalRequestService) {}

  edit() {
    switch (this.nameTable) {
      case 'pengumuman':
        this.showEditModal = true;
        break;
      case 'berita':
        this.showEditModal = true;
        break;
      case 'prodi':
        this.showEditModal = true;
        break;
      case 'pmb':
        this.showEditModal = true;
        break;
      case 'kalender_akademik':
        this.showEditModal = true;
        break;
      case 'kurikulum':
        this.showEditModal = true;
        break;
      case 'dosen':
        this.showEditModal = true;
        break;
      case 'sarpras':
        this.showEditModal = true;
        break;
      case 'info_terkini':
        this.showEditModal = true;
        break;
      default:
        alert('Edit tidak tersedia untuk tabel ini');
        return;
    }
  }

  onSubmitted() {
    this.showEditModal = false;
    this.refreshed.emit(); // parent reload list
  }

  confirmDelete() {
    if (!this.id) return;
    if (!confirm('Yakin ingin menghapus data ini?')) return;

    this.approvalRequestService.deleteApproval(this.id).subscribe({
      next: (res: { message: string }) => {
        alert(res.message);
        this.deleted.emit(this.id);
      },
      error: (err: any) => alert(err?.error?.message ?? 'Gagal hapus'),
    });
  }

  showToast(message: string) {
    setTimeout(() => {
      alert(message);
    }, 10);
  }
}
