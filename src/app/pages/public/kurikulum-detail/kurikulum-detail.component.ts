import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Course } from '../kurikulum/kurikulum.component';

import { kurikulumService } from '../../../services/kurikulum.service';
import { mataKuliahService } from '../../../services/mata-kuliah.service';
import { SafeUrlPipe } from '../../../pipes/safe-url.pipe';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-kurikulum-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, SafeUrlPipe],
  templateUrl: './kurikulum-detail.component.html',
  styleUrls: ['./kurikulum-detail.component.css'],
})
export class KurikulumDetailComponent implements OnInit {
  course: Course | any;
  prodiName: string = '';
  isDownloading: boolean = false;
  isLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private kService: kurikulumService,
    private mkService: mataKuliahService,
  ) {}

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('code');

    if (code) {
      this.findCourse(code);
    }
  }

  findCourse(code: string) {
    this.isLoading = true;
    this.mkService.getByKode(code).subscribe({
      next: (mk: any) => {
        this.course = {
          code: mk.kode,
          name: mk.nama,
          sksTeori: mk.sks_teori,
          sksPraktek: mk.sks_praktikum,
          jam: mk.jam,
          type: mk.jenis,
          description: 'Data belum di isi',
          pdfUrl: null,
        };
        this.prodiName = mk.kode_kurikulum || 'Data belum di isi';
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching course detail', err);
        this.router.navigate(['/kurikulum']);
      },
    });
  }

  handleDownload(url: string) {
    if (!url || this.isDownloading) return;
    this.isDownloading = true;

    // Trigger download via api (inline=false)
    const downloadUrl = url.replace('inline=true', 'inline=false');
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = url.split('/').pop() || 'kurikulum.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      this.isDownloading = false;
    }, 2000);
  }

  openPdf(url: string) {
    if (!url) return;
    window.open(url, '_blank');
  }
}
