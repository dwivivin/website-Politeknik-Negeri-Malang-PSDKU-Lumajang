import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { mataKuliah } from '../../../models/mata-kuliah.model';
import { mataKuliahService } from '../../../services/mata-kuliah.service';
import { StatusComponent } from '../../../components/status';
import { ActionComponent } from '../../../components/action';
import { ModalsMataKuliahComponent } from '../../../components/modals/mata-kuliah/mata-kuliah.component';

@Component({
  selector: 'app-mata-pelajaran',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsMataKuliahComponent, StatusComponent, ActionComponent],
  templateUrl: './mata-pelajaran.component.html',
  styleUrl: './mata-pelajaran.component.css',
})
export class MataPelajaranComponent {
  showModal = false;
  data: mataKuliah[] = [];
  searchTerm = '';
  selectedKurikulum = '';
  kurikulumList: any[] = [];

  constructor(
    private mkService: mataKuliahService,
    private cdr: ChangeDetectorRef,
  ) {}

  load() {
    this.mkService.getAll().subscribe((data: mataKuliah[]) => {
      this.data = data;
      this.searchTerm = '';
      this.selectedKurikulum = '';
      this.cdr.detectChanges();
    });
    this.mkService.getKurikulumList().subscribe((data: any[]) => {
      this.kurikulumList = data;
      this.cdr.detectChanges();
    });
  }

  onSearch() {
    this.mkService.search(this.searchTerm, this.selectedKurikulum).subscribe((data: mataKuliah[]) => {
      this.data = data;
      this.cdr.detectChanges();
    });
  }

  ngOnInit(): void {
    this.load();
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

  getKurikulumName(id?: string | number) {
    const kid = Number(id);
    return this.kurikulumList.find((k) => k.id === kid)?.kode ?? '-';
  }
}
