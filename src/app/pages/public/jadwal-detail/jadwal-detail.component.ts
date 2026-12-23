import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser'; // [1] Import Title Service
import { JadwalService, ProdiScheduleData } from '../../../services/jadwal.service';

@Component({
  selector: 'app-jadwal-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './jadwal-detail.component.html',
  styleUrls: ['./jadwal-detail.component.css'],
})
export class JadwalDetailComponent implements OnInit {
  prodi: ProdiScheduleData | null = null;
  activeKelas = '';
  searchQuery = '';
  isDropdownOpen = false;
  days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
  timeSlots = ['07:00 - 08:40', '08:40 - 10:20', '10:30 - 12:10', '13:00 - 14:40', '14:40 - 16:20', '16:30 - 18:10'];
  currentDay = '';
  currentTime = '';

  constructor(
    private route: ActivatedRoute,
    private jadwalService: JadwalService,
    private titleService: Title, // [2] Inject Title Service
  ) {}

  ngOnInit() {
    const now = new Date();
    const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    this.currentDay = dayNames[now.getDay()];
    this.currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    this.route.params.subscribe((params) => {
      this.prodi = this.jadwalService.getProdiById(params['id']) || null;
      if (this.prodi?.kelasSchedules.length) {
        this.activeKelas = this.prodi.kelasSchedules[0].kelas;
      }
      // Set judul awal default saat halaman dibuka
      if (this.prodi) {
        this.titleService.setTitle(`Jadwal Kuliah - ${this.prodi.fullName}`);
      }
    });
  }

  // [3] Helper untuk singkatan Prodi
  getProdiAbbreviation(fullName: string): string {
    const name = fullName.toLowerCase();
    if (name.includes('teknologi informasi')) return 'TI';
    if (name.includes('teknologi rekayasa otomotif') || name.includes('otomotif')) return 'TRO';
    if (name.includes('teknik sipil')) return 'TS';
    if (name.includes('akuntansi')) return 'AK';
    return 'Prodi'; // Default jika tidak cocok
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  selectKelas(kelas: string) {
    this.activeKelas = kelas;
    this.isDropdownOpen = false;
  }

  isCurrentSlot(day: string, timeSlot: string): boolean {
    if (day !== this.currentDay) return false;
    const [start, end] = timeSlot.split(' - ');
    return this.currentTime >= start && this.currentTime <= end;
  }

  // [4] Fungsi Print yang Dimodifikasi
  printJadwal() {
    if (!this.prodi) return;

    // 1. Simpan judul asli halaman agar bisa dikembalikan nanti
    const originalTitle = this.titleService.getTitle();

    // 2. Buat nama file dinamis sesuai format:
    // "Jadwal Perkuliahan Kelas +Semester +Prodi +TA"
    const prodiAbbr = this.getProdiAbbreviation(this.prodi.fullName);

    // Catatan: Karakter '/' pada Tahun Akademik (misal 2025/2026) akan otomatis
    // diubah oleh browser menjadi '_' atau '-' karena tidak valid untuk nama file.
    const dynamicTitle = `Jadwal Perkuliahan ${this.activeKelas} ${this.prodi.semester} ${prodiAbbr} ${this.prodi.tahunAkademik}`;

    // 3. Set judul halaman baru
    this.titleService.setTitle(dynamicTitle);

    // 4. Lakukan Print
    // Timeout kecil memastikan browser merender perubahan title sebelum dialog muncul
    setTimeout(() => {
      window.print();

      // 5. Kembalikan ke judul asli setelah dialog print muncul/selesai
      // Kita beri delay agak lama (misal 2 detik) karena di beberapa browser
      // jika langsung diubah, nama filenya ikut kembali ke original.
      setTimeout(() => {
        this.titleService.setTitle(originalTitle);
      }, 2000);
    }, 100);
  }

  get activeSchedule() {
    return this.prodi?.kelasSchedules.find((k) => k.kelas === this.activeKelas);
  }

  get filteredJadwal() {
    if (!this.activeSchedule) return [];
    if (!this.searchQuery) return this.activeSchedule.jadwal;
    const q = this.searchQuery.toLowerCase();
    return this.activeSchedule.jadwal.filter(
      (j) => j.mataKuliah.toLowerCase().includes(q) || j.dosen.toLowerCase().includes(q),
    );
  }

  getScheduleForDayAndTime(day: string, timeSlot: string) {
    const [start] = timeSlot.split(' - ');
    return this.filteredJadwal.find((j) => j.hari === day && j.jamMulai === start);
  }

  getDaySchedule(day: string) {
    return this.filteredJadwal.filter((j) => j.hari === day);
  }
}
