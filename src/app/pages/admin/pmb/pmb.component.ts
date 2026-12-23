import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { pmb } from '../../../models/pmb.model';
import { pmbService } from '../../../services/pmb.service';
import { StatusComponent } from '../../../components/status';
import { ActionComponent } from '../../../components/action';
import { ModalsPmbComponent } from '../../../components/modals/pmb/pmb.component';

@Component({
  selector: 'app-pmb',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsPmbComponent, StatusComponent, ActionComponent],
  templateUrl: './pmb.component.html',
  styleUrl: './pmb.component.css',
})
export class PmbComponent {
  showModal = false;
  data: pmb[] = [];
  searchTerm = '';
  constructor(
    private pmbService: pmbService,
    private cdr: ChangeDetectorRef,
  ) {}

  activeTab: 'keterangan' | 'brosur' = 'keterangan';

  setTab(tab: 'keterangan' | 'brosur') {
    this.activeTab = tab;
  }

  get keteranganList() {
    return this.data.filter((r) => !!r.payload?.jalur_pendaftaran);
  }

  get brosurList() {
    return this.data.filter((r) => !!r.payload?.nama_brosur);
  }

  load() {
    this.pmbService.getAll().subscribe((data) => {
      this.data = data;
      this.searchTerm = '';
      this.cdr.detectChanges();
    });
  }

  ngOnInit(): void {
    this.load();
  }

  onSearch() {
    this.pmbService.search(this.searchTerm).subscribe((data: pmb[]) => {
      this.data = data;
      this.cdr.detectChanges();
    });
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
