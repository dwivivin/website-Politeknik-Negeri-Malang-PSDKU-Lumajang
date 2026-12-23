import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Editor } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import { NgxTiptapModule } from 'ngx-tiptap';
import { environment } from '../../../../environments/environment';
import { berita } from '../../../models/berita.model';
import { beritaService } from '../../../services/berita.service';
import { StatusComponent } from '../../status';
import Link from '@tiptap/extension-link';

@Component({
  selector: 'app-modals-berita',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusComponent, NgxTiptapModule],
  templateUrl: './berita.component.html',
  styleUrl: './berita.component.css',
})
export class ModalsBeritaComponent implements OnChanges, OnDestroy {
  @Input() open = false;
  @Input() mode: 'create' | 'update' | 'tinjau' = 'create';
  @Input() initialData: any = null;
  @Output() submitted = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  showModal = false;
  selectedFileName = '';
  env = environment;
  data: berita[] = [];
  private uploadsBaseUrl = environment.apiUrl.replace(/\/api$/, '');

  getFileUrl(url?: string): string {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return url.startsWith('/') ? `${this.uploadsBaseUrl}${url}` : `${this.uploadsBaseUrl}/${url}`;
  }

  // modal link
  showLinkModal = false;
  linkTextInput = '';
  linkUrlInput = '';
  linkHasSelection = false;
  linkFrom = 0;
  linkTo = 0;
  linkInsertPos = 0;
  slug?: string;

  editor = new Editor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [3, 5] },
      }),
      Link.configure({
        openOnClick: false,
        autolink: false,
        HTMLAttributes: { rel: 'noopener noreferrer', target: '_blank' },
      }),
    ],
    content: '',
    onUpdate: ({ editor }) => {
      this.form.deskripsi = editor.getHTML();
      this.syncHeadingTag();
    },
    onSelectionUpdate: () => {
      this.syncHeadingTag();
    },
  });

  get isBulletActive(): boolean {
    return this.editor?.isActive('bulletList') ?? false;
  }

  get isItalicActive(): boolean {
    return this.editor?.isActive('italic') ?? false;
  }

  get isOrderedActive(): boolean {
    return this.editor?.isActive('orderedList') ?? false;
  }

  get isBoldActive(): boolean {
    return this.editor?.isActive('bold') ?? false;
  }

  get isLinkActive(): boolean {
    if (!this.editor) return false;
    const { empty } = this.editor.state.selection;
    return !empty && this.editor.isActive('link');
  }

  get currentLink(): string {
    return this.editor?.getAttributes('link')['href'] || '';
  }

  toggleBold(): void {
    if (!this.editor) return;
    this.editor.chain().focus().toggleBold().run();
  }

  toggleItalic(): void {
    if (!this.editor) return;
    this.editor.chain().focus().toggleItalic().run();
  }

  toggleBulletList(): void {
    if (!this.editor) return;
    if (this.editor.isActive('bulletList')) {
      this.editor.chain().focus().toggleBulletList().run();
    } else {
      this.editor.chain().focus().setParagraph().toggleBulletList().run();
    }
  }

  toggleOrderedList(): void {
    if (!this.editor) return;
    if (this.editor.isActive('orderedList')) {
      this.editor.chain().focus().toggleOrderedList().run();
    } else {
      this.editor.chain().focus().setParagraph().toggleOrderedList().run();
    }
  }

  // klik link -> auto block
  onEditorClick(event: MouseEvent): void {
    if (!this.editor) return;

    const target = event.target as HTMLElement;
    const isLink = target.closest('a');

    if (isLink) {
      this.editor.chain().focus().extendMarkRange('link').run();
    } else {
      this.editor.commands.focus();
    }
  }

  // modal link
  openLinkModal(): void {
    if (!this.editor) return;

    const { from, to, empty } = this.editor.state.selection;

    this.linkHasSelection = !empty;
    this.linkFrom = from;
    this.linkTo = to;
    this.linkInsertPos = from;

    if (this.linkHasSelection) {
      this.linkTextInput = this.editor.state.doc.textBetween(from, to, ' ');
      this.linkUrlInput = this.editor.getAttributes('link')['href'] || '';
    } else {
      this.linkTextInput = '';
      this.linkUrlInput = '';
    }

    this.showLinkModal = true;
  }

  saveLink(): void {
    if (!this.editor) return;

    const text = this.linkTextInput.trim();
    const url = this.linkUrlInput.trim();
    if (!text || !url) return;

    if (this.linkHasSelection) {
      // ganti teks pada selection
      this.editor.chain().focus().insertContentAt({ from: this.linkFrom, to: this.linkTo }, text).run();

      const newFrom = this.linkFrom;
      const newTo = this.linkFrom + text.length;

      this.editor.chain().focus().setTextSelection({ from: newFrom, to: newTo }).setLink({ href: url }).run();
    } else {
      const from = this.linkInsertPos;
      this.editor.chain().focus().insertContent(text).run();
      const to = from + text.length;

      this.editor.chain().focus().setTextSelection({ from, to }).setLink({ href: url }).run();
    }

    this.clearStoredLinkMark();
    this.showLinkModal = false;
  }

  removeLink(): void {
    if (!this.editor) return;
    this.editor.chain().focus().unsetLink().run();
    this.clearStoredLinkMark();
    this.showLinkModal = false;
  }

  cancelLink(): void {
    this.showLinkModal = false;
  }

  private clearStoredLinkMark(): void {
    if (!this.editor) return;
    const { state, view } = this.editor;
    const linkMark = state.schema.marks['link'];
    if (!linkMark) return;
    view.dispatch(state.tr.removeStoredMark(linkMark));
  }

  private syncHeadingTag(): void {
    if (!this.editor) return;

    if (this.editor.isActive('heading', { level: 3 })) this.headingTag = 'h3';
    else if (this.editor.isActive('heading', { level: 5 })) this.headingTag = 'h5';
    else this.headingTag = 'p';
  }

  applyHeading(): void {
    if (!this.editor) return;

    const chain = this.editor.chain().focus();

    if (this.headingTag === 'p') {
      chain.setParagraph().run();
    } else {
      const level = Number(this.headingTag.replace('h', '')) as 3 | 5;
      chain.toggleHeading({ level }).run();
    }
  }

  constructor(private beritaService: beritaService) {}

  form: berita = {
    judul: '',
    kategori: '',
    deskripsi: '',
    tanggal: '',
    slug: '',
  };

  headingTag: 'h3' | 'h5' | 'p' = 'p';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      this.form = {
        judul: this.initialData.payload.judul ?? '',
        kategori: this.initialData.payload.kategori ?? '',
        deskripsi: this.initialData.payload.deskripsi ?? '',
        slug: this.initialData.payload.slug ?? '',
        tanggal: this.initialData.payload.tanggal ?? '',
        file: this.initialData.payload.file ?? '',
      };
      this.selectedFileName = this.form.file ?? '';
      this.editor.commands.setContent(this.form.deskripsi || '');

      const isApproved = this.initialData.status === 'Approved';
      const isPending = this.initialData.status === 'Pending';
      const isRejected = this.initialData.status === 'Rejected';
      const isPendingUpdate = this.initialData.status === 'Pending_Update';

      const canEdit = this.mode !== 'tinjau' && (isApproved || isPending || isRejected || isPendingUpdate);
      this.editor.setEditable(canEdit);
    }
  }

  ngOnDestroy(): void {
    this.editor?.destroy();
  }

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

    if (!this.form.tanggal && (this.mode === 'update' || this.mode === 'create')) {
      this.form.tanggal = this.todayISO();
    }

    const needFile = this.mode === 'create';
    if (!this.form.judul || !this.form.kategori || !this.form.deskripsi || (needFile && !this.selectedFile)) {
      return alert('isi form lengkap');
    }

    const payload = (fileUrl?: string, slug?: string) => ({
      namaTabel: 'berita',
      action: this.mode === 'create' ? 'Create' : 'Update',
      status: this.initialData?.status === 'Approved' ? 'Pending_Update' : 'Pending',
      id_user,
      payload: {
        judul: this.form.judul,
        kategori: this.form.kategori,
        deskripsi: this.form.deskripsi,
        tanggal: this.form.tanggal,
        view: 0,
        slug: slug ?? this.form.slug ?? '',
        file: fileUrl ?? this.form.file ?? '',
      },
    });

    const submitRequest = (fileUrl?: string, slug?: string) => {
      const body = payload(fileUrl, slug);

      if (this.mode === 'create') {
        this.beritaService.createApproval(body).subscribe({
          next: () => {
            this.resetForm();
            this.submitted.emit();
            this.close.emit();
          },
          error: (err) => {
            alert(err?.error?.message ?? 'Gagal');
          },
        });
      } else {
        if (!this.initialData?.id_approval_request) return alert('approvalId kosong');
        this.beritaService.updateApproval(this.initialData.id_approval_request, body).subscribe({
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

    if (this.selectedFile) {
      const oldFile = this.form.file ?? '';

      this.beritaService.upload(this.selectedFile, this.form.judul, 'berita').subscribe({
        next: (res) => {
          if (oldFile && oldFile !== res.url) {
            this.beritaService.deleteFile(oldFile).subscribe({
              next: () => submitRequest(res.url),
              error: () => submitRequest(res.url),
            });
          } else {
            submitRequest(res.url, res.slug);
          }
        },
        error: (err) => console.error(err),
      });
    } else {
      const titleChanged = this.initialData?.payload?.judul !== this.form.judul;
      const oldFile = this.form.file ?? '';

      if (this.mode === 'update' && titleChanged && oldFile) {
        this.beritaService.renameFile(oldFile, this.form.judul).subscribe({
          next: (res) => submitRequest(res.url, res.slug),
          error: (err) => alert(err?.error?.message ?? 'Gagal rename'),
        });
      } else {
        submitRequest();
      }
    }
  }

  resetForm(): void {
    this.form = {
      judul: '',
      kategori: '',
      deskripsi: '',
      tanggal: '',
      slug: '',
      file: '',
    };

    this.selectedFileName = '';
    this.selectedFile = undefined;
  }

  closeModal(): void {
    this.close.emit();
  }

  private todayISO(): string {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  }
}
