import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FilterDosenPipe } from '../../../pipes/filter-dosen.pipe';
import { dosenService } from '../../../services/dosen.service';
import { dosen } from '../../../models/dosen.model';

@Component({
  selector: 'app-data-dosen',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, FilterDosenPipe, RouterModule],
  templateUrl: './data-dosen.component.html',
  styleUrls: ['./data-dosen.component.css'],
})
export class DataDosenComponent implements OnInit {
  dosenList: dosen[] = [];
  loading = true;
  error = '';

  searchKeyword: string = '';
  selectedProdi: string = '';

  constructor(private dosenService: dosenService) {}

  ngOnInit(): void {
    this.loadDosen();
  }

  loadDosen() {
    this.loading = true;
    this.dosenService.getAll().subscribe({
      next: (data) => {
        this.dosenList = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.error = 'Gagal memuat data dosen';
      },
    });
  }

  isOnline(d: any): boolean {
    return !!d && d.isActive;
  }
}
