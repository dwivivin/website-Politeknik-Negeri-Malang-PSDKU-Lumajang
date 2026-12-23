import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AppComponent } from '../../../app.component';
import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';
import { kurikulumService } from '../../../services/kurikulum.service';
import { mataKuliahService } from '../../../services/mata-kuliah.service';
import { kurikulum } from '../../../models/kurikulum.model';

export interface CourseSkill {
  name: string;
  description?: string;
  videoUrl?: string;
}

export interface Course {
  code: string;
  name: string;
  sksTeori: number;
  sksPraktek: number;
  type: 'Wajib' | 'Pilihan';
  description?: string;
  skills?: CourseSkill[];
  rpsPages?: string[];
  pdfUrl?: string;
}

export interface Semester {
  level: number;
  totalSks: number;
  courses: Course[];
}

export interface StudyProgram {
  id: string;
  name: string;
  degree: string;
  totalSksLulus: number;
  description: string;
  bebanSemester: number;
  semesters: Semester[];
}

export const STUDY_PROGRAMS: StudyProgram[] = [
  {
    id: 'd3-ti',
    name: 'Teknologi Informasi',
    bebanSemester: 6,
    degree: 'D-III',
    totalSksLulus: 110,
    description:
      'Menghasilkan tenaga ahli madya yang kompeten dalam pengembangan perangkat lunak dan manajemen sistem informasi.',
    semesters: [
      {
        level: 1,
        totalSks: 20,
        courses: [
          {
            code: 'MKK101',
            name: 'Algoritma & Pemrograman',
            sksTeori: 2,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'MKK102',
            name: 'Konsep Teknologi Informasi',
            sksTeori: 2,
            sksPraktek: 1,
            type: 'Wajib',
          },
          {
            code: 'MKU101',
            name: 'Pendidikan Agama',
            sksTeori: 2,
            sksPraktek: 0,
            type: 'Wajib',
          },
          {
            code: 'MKK103',
            name: 'Sistem Operasi',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'MKK104',
            name: 'Basis Data Dasar',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 2,
        totalSks: 21,
        courses: [
          {
            code: 'MKK201',
            name: 'Pemrograman Web Dasar',
            sksTeori: 2,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'MKK202',
            name: 'Struktur Data',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'MKK203',
            name: 'Jaringan Komputer',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
            description:
              'Mempelajari konsep dasar infrastruktur jaringan, topologi, hingga penghitungan dan pembagian subnetting secara presisi untuk efisiensi alokasi IP.',
            skills: [
              { name: 'Subnetting' },
              { name: 'Cisco Packet Tracer' },
              { name: 'Routing' },
              { name: 'MikroTik' },
            ],
            rpsPages: ['/assets/rps/jaringan-1.avif', '/assets/rps/jaringan-2.avif'],
            pdfUrl: '/assets/pdf/rps-jaringan-komputer.pdf',
          },
          {
            code: 'MKU201',
            name: 'Bahasa Inggris I',
            sksTeori: 1,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'MKU202',
            name: 'Pendidikan Kewarganegaraan',
            sksTeori: 2,
            sksPraktek: 1,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 3,
        totalSks: 20,
        courses: [
          {
            code: 'MKK301',
            name: 'Pemrograman Web Lanjut',
            sksTeori: 2,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'MKK302',
            name: 'Pemrograman Berorientasi Objek',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'MKK303',
            name: 'Desain Antarmuka (UI/UX)',
            sksTeori: 1,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'MKK304',
            name: 'Rekayasa Perangkat Lunak',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'MKK305',
            name: 'Pemrograman Mobile',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
            description:
              'Mengembangkan aplikasi perangkat bergerak yang responsif dan performan, mencakup siklus hidup aplikasi, integrasi API, serta manajemen state menggunakan framework modern.',
            // Ubah bagian skills ini menjadi array of object
            skills: [
              {
                name: 'Flutter',
                description:
                  'Membangun antarmuka aplikasi mobile yang responsif dan memukau menggunakan widget dengan fitur Hot Reload.',
                videoUrl: 'assets/videos/skills/flutter-action.mp4', // Ganti dengan path video/gif hasil AI nanti
              },
              {
                name: 'Dart',
                description:
                  'Menguasai paradigma OOP dan eksekusi logika asinkronus untuk performa aplikasi tingkat tinggi.',
                videoUrl: 'assets/videos/skills/dart-coding.mp4',
              },
              {
                name: 'Firebase Integration',
                description:
                  'Mengimplementasikan database NoSQL real-time, autentikasi pengguna, dan cloud storage secara langsung ke aplikasi.',
                videoUrl: 'assets/videos/skills/firebase-sync.mp4',
              },
              {
                name: 'REST API',
                description:
                  'Melakukan request dan response data secara efisien menggunakan HTTP client untuk menghubungkan aplikasi dengan server.',
                videoUrl: 'assets/videos/skills/rest-api.mp4',
              },
              {
                name: 'UI/UX Design',
                description:
                  'Menerapkan prinsip desain antarmuka dan pengalaman pengguna yang intuitif sebelum tahap implementasi kode.',
                videoUrl: 'assets/videos/skills/ui-ux-design.mp4',
              },
            ],
            rpsPages: ['/assets/RPS/pemrograman-mobile/rps-mobile-1.avif'],
            pdfUrl: '/assets/RPS/pemrograman-mobile/RPS-pemrograman-mobile.pdf',
          },
        ],
      },
      {
        level: 4,
        totalSks: 20,
        courses: [
          {
            code: 'MKK401',
            name: 'Pemrograman Perangkat Bergerak',
            sksTeori: 2,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'MKK402',
            name: 'Jaringan Komputer Lanjut',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'MKK403',
            name: 'Internet of Things (IoT)',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'MKK404',
            name: 'Metodologi Penelitian',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 5,
        totalSks: 21,
        courses: [
          {
            code: 'MKK501',
            name: 'Praktik Kerja Lapangan (PKL)',
            sksTeori: 0,
            sksPraktek: 15,
            type: 'Wajib',
          },
          {
            code: 'MKU501',
            name: 'Etika Profesi',
            sksTeori: 2,
            sksPraktek: 1,
            type: 'Wajib',
          },
          {
            code: 'MKU502',
            name: 'Technopreneurship',
            sksTeori: 1,
            sksPraktek: 2,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 6,
        totalSks: 8,
        courses: [
          {
            code: 'MKK601',
            name: 'Tugas Akhir',
            sksTeori: 0,
            sksPraktek: 8,
            type: 'Wajib',
          },
        ],
      },
    ],
  },
  {
    id: 'd4-tro',
    name: 'Teknologi Rekayasa Otomotif',
    bebanSemester: 8,
    degree: 'D-IV',
    totalSksLulus: 144,
    description: 'Menghasilkan sarjana terapan yang unggul dalam teknologi otomotif modern dan manajerial bengkel.',
    semesters: [
      {
        level: 1,
        totalSks: 19,
        courses: [
          {
            code: 'TRO101',
            name: 'Fisika Terapan',
            sksTeori: 2,
            sksPraktek: 1,
            type: 'Wajib',
          },
          {
            code: 'TRO102',
            name: 'Matematika Teknik',
            sksTeori: 2,
            sksPraktek: 0,
            type: 'Wajib',
          },
          {
            code: 'TRO103',
            name: 'Gambar Teknik Otomotif',
            sksTeori: 1,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TRO104',
            name: 'Teknologi Motor Bakar',
            sksTeori: 2,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'TRO105',
            name: 'Kesehatan & Keselamatan Kerja (K3)',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 2,
        totalSks: 20,
        courses: [
          {
            code: 'TRO201',
            name: 'Kelistrikan Otomotif',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TRO202',
            name: 'Sistem Chasis Kendaraan',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TRO203',
            name: 'Termodinamika Terapan',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'TRO204',
            name: 'Material Teknik',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'MKU201',
            name: 'Bahasa Indonesia',
            sksTeori: 2,
            sksPraktek: 0,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 3,
        totalSks: 20,
        courses: [
          {
            code: 'TRO301',
            name: 'Sistem Pemindah Tenaga (Transmisi)',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TRO302',
            name: 'Engine Management System',
            sksTeori: 2,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'TRO303',
            name: 'Elemen Mesin',
            sksTeori: 3,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'MKU301',
            name: 'Bahasa Inggris Teknik',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 4,
        totalSks: 20,
        courses: [
          {
            code: 'TRO401',
            name: 'Sensor dan Aktuator Otomotif',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TRO402',
            name: 'Sistem Suspensi dan Kemudi',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TRO403',
            name: 'CAD/CAM Otomotif',
            sksTeori: 1,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'TRO404',
            name: 'Metodologi Penelitian Terapan',
            sksTeori: 3,
            sksPraktek: 2,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 5,
        totalSks: 19,
        courses: [
          {
            code: 'TRO501',
            name: 'Teknologi Kendaraan Listrik (EV)',
            sksTeori: 2,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'TRO502',
            name: 'Diagnosis Kerusakan Kendaraan',
            sksTeori: 1,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'TRO503',
            name: 'Manajemen Bengkel Otomotif',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'MKU501',
            name: 'Pendidikan Kewarganegaraan',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 6,
        totalSks: 20,
        courses: [
          {
            code: 'TRO601',
            name: 'Praktek Uji Performa Kendaraan',
            sksTeori: 2,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'TRO602',
            name: 'Dasar Kendaraan Otonom',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TRO603',
            name: 'Kewirausahaan Otomotif',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'TRO604',
            name: 'Statistik Terapan',
            sksTeori: 3,
            sksPraktek: 2,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 7,
        totalSks: 20,
        courses: [
          {
            code: 'TRO701',
            name: 'Praktek Kerja Industri (Program MBKM)',
            sksTeori: 0,
            sksPraktek: 20,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 8,
        totalSks: 6,
        courses: [
          {
            code: 'TRO801',
            name: 'Skripsi Terapan',
            sksTeori: 0,
            sksPraktek: 6,
            type: 'Wajib',
          },
        ],
      },
    ],
  },
  {
    id: 'd3-sipil',
    name: 'Teknologi Sipil',
    bebanSemester: 6,
    degree: 'D-III',
    totalSksLulus: 115,
    description: 'Fokus pada kompetensi konstruksi bangunan sipil, pengukuran tanah, dan estimasi biaya.',
    semesters: [
      {
        level: 1,
        totalSks: 20,
        courses: [
          {
            code: 'TSP101',
            name: 'Mekanika Rekayasa',
            sksTeori: 3,
            sksPraktek: 0,
            type: 'Wajib',
          },
          {
            code: 'TSP102',
            name: 'Ilmu Ukur Tanah',
            sksTeori: 1,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'TSP103',
            name: 'Menggambar Rekayasa',
            sksTeori: 1,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'TSP104',
            name: 'Bahan Bangunan',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TSP105',
            name: 'Matematika Terapan',
            sksTeori: 2,
            sksPraktek: 0,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 2,
        totalSks: 20,
        courses: [
          {
            code: 'TSP201',
            name: 'Mekanika Tanah',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TSP202',
            name: 'Konstruksi Beton I',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TSP203',
            name: 'Struktur Kayu',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'TSP204',
            name: 'K3 Konstruksi',
            sksTeori: 2,
            sksPraktek: 1,
            type: 'Wajib',
          },
          {
            code: 'MKU201',
            name: 'Bahasa Indonesia',
            sksTeori: 2,
            sksPraktek: 1,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 3,
        totalSks: 21,
        courses: [
          {
            code: 'TSP301',
            name: 'Analisis Struktur',
            sksTeori: 3,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'TSP302',
            name: 'Konstruksi Baja',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TSP303',
            name: 'Rencana Anggaran Biaya (RAB)',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TSP304',
            name: 'Hidrolika',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'MKU301',
            name: 'Pendidikan Agama',
            sksTeori: 2,
            sksPraktek: 0,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 4,
        totalSks: 21,
        courses: [
          {
            code: 'TSP401',
            name: 'Konstruksi Jalan Raya',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'TSP402',
            name: 'Sistem Drainase',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'TSP403',
            name: 'Aplikasi Komputer Sipil',
            sksTeori: 1,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'TSP404',
            name: 'Pemindahan Tanah Mekanis',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'MKU401',
            name: 'Kewarganegaraan',
            sksTeori: 2,
            sksPraktek: 1,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 5,
        totalSks: 20,
        courses: [
          {
            code: 'TSP501',
            name: 'Praktek Kerja Lapangan (PKL)',
            sksTeori: 0,
            sksPraktek: 15,
            type: 'Wajib',
          },
          {
            code: 'TSP502',
            name: 'Etika Profesi Konstruksi',
            sksTeori: 2,
            sksPraktek: 0,
            type: 'Wajib',
          },
          {
            code: 'TSP503',
            name: 'Manajemen Proyek Konstruksi',
            sksTeori: 2,
            sksPraktek: 1,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 6,
        totalSks: 13,
        courses: [
          {
            code: 'TSP601',
            name: 'Tugas Akhir',
            sksTeori: 0,
            sksPraktek: 9,
            type: 'Wajib',
          },
          {
            code: 'TSP602',
            name: 'Kewirausahaan Konstruksi',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
        ],
      },
    ],
  },
  {
    id: 'd3-akuntansi',
    name: 'Akuntansi',
    bebanSemester: 6,
    degree: 'D-III',
    totalSksLulus: 112,
    description:
      'Menghasilkan tenaga ahli madya yang profesional dalam penyusunan laporan keuangan, perpajakan, dan auditing berbasis teknologi informasi.',
    semesters: [
      {
        level: 1,
        totalSks: 20,
        courses: [
          {
            code: 'AKT101',
            name: 'Pengantar Akuntansi I',
            sksTeori: 2,
            sksPraktek: 4,
            type: 'Wajib',
            description:
              'Mata kuliah ini mempelajari dasar-dasar pencatatan transaksi keuangan hingga penyusunan laporan laba rugi untuk perusahaan jasa dan dagang.',
            skills: [
              { name: 'Jurnal Umum' },
              { name: 'Buku Besar' },
              { name: 'Neraca Lajur' },
              { name: 'Laporan Keuangan' },
            ],
            rpsPages: ['/assets/rps/akuntansi-1.avif', '/assets/rps/akuntansi-2.avif'],
            pdfUrl: '/assets/pdf/rps-pengantar-akuntansi.pdf',
          },
          {
            code: 'AKT102',
            name: 'Matematika Ekonomi',
            sksTeori: 2,
            sksPraktek: 0,
            type: 'Wajib',
          },
          {
            code: 'MKU101',
            name: 'Pendidikan Agama',
            sksTeori: 2,
            sksPraktek: 0,
            type: 'Wajib',
          },
          {
            code: 'AKT103',
            name: 'Pengantar Bisnis & Manajemen',
            sksTeori: 2,
            sksPraktek: 0,
            type: 'Wajib',
          },
          {
            code: 'AKT104',
            name: 'Aplikasi Komputer Perkantoran',
            sksTeori: 1,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'MKU102',
            name: 'Bahasa Indonesia',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 2,
        totalSks: 22,
        courses: [
          {
            code: 'AKT201',
            name: 'Pengantar Akuntansi II',
            sksTeori: 2,
            sksPraktek: 4,
            type: 'Wajib',
          },
          {
            code: 'AKT202',
            name: 'Perpajakan I',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'AKT203',
            name: 'Statistik Bisnis',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'AKT204',
            name: 'Hukum Bisnis',
            sksTeori: 3,
            sksPraktek: 0,
            type: 'Wajib',
          },
          {
            code: 'AKT205',
            name: 'Praktikum Komputer Akuntansi I',
            sksTeori: 0,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'MKU201',
            name: 'Bahasa Inggris I',
            sksTeori: 1,
            sksPraktek: 1,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 3,
        totalSks: 21,
        courses: [
          {
            code: 'AKT301',
            name: 'Akuntansi Keuangan Menengah I',
            sksTeori: 3,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'AKT302',
            name: 'Perpajakan II',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'AKT303',
            name: 'Sistem Informasi Akuntansi',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
          {
            code: 'AKT304',
            name: 'Akuntansi Biaya',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'MKU301',
            name: 'Kewirausahaan',
            sksTeori: 1,
            sksPraktek: 1,
            type: 'Pilihan',
          },
        ],
      },
      {
        level: 4,
        totalSks: 20,
        courses: [
          {
            code: 'AKT401',
            name: 'Akuntansi Keuangan Menengah II',
            sksTeori: 3,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'AKT402',
            name: 'Pengantar Auditing',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'AKT403',
            name: 'Akuntansi Sektor Publik',
            sksTeori: 2,
            sksPraktek: 3,
            type: 'Wajib',
          },
          {
            code: 'AKT404',
            name: 'Analisis Laporan Keuangan',
            sksTeori: 2,
            sksPraktek: 2,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 5,
        totalSks: 21,
        courses: [
          {
            code: 'AKT501',
            name: 'Praktek Kerja Lapangan (PKL)',
            sksTeori: 0,
            sksPraktek: 15,
            type: 'Wajib',
          },
          {
            code: 'AKT502',
            name: 'Etika Profesi Akuntan',
            sksTeori: 3,
            sksPraktek: 0,
            type: 'Wajib',
          },
          {
            code: 'AKT503',
            name: 'Metodologi Penelitian',
            sksTeori: 2,
            sksPraktek: 1,
            type: 'Wajib',
          },
        ],
      },
      {
        level: 6,
        totalSks: 8,
        courses: [
          {
            code: 'AKT601',
            name: 'Tugas Akhir',
            sksTeori: 0,
            sksPraktek: 8,
            type: 'Wajib',
          },
        ],
      },
    ],
  },
];

@Component({
  selector: 'app-kurikulum',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroSectionComponent],
  templateUrl: './kurikulum.component.html',
  styles: [],
})
export class KurikulumComponent implements OnInit {
  studyPrograms: StudyProgram[] = [];
  selectedProdi: StudyProgram | null = null;
  isDropdownOpen: boolean = false;
  isLoading: boolean = true;

  constructor(
    private router: Router,
    private kService: kurikulumService,
    private mkService: mataKuliahService,
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.isLoading = true;
    this.kService.getAllProdi().subscribe({
      next: (prodis: any[]) => {
        this.mkService.getAllGuest().subscribe({
          next: (mataKuliahs: any[]) => {
            this.studyPrograms = prodis.map((p) => {
              const semesters: Semester[] = [];
              const jenjang = p.jenjang?.toUpperCase() || '';
              const isD4 = jenjang.includes('D4') || jenjang.includes('D-IV') || jenjang.includes('DIV');
              const isD3 = jenjang.includes('D3') || jenjang.includes('D-III') || jenjang.includes('DIII');
              const maxSemester = isD4 ? 8 : isD3 ? 6 : 4;

              const i = 1;
              {
                const coursesInSemester = mataKuliahs
                  .filter((mk) => mk.id_prodi === p.id)
                  .map((mk) => ({
                    code: mk.kode,
                    name: mk.nama,
                    sksTeori: mk.sks_teori,
                    sksPraktek: mk.sks_praktikum,
                    type: mk.jenis as any,
                    description: 'Data belum di isi',
                  }));

                semesters.push({
                  level: i,
                  totalSks: coursesInSemester.reduce((acc, curr) => acc + curr.sksTeori + curr.sksPraktek, 0),
                  courses: coursesInSemester,
                });
              }

              return {
                id: p.id.toString(),
                name: p.nama,
                degree: p.jenjang,
                totalSksLulus: semesters.reduce((acc, curr) => acc + curr.totalSks, 0),
                description: p.deskripsi || 'Data prodi belum di isi',
                bebanSemester: 1,
                semesters: semesters,
              };
            });

            if (this.studyPrograms.length > 0) {
              this.selectedProdi = this.studyPrograms[0];
            }
            this.isLoading = false;
          },
          error: (err) => {
            console.error('Error fetching mata kuliah', err);
            this.isLoading = false;
          },
        });
      },
      error: (err) => {
        console.error('Error fetching prodi', err);
        this.isLoading = false;
      },
    });
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  selectProdi(prodi: StudyProgram) {
    this.selectedProdi = prodi;
    this.isDropdownOpen = false;
    setTimeout(() => {
      const element = document.getElementById('curriculum-content');
      if (element && AppComponent.lenisInstance) {
        AppComponent.lenisInstance.scrollTo(element, {
          duration: 1.5,
          offset: -100,
        });
      }
    }, 50);
  }

  getInitial(name: string): string {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  }

  goToDetail(courseCode: string) {
    this.router.navigate(['/kurikulum', courseCode]);
  }
}
