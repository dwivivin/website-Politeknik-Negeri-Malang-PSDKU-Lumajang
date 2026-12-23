import { KnowledgeSource } from '../models/chatbot.model';

export const KNOWLEDGE_BASE: KnowledgeSource[] = [
  // Data dari visi-misi.component.ts
  {
    keywords: ['visi', 'misi', 'tujuan', 'sasaran'],
    response:
      'Visi: Menjadi Lembaga Pendidikan Tinggi Vokasi yang Unggul dalam Persaingan Global. Misi kami meliputi penyelenggaraan pendidikan vokasi yang inovatif, penelitian terapan, dan pengabdian masyarakat.',
  },

  // Data dari prodi-page.component.ts
  {
    keywords: ['prodi', 'jurusan', 'program studi', 'kuliah apa saja'],
    response:
      'Polinema PSDKU Lumajang memiliki beberapa program studi, yaitu: D-III Teknologi Informasi, D-III Teknik Sipil, D-IV Teknik Rekayasa Otomotif, dan D-III Akuntansi.',
  },

  // Data dari ukm-page.component.ts - Informasi Umum UKM
  {
    keywords: ['ukm', 'organisasi', 'ekstrakurikuler', 'kegiatan mahasiswa'],
    response:
      'Terdapat berbagai organisasi mahasiswa di sini, seperti BEM, HMTI (Teknologi Informasi), HMS (Sipil), HIMA AK (Akuntansi), HMTRO (Otomotif), MAPALA, dan UKM Wirausaha.',
  },

  // Data Spesifik UKM (Contoh penambahan detail)
  {
    keywords: ['bem', 'badan eksekutif mahasiswa'],
    response:
      'BEM merupakan organisasi mahasiswa tertinggi di tingkat institusi yang menghubungkan mahasiswa dengan pihak akademik serta mengadakan berbagai acara kemahasiswaan.',
  },
  {
    keywords: ['hmti', 'himpunan mahasiswa teknologi informasi'],
    response:
      'HMTI berfokus pada pengembangan ilmu teknologi dan komputer, seperti pelatihan programming, webinar teknologi, dan lomba IT.',
  },

  // Data dari tentang-kami.component.ts
  {
    keywords: ['direktur', 'pimpinan', 'nama direktur', 'kepala kampus'],
    response: 'Direktur Polinema PSDKU Lumajang saat ini adalah Gunawan Budiprasetyo, S.T., M.MT., Ph.D.',
  },

  // Data dari pmb.component.ts (Meskipun masih kosong di file, kita siapkan slotnya)
  {
    keywords: ['daftar', 'pmb', 'masuk polinema', 'pendaftaran'],
    response:
      'Untuk informasi lengkap mengenai pendaftaran mahasiswa baru (PMB), silakan kunjungi halaman PMB pada website kami.',
  },

  // Salam penutup/pembuka umum
  {
    keywords: ['halo', 'hai', 'pagi', 'siang', 'tanya'],
    response:
      'Halo! Saya asisten chatbot Polinema Lumajang. Silakan tanya mengenai Visi-Misi, Program Studi, UKM, atau pimpinan kampus kami.',
  },
];
