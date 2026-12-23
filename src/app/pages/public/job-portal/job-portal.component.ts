import { Component, OnInit } from '@angular/core'; // Tambahkan OnInit
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';

interface JobPost {
  id: number;
  title: string;
  company: string;
  type: 'Full Time' | 'Internship' | 'Part Time';
  image: string;
  instagramUrl: string;
  postedDate: string;
}

@Component({
  selector: 'app-job-portal',
  standalone: true,
  imports: [CommonModule, FormsModule, HeroSectionComponent],
  templateUrl: './job-portal.component.html',
  styleUrls: ['./job-portal.component.css'],
})
export class JobPortalComponent implements OnInit {
  // Tambahkan implements OnInit
  searchTerm: string = '';
  selectedCategory: string = 'All';
  selectedJob: JobPost | null = null;

  // Data asli
  jobs: JobPost[] = [
    {
      id: 1,
      title: 'UI/UX Designer Intern',
      company: 'GoTo Financial',
      type: 'Internship',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600&auto=format&fit=crop',
      instagramUrl: 'https://instagram.com',
      postedDate: '2 Hari lalu',
    },
    {
      id: 2,
      title: 'Junior Frontend Dev',
      company: 'Tokopedia',
      type: 'Full Time',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop',
      instagramUrl: 'https://instagram.com',
      postedDate: '5 Hari lalu',
    },
    {
      id: 3,
      title: 'Social Media Admin',
      company: 'Kopi Kenangan',
      type: 'Part Time',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600&auto=format&fit=crop',
      instagramUrl: 'https://instagram.com',
      postedDate: '1 Minggu lalu',
    },
    {
      id: 4,
      title: 'Marketing Staff',
      company: 'Shopee Indonesia',
      type: 'Full Time',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=600&auto=format&fit=crop',
      instagramUrl: 'https://instagram.com',
      postedDate: 'Baru Saja',
    },
  ];

  // Variabel untuk menampung hasil filter
  filteredJobs: JobPost[] = [];

  ngOnInit() {
    // Inisialisasi data filter saat pertama kali halaman dimuat
    this.applyFilter();
  }

  // Fungsi Filter yang dipanggil dari HTML
  applyFilter() {
    this.filteredJobs = this.jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesCategory = this.selectedCategory === 'All' || job.type === this.selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }

  openDetail(job: JobPost) {
    this.selectedJob = job;
    document.body.style.overflow = 'hidden';
  }

  closeDetail() {
    this.selectedJob = null;
    document.body.style.overflow = 'auto';
  }

  getBadgeColor(type: string): string {
    switch (type) {
      case 'Full Time':
        return 'bg-[#051D47] text-white';
      case 'Internship':
        return 'bg-[#FF7F11] text-white';
      case 'Part Time':
        return 'bg-teal-500 text-white'; // Tambahan warna untuk Part Time
      default:
        return 'bg-gray-200 text-gray-700';
    }
  }
}
