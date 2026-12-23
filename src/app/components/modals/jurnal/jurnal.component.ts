import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Jurnal } from '../../../models/jurnal.model';
import { JurnalService } from '../../../services/jurnal.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-modals-jurnal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './jurnal.component.html',
  styleUrl: './jurnal.component.css',
})
export class ModalsJurnalComponent implements OnChanges {
  @Input() open = false;
  @Input() mode: 'create' | 'update' = 'create';
  @Input() initialData: Jurnal | null = null;
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  form: Jurnal = {
    judul: '',
    slug: '',
    gambar: '',
    link: '',
  };

  selectedFile: File | null = null;
  selectedFileName = '';
  private uploadsBaseUrl = environment.apiBase;

  constructor(private jurnalService: JurnalService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      this.form = { ...this.initialData };
      this.selectedFileName = this.form.gambar ? this.form.gambar.split('/').pop() || '' : '';
    } else if (changes['open'] && this.open && this.mode === 'create') {
      this.resetForm();
    }
  }

  getFileUrl(url?: string): string {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return url.startsWith('/') ? `${this.uploadsBaseUrl}${url}` : `${this.uploadsBaseUrl}/${url}`;
  }

  onJudulChange() {
    if (this.mode === 'create') {
      this.form.slug = this.slugify(this.form.judul);
    }
  }

  private slugify(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.selectedFileName = file.name;
    }
  }

  submit() {
    if (!this.form.judul || !this.form.link) {
      alert('Judul dan Link wajib diisi');
      return;
    }

    const submitRequest = (fileUrl?: string, slug?: string) => {
      const payload: Jurnal = {
        ...this.form,
        gambar: fileUrl || this.form.gambar,
        slug: slug || this.form.slug || this.slugify(this.form.judul),
      };

      if (this.mode === 'create') {
        this.jurnalService.create(payload).subscribe({
          next: () => {
            this.submitted.emit();
            this.closeModal();
          },
          error: (err) => alert('Gagal menyimpan jurnal'),
        });
      } else {
        if (this.form.id) {
          this.jurnalService.update(this.form.id, payload).subscribe({
            next: () => {
              this.submitted.emit();
              this.closeModal();
            },
            error: (err) => alert('Gagal memperbarui jurnal'),
          });
        }
      }
    };

    if (this.selectedFile) {
      const oldFile = this.form.gambar || '';
      this.jurnalService.upload(this.selectedFile, this.form.judul, 'jurnal').subscribe({
        next: (res) => {
          if (oldFile && oldFile !== res.url) {
            this.jurnalService.deleteFile(oldFile).subscribe({
              next: () => submitRequest(res.url, res.slug),
              error: () => submitRequest(res.url, res.slug),
            });
          } else {
            submitRequest(res.url, res.slug);
          }
        },
        error: (err) => alert('Gagal upload gambar'),
      });
    } else {
      const titleChanged = this.initialData?.judul !== this.form.judul;
      const oldFile = this.form.gambar || '';

      if (this.mode === 'update' && titleChanged && oldFile) {
        this.jurnalService.renameFile(oldFile, this.form.judul).subscribe({
          next: (res) => submitRequest(res.url, res.slug),
          error: (err) => submitRequest(), // fallback if rename fails
        });
      } else {
        submitRequest();
      }
    }
  }

  resetForm() {
    this.form = {
      judul: '',
      slug: '',
      gambar: '',
      link: '',
    };
    this.selectedFile = null;
    this.selectedFileName = '';
  }

  closeModal() {
    this.close.emit();
  }
}
