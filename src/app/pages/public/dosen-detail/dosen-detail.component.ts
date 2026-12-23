import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { dosenService } from '../../../services/dosen.service';
import { dosen } from '../../../models/dosen.model';

@Component({
  selector: 'app-dosen-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dosen-detail.component.html',
  styleUrls: ['./dosen-detail.component.css'],
})
export class DosenDetailComponent implements OnInit {
  id!: number;
  dosen: dosen | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private dosenService: dosenService,
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadDosen();
  }

  loadDosen() {
    this.loading = true;
    this.dosenService.getAll().subscribe({
      next: (data) => {
        this.dosen = data.find((d) => d.id === this.id) || null;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  isOnline(d: any): boolean {
    return !!d && d.isActive;
  }

  getJenjangIcon(jenjang: string): string {
    return jenjang ? jenjang.charAt(0).toUpperCase() : '?';
  }
}
