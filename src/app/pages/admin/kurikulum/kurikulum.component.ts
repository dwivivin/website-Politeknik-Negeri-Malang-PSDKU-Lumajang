import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { prodi } from '../../../models/prodi.model';
import { kurikulum } from '../../../models/kurikulum.model';
import { kurikulumService } from '../../../services/kurikulum.service';
import { StatusComponent } from '../../../components/status';
import { ActionComponent } from '../../../components/action';
import { ModalsKurikulumComponent } from '../../../components/modals/kurikulum/kurikulum.component';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-kurikulum',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsKurikulumComponent, StatusComponent, ActionComponent],
  templateUrl: './kurikulum.component.html',
  styleUrl: './kurikulum.component.css',
})
export class KurikulumComponent {
  showModal = false;
  data: kurikulum[] = [];
  searchTerm = '';
  selectedProdi = '';
  selectedKondisi = '';
  prodi: prodi[] = [];
  constructor(
    private kurikulumService: kurikulumService,
    private cdr: ChangeDetectorRef,
  ) {}

  load() {
    this.kurikulumService.getAll().subscribe((data: kurikulum[]) => {
      this.data = data;
      this.searchTerm = '';
      this.selectedProdi = '';
      this.selectedKondisi = '';
      this.cdr.detectChanges();
    });
    this.kurikulumService.getdtoProdi().subscribe((data: prodi[]) => {
      this.prodi = data;
      this.searchTerm = '';
      this.cdr.detectChanges();
    });
  }

  onSearch() {
    this.kurikulumService
      .search(this.searchTerm, this.selectedProdi, this.selectedKondisi)
      .subscribe((data: kurikulum[]) => {
        this.data = data;
        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.load();
  }

  openFile(url?: string) {
    if (!url) return;
    const downloadUrl = `${environment.apiDownload}?url=${encodeURIComponent(url)}&inline=true`;
    window.open(downloadUrl, '_blank');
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
