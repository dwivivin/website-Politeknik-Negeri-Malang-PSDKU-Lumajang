import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalsBeritaComponent } from '../../../components/modals/berita/berita.component';
import { berita } from '../../../models/berita.model';
import { beritaService } from '../../../services/berita.service';
import { StatusComponent } from '../../../components/status';
import { ActionComponent } from '../../../components/action';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-berita',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsBeritaComponent, StatusComponent, ActionComponent],
  templateUrl: './berita.component.html',
  styleUrl: './berita.component.css',
})
export class BeritaComponent {
  showModal = false;
  data: berita[] = [];
  searchTerm = '';
  dateTerm = '';
  categoryTerm = '';
  private uploadsBaseUrl = environment.apiUrl.replace(/\/api$/, '');
  constructor(
    private beritaService: beritaService,
    private cdr: ChangeDetectorRef,
  ) {}

  load() {
    this.beritaService.getAll().subscribe((data) => {
      this.data = data;
      this.searchTerm = '';
      this.dateTerm = '';
      this.categoryTerm = '';
      this.cdr.detectChanges();
    });
  }

  ngOnInit(): void {
    this.load();
  }

  onSearch() {
    this.beritaService
      .search(this.searchTerm, this.dateTerm, this.categoryTerm)
      .subscribe((data) => (this.data = data));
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
