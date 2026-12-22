/**
 * DATA UTAMA RIZKI FRIED CHICKEN (RFC)
 * ------------------------------------------------------------
 * Semua teks brand, nomor WhatsApp, daftar menu, keunggulan,
 * dan alamat outlet disimpan di satu file ini agar mudah diubah.
 *
 * Catatan:
 * - Foto asli outlet & makanan diambil langsung dari Google Maps (Places API New)
 *   menggunakan query pencarian pada masing-masing outlet di bawah.
 * - Tidak ada foto AI yang ditampilkan pada halaman.
 * - Jangan lupa lengkapi data Outlet ke-3 (alamat, jam buka, link Maps).
 */

export type MenuCategory = 'satuan' | 'paket';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  description: string;
  price: string;
  waMessage: string;
  featured?: boolean;
  /** Opsional: isi jika ingin memakai foto asli milik sendiri (mis. "/foto/dada.jpg") */
  customImageUrl?: string;
}

export interface AddOnItem {
  id: string;
  name: string;
  description: string;
  price: string;
  waMessage: string;
  /** Opsional: isi jika ingin memakai foto asli milik sendiri */
  customImageUrl?: string;
}

export interface AdvantageItem {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: 'flame' | 'wallet' | 'map-pin';
}

export interface OutletHoursLine {
  days: string;
  time: string;
}

export interface OutletItem {
  id: string;
  numberLabel: string;
  name: string;
  area: string;
  address: string;
  hours: OutletHoursLine[];
  mapsUrl: string;
  /** Query teks untuk mengambil foto asli outlet dari Google Maps Places API (New) */
  googleMapsQuery?: string;
  isPlaceholder?: boolean;
}

export const BRAND_DATA = {
  name: 'Rizki Fried Chicken',
  shortName: 'RFC',
  city: 'Tangerang Selatan',
  outletCountLabel: '3 Outlet di Tangerang Selatan',
  whatsappNumber: '628888514088',
  whatsappDisplay: '0888-8514-088',
  whatsappBaseUrl: 'https://wa.me/628888514088',
  sharedMapsUrl: 'https://share.google/KSs9KxKRqQWyY5F0w',
  heroHeadline: 'Ayam Goreng Renyah, Digoreng Hangat Setiap Hari',
  heroDescription:
    'Nikmati potongan ayam krispi hangat dari Rizki Fried Chicken (RFC). Tersedia di 3 outlet Tangerang Selatan untuk makan praktis bersama keluarga.',
  heroDefaultWaMessage: 'Halo Rizki Fried Chicken (RFC), saya ingin pesan ayam goreng.',
};

/**
 * Helper untuk membuat tautan WhatsApp dengan pesan terisi otomatis.
 */
export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return BRAND_DATA.whatsappBaseUrl;
  }
  return `${BRAND_DATA.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * DAFTAR MENU FAVORIT
 * Harga resmi ayam satuan Rp 8.000, Paket Nasi + Chicken (box) Rp 15.000.
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dada',
    name: 'Dada',
    category: 'satuan',
    categoryLabel: 'Satuan',
    description: 'Potongan dada ayam berdaging tebal dengan balutan tepung renyah keemasan.',
    price: 'Rp 8.000',
    waMessage: 'Halo RFC, saya mau pesan menu Dada (Rp 8.000).',
  },
  {
    id: 'paha-atas',
    name: 'Paha Atas',
    category: 'satuan',
    categoryLabel: 'Satuan',
    description: 'Daging lembut dan gurih di dalam, tetap garing di bagian luar.',
    price: 'Rp 8.000',
    waMessage: 'Halo RFC, saya mau pesan menu Paha Atas (Rp 8.000).',
  },
  {
    id: 'paha-bawah',
    name: 'Paha Bawah',
    category: 'satuan',
    categoryLabel: 'Satuan',
    description: 'Potongan klasik favorit semua usia, praktis dinikmati kapan saja.',
    price: 'Rp 8.000',
    waMessage: 'Halo RFC, saya mau pesan menu Paha Bawah (Rp 8.000).',
  },
  {
    id: 'sayap',
    name: 'Sayap',
    category: 'satuan',
    categoryLabel: 'Satuan',
    description: 'Bagian sayap dengan kulit ekstra krispi, cocok untuk camilan atau lauk.',
    price: 'Rp 8.000',
    waMessage: 'Halo RFC, saya mau pesan menu Sayap (Rp 8.000).',
  },
  {
    id: 'paket-nasi',
    name: 'Paket Nasi + Chicken',
    category: 'paket',
    categoryLabel: 'Paket Box',
    description: '1 potong ayam goreng hangat dengan nasi putih pulen dalam kemasan box praktis.',
    price: 'Rp 15.000',
    waMessage: 'Halo RFC, saya mau pesan Paket Nasi + Chicken (Rp 15.000, kemasan box).',
    featured: true,
  },
];

/**
 * MENU TAMBAHAN / PELENGKAP
 */
export const ADD_ON_ITEMS: AddOnItem[] = [
  {
    id: 'nasi',
    name: 'Nasi Putih',
    description: 'Nasi putih hangat pulen pendamping ayam goreng RFC.',
    price: 'Rp 4.000',
    waMessage: 'Halo RFC, saya mau pesan tambahan Nasi Putih (Rp 4.000).',
  },
  {
    id: 'sambel-geprek',
    name: 'Sambel Geprek',
    description: 'Sambel geprek pedas gurih untuk pelengkap ayam dan nasi.',
    price: 'Rp 3.500',
    waMessage: 'Halo RFC, saya mau pesan tambahan Sambel Geprek (Rp 3.500).',
  },
];

/**
 * KEUNGGULAN UTAMA RFC
 */
export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'digoreng-hangat',
    index: '01',
    title: 'Digoreng hangat',
    description: 'Ayam disiapkan dan digoreng hangat supaya teksturnya tetap renyah saat Anda terima.',
    icon: 'flame',
  },
  {
    id: 'harga-terjangkau',
    index: '02',
    title: 'Harga terjangkau',
    description: 'Cocok untuk makan harian, bekal praktis, atau lauk bersama keluarga di rumah.',
    icon: 'wallet',
  },
  {
    id: 'dekat-dari-rumah',
    index: '03',
    title: 'Dekat dari rumah',
    description: 'Hadir di 3 titik di Tangerang Selatan agar mudah mampir atau pesan cepat lewat WhatsApp.',
    icon: 'map-pin',
  },
];

/**
 * DAFTAR OUTLET RFC
 */
export const OUTLETS: OutletItem[] = [
  {
    id: 'outlet-babakan',
    numberLabel: 'Outlet 01',
    name: 'RFC Babakan',
    area: 'Setu, Tangerang Selatan',
    address: 'Jl. Bhakti Ibu No.90, Babakan, Setu',
    hours: [{days: 'Setiap hari', time: '08.00–20.30'}],
    mapsUrl: 'https://maps.app.goo.gl/jvgiBzbZq1hXAjAC8',
    googleMapsQuery: 'Rizki Fried Chicken Jl. Bhakti Ibu No.90 Babakan Setu Tangerang Selatan',
  },
  {
    id: 'outlet-kademangan',
    numberLabel: 'Outlet 02',
    name: 'RFC Kademangan',
    area: 'Setu, Tangerang Selatan',
    address: 'Jl. Hutama Karya No.49, Kademangan, Setu',
    hours: [
      {days: 'Senin–Jumat & Minggu', time: '06.00–22.00'},
      {days: 'Sabtu', time: '06.00–20.00'},
    ],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jl.+Hutama+Karya+No.49,+Kademangan,+Setu,+Tangerang+Selatan',
    googleMapsQuery: 'Rizky Fried Chicken Jl. Hutama Karya No.49 Kademangan Setu Tangerang Selatan',
  },
  {
    id: 'outlet-lainnya',
    numberLabel: 'Outlet 03',
    name: 'Outlet Lainnya',
    area: 'Tangerang Selatan',
    address: '[isi alamat outlet ketiga]',
    hours: [{days: 'Jam buka', time: '[isi jam buka]'}],
    mapsUrl: '',
    isPlaceholder: true,
  },
];
