import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Jurnal } from '../../../models/jurnal.model';
import { JurnalService } from '../../../services/jurnal.service';
import { ModalsJurnalComponent } from '../../../components/modals/jurnal/jurnal.component';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-jurnal',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsJurnalComponent],
  templateUrl: './jurnal.component.html',
  styleUrl: './jurnal.component.css',
})
export class JurnalComponent implements OnInit {
  data: Jurnal[] = [];
  searchTerm = '';
  showModal = false;
  modalMode: 'create' | 'update' = 'create';
  selectedJurnal: Jurnal | null = null;

  constructor(
    private jurnalService: JurnalService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.jurnalService.getAll().subscribe((res) => {
      this.data = res;
      this.cdr.detectChanges();
    });
  }

  openAddModal() {
    this.modalMode = 'create';
    this.selectedJurnal = null;
    this.showModal = true;
  }

  openEditModal(item: Jurnal) {
    this.modalMode = 'update';
    this.selectedJurnal = item;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.selectedJurnal = null;
  }

  delete(id?: number) {
    if (!id) return;
    if (confirm('Apakah Anda yakin ingin menghapus jurnal ini?')) {
      this.jurnalService.delete(id).subscribe(() => {
        this.load();
        this.cdr.detectChanges();
      });
    }
  }

  get filteredData() {
    return this.data.filter((item) => item.judul.toLowerCase().includes(this.searchTerm.toLowerCase()));
  }
}
