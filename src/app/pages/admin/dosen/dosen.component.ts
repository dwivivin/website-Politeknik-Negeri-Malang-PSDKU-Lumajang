import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { delay, finalize } from 'rxjs';

import { prodi } from '../../../models/prodi.model';
import { dosen } from '../../../models/dosen.model';
import { dosenService } from '../../../services/dosen.service';
import { StatusComponent } from '../../../components/status';
import { ActionComponent } from '../../../components/action';
import { ModalsDosenComponent } from '../../../components/modals/dosen/dosen.component';

@Component({
  selector: 'app-dosen',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsDosenComponent, StatusComponent, ActionComponent],
  templateUrl: './dosen.component.html',
  styleUrl: './dosen.component.css',
})
export class DosenComponent {
  showModal = false;
  data: dosen[] = [];
  searchTerm = '';
  selectedProdi = '';
  selectedKondisi = '';
  prodi: prodi[] = [];
  loading = true;
  constructor(
    private dosenService: dosenService,
    private cdr: ChangeDetectorRef,
  ) {}

  load() {
    this.loading = true;
    this.dosenService
      .getAll()
      .pipe(
        // delay(1000),
        finalize(() => (this.loading = false)),
      )
      .subscribe({
        next: (data) => {
          this.data = data;
          this.searchTerm = '';
          this.selectedProdi = '';
          this.selectedKondisi = '';
          this.cdr.detectChanges();
        },
        error: () => {
          this.data = [];
        },
      });

    this.dosenService.getdtoProdi().subscribe((data) => {
      this.prodi = data;
      this.cdr.detectChanges();
    });
  }

  onSearch() {
    this.dosenService.search(this.searchTerm, this.selectedProdi).subscribe((data: dosen[]) => {
      this.data = data;
      this.cdr.detectChanges();
    });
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

  getProdiName(id?: string | number) {
    const pid = Number(id);
    return this.prodi.find((p) => p.id === pid)?.nama ?? '-';
  }
}
