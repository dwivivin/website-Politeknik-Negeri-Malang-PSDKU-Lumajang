import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalsPengumumanComponent } from '../../../components/modals/pengumuman/pengumuman.component';
import { pengumuman } from '../../../models/pengumuman.model';
import { pengumumanService } from '../../../services/pengumuman.service';
import { StatusComponent } from '../../../components/status';
import { ActionComponent } from '../../../components/action';

@Component({
  selector: 'app-pengumuman',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsPengumumanComponent, StatusComponent, ActionComponent],
  templateUrl: './pengumuman.component.html',
  styleUrl: './pengumuman.component.css',
})
export class PengumumanComponent {
  showModal = false;
  data: pengumuman[] = [];
  searchTerm = '';
  dateTerm = '';
  categoryTerm = '';
  constructor(
    private pengumumanService: pengumumanService,
    private cdr: ChangeDetectorRef,
  ) {}

  load() {
    this.pengumumanService.getAll().subscribe((data) => {
      this.data = data;
      this.searchTerm = '';
      this.dateTerm = '';
      this.categoryTerm = '';
      this.cdr.detectChanges();
    });
  }

  onSearch() {
    this.pengumumanService
      .search(this.searchTerm, this.dateTerm, this.categoryTerm)
      .subscribe((data) => (this.data = data));
  }

  ngOnInit(): void {
    this.load();
  }

  openFile(url?: string) {
    if (!url) return;
    window.open(url, '_blank');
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
