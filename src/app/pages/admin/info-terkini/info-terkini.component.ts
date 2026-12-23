import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalsInfoTerkiniComponent } from '../../../components/modals/info-terkini/info-terkini.component';
import { StatusComponent } from '../../../components/status';
import { ActionComponent } from '../../../components/action';
import { infoTerkini } from '../../../models/infoTerkini.model';
import { infoTerkiniService } from '../../../services/infoTerkini.service';

@Component({
  selector: 'app-info-terkini',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsInfoTerkiniComponent, StatusComponent, ActionComponent],
  templateUrl: './info-terkini.component.html',
  styleUrl: './info-terkini.component.css',
})
export class InfoTerkiniComponent implements OnInit {
  showModal = false;
  data: infoTerkini[] = [];
  searchTerm = '';

  constructor(
    private service: infoTerkiniService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.getAll().subscribe((data) => {
      this.data = data;
      this.searchTerm = '';
      this.cdr.detectChanges();
    });
  }

  onSearch() {
    this.service.search(this.searchTerm).subscribe((data) => (this.data = data));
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
