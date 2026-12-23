import { environment } from '../../../../environments/environment';
import { sarpras } from '../../../models/sarpras.model';

export type SarprasKey = 'akademik' | 'non-akademik';

export interface Facility {
  slug: string;
  kategori: SarprasKey;
  name: string;
  description: string;
  image: string;
  // --- Info tambahan untuk halaman detail (opsional) ---
  lokasi?: string;
  status?: 'Aktif' | 'Nonaktif';
  fasilitas?: string[];
  galeri?: string[];
}

export interface FacilityCategory {
  key: SarprasKey;
  title: string;
  icon: string;
  items: Facility[];
}

type RawFacility = Omit<Facility, 'slug' | 'kategori'>;
interface RawCategory extends Omit<FacilityCategory, 'items'> {
  items: RawFacility[];
}

export const toSlug = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const RAW_FACILITIES: RawCategory[] = [
  {
    key: 'akademik',
    title: 'Fasilitas Akademik',
    icon: 'fa-solid fa-graduation-cap',
    items: [
      {
        name: 'Laboratorium Komputer',
        description:
          'Laboratorium komputer modern dengan spesifikasi tinggi untuk menunjang praktikum pemrograman, desain grafis, dan jaringan komputer.',
        image: '/assets/saranaprasarana/labkom.jpg',
        lokasi: 'Gedung A Lantai 2',
        status: 'Aktif',
        fasilitas: ['Komputer dengan spesifikasi tinggi', 'LCD Proyektor', 'Akses internet cepat', 'Ruang ber-AC'],
        // TODO: ganti dengan foto dokumentasi asli
        galeri: ['/assets/saranaprasarana/labkom.jpg'],
      },
      {
        name: 'Bengkel Otomotif',
        description:
          'Bengkel otomotif terampil menyediakan praktik perawatan, perbaikan, dan diagnostik kendaraan bermotor.',
        image: '/assets/saranaprasarana/bengkel_otomotif.jpg',
      },
      {
        name: 'Bengkel Sipil',
        description: 'Bengkel sipil praktis untuk praktik konstruksi, tanah, dan material dengan peralatan lengkap.',
        image: '/assets/saranaprasarana/bengkel_sipil.jpg',
      },
      {
        name: 'Ruang Kuliah',
        description: 'Ruang kuliah representatif, berkapasitas besar dengan tata suara dan presentasi modern.',
        image: '/assets/saranaprasarana/ruang_kuliah.jpg',
      },
      {
        name: 'Ruang Kelas Bersama',
        description: 'Ruang kelas bersama fleksibel, dilengkapi peralatan multimedia untuk pembelajaran kolaboratif.',
        image: '/assets/saranaprasarana/ruang_kelas_bersama.jpg',
      },
      {
        name: 'Perpustakaan',
        description: 'Perpustakaan modern dengan koleksi lengkap, ruang baca nyaman, dan layanan referensi akademik.',
        image: '/assets/saranaprasarana/perpustakaan.jpg',
      },
    ],
  },
  {
    key: 'non-akademik',
    title: 'Fasilitas Non-Akademik',
    icon: 'fa-solid fa-building-columns',
    items: [
      {
        name: 'Kantin',
        description:
          'Area makan yang bersih dan higienis menyajikan berbagai pilihan makanan dan minuman dengan harga terjangkau.',
        image: '/assets/saranaprasarana/kantin.jpg',
      },
      {
        name: 'Musholla',
        description:
          'Tempat ibadah yang nyaman dan bersih untuk civitas akademika, dilengkapi tempat wudhu yang memadai.',
        image: '/assets/saranaprasarana/musholla.jpg',
      },
      {
        name: 'Area Parkir',
        description: 'Area parkir luas, aman, dan tertata rapi untuk kendaraan mahasiswa serta tamu kampus.',
        image: '/assets/saranaprasarana/parkir.jpg',
      },
      {
        name: 'Toilet Umum',
        description:
          'Toilet umum bersih dan ramah akses, dilengkapi fasilitas higienis untuk kenyamanan sivitas kampus.',
        image: '/assets/saranaprasarana/toilet.jpg',
      },
    ],
  },
];

export const CATEGORY_META: Record<SarprasKey, { title: string; icon: string }> = {
  akademik: { title: 'Fasilitas Akademik', icon: 'fa-solid fa-graduation-cap' },
  'non-akademik': { title: 'Fasilitas Non-Akademik', icon: 'fa-solid fa-building-columns' },
};

// Data cadangan: dipakai kalau backend tidak bisa dihubungi.
// slug dibuat otomatis dari nama, mis. "Laboratorium Komputer" -> "laboratorium-komputer"
export const FACILITIES: FacilityCategory[] = RAW_FACILITIES.map((cat) => ({
  ...cat,
  items: cat.items.map((item) => ({ ...item, slug: toSlug(item.name), kategori: cat.key })),
}));

// Kelompokkan daftar fasilitas ke kategori (selalu 2 kategori, urutan tetap)
export function buildCategories(items: Facility[]): FacilityCategory[] {
  return (Object.keys(CATEGORY_META) as SarprasKey[]).map((key) => ({
    key,
    ...CATEGORY_META[key],
    items: items.filter((i) => i.kategori === key),
  }));
}

// Foto dari backend (/uploads/...) perlu alamat server; foto bawaan (/assets/...) dibiarkan
function resolveImage(url?: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/assets/')) return url;
  return `${environment.apiBase}${url.startsWith('/') ? '' : '/'}${url}`;
}

// Ubah data dari API menjadi bentuk yang dipakai halaman publik
export function toFacility(s: sarpras): Facility {
  const image = resolveImage(s.file);
  return {
    slug: s.slug ?? toSlug(s.judul ?? ''),
    kategori: s.kategori === 'non-akademik' ? 'non-akademik' : 'akademik',
    name: s.judul ?? '',
    description: s.deskripsi ?? '',
    image,
    lokasi: s.lokasi || undefined,
    status: s.statusFasilitas === 'Nonaktif' ? 'Nonaktif' : 'Aktif',
    fasilitas: (s.fasilitas ?? '')
      .split('\n')
      .map((f) => f.trim())
      .filter((f) => f),
    galeri: image ? [image] : [],
  };
}

// Cari di data cadangan (dipakai kalau backend mati)
export function findFacility(slug: string | null): { item: Facility; category: FacilityCategory } | undefined {
  if (!slug) return undefined;
  for (const category of FACILITIES) {
    const item = category.items.find((i) => i.slug === slug);
    if (item) return { item, category };
  }
  return undefined;
}
