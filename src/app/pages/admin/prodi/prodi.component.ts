import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { prodi } from '../../../models/prodi.model';
import { prodiService } from '../../../services/prodi.service';
import { StatusComponent } from '../../../components/status';
import { ActionComponent } from '../../../components/action';
import { ModalsProdiComponent } from '../../../components/modals/prodi/prodi.component';

@Component({
  selector: 'app-prodi',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsProdiComponent, StatusComponent, ActionComponent],
  templateUrl: './prodi.component.html',
  styleUrl: './prodi.component.css',
})
export class ProdiComponent {
  showModal = false;
  data: prodi[] = [];
  searchTerm = '';
  constructor(
    private prodiService: prodiService,
    private cdr: ChangeDetectorRef,
  ) {}

  load() {
    this.prodiService.getAll().subscribe((data) => {
      this.data = data;
      this.searchTerm = '';
      this.cdr.detectChanges();
    });
  }

  onSearch() {
    this.prodiService.search(this.searchTerm).subscribe((data: prodi[]) => {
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
}
