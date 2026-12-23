import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalsSarprasComponent } from '../../../components/modals/sarpras/sarpras.component';
import { StatusComponent } from '../../../components/status';
import { ActionComponent } from '../../../components/action';
import { sarpras } from '../../../models/sarpras.model';
import { sarprasService } from '../../../services/sarpras.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-sarpras',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsSarprasComponent, StatusComponent, ActionComponent],
  templateUrl: './sarpras.component.html',
  styleUrl: './sarpras.component.css',
})
export class SarprasComponent implements OnInit {
  showModal = false;
  data: sarpras[] = [];
  searchTerm = '';
  categoryTerm = '';
  private uploadsBaseUrl = environment.apiUrl.replace(/\/api$/, '');

  constructor(
    private service: sarprasService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.getAll().subscribe((data) => {
      this.data = data;
      this.searchTerm = '';
      this.categoryTerm = '';
      this.cdr.detectChanges();
    });
  }

  onSearch() {
    this.service.search(this.searchTerm, this.categoryTerm).subscribe((data) => (this.data = data));
  }

  kategoriLabel(kategori?: string): string {
    return kategori === 'non-akademik' ? 'Non-Akademik' : 'Akademik';
  }

  fileName(url?: string): string {
    if (!url) return '';
    return url.substring(url.lastIndexOf('/') + 1);
  }

  getFileUrl(url?: string): string {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return url.startsWith('/') ? `${this.uploadsBaseUrl}${url}` : `${this.uploadsBaseUrl}/${url}`;
  }

  openFile(url?: string) {
    const fullUrl = this.getFileUrl(url);
    if (!fullUrl) return;
    window.open(fullUrl, '_blank');
  }

  openAddModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  onDeleted(id: number) {
    this.data = this.data.filter((r) => r.id_approval_request !== id);
    this.load();
  }
}
