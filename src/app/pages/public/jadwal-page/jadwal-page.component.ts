import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { JadwalService, ProdiScheduleData } from '../../../services/jadwal.service';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';

@Component({
  selector: 'app-jadwal-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, HeroSectionComponent],
  templateUrl: './jadwal-page.component.html',
  styleUrls: ['./jadwal-page.component.css'],
})
export class JadwalPageComponent implements OnInit {
  searchQuery = '';
  prodiList: ProdiScheduleData[] = [];

  constructor(private jadwalService: JadwalService) {}

  ngOnInit() {
    this.prodiList = this.jadwalService.getAllProdi();
  }

  get filteredProdi() {
    if (!this.searchQuery) return this.prodiList;
    const query = this.searchQuery.toLowerCase();
    return this.prodiList.filter(
      (p) => p.name?.toLowerCase().includes(query) || p.fullName.toLowerCase().includes(query),
    );
  }
}
