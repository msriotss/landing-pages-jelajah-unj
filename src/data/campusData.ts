export const VIRTUAL_MAPS_URL = 'https://jelajah-unj-virtual-maps-apps.vercel.app/#/beranda';

export type PageRoute = 'beranda' | 'denah' | 'aplikasi';

export type BuildingCategory = 'gedung' | 'fakultas' | 'kantin' | 'musala' | 'fasilitas';

export const OFFICIAL_ASSETS = {
  appIcon: '/assets/aistudio/Jelajah_UNJ_Campus_Map_Icon_eae5fe13.png',
  campusMap: '/assets/aistudio/Campus_Map_in_Green_and_Gold_51ef214a.png',
} as const;

export interface CampusBuilding {
  id: string;
  code: string;
  name: string;
  category: BuildingCategory;
  categoryLabel: string;
  zone: string;
  hours: string;
  gateAccess: string;
  description: string;
  facilities: string[];
}

export interface CampusSite {
  id: string;
  code: string;
  name: string;
  address: string;
  focus: string;
}

export const KAMPUS_A_BUILDINGS: CampusBuilding[] = [
  {
    id: 'perpus',
    code: 'UPT-PERPUS',
    name: 'UPT Perpustakaan & Lapangan Hijau',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas',
    zone: 'Zona Sentral · Plaza UNJ',
    hours: '08.00 – 17.00 WIB',
    gateAccess: 'Dekat Plaza UNJ & Gedung Dewi Sartika',
    description:
      'Pusat koleksi buku cetak, jurnal elektronik, ruang baca sunyi, dan area terbuka hijau di jantung Kampus A UNJ.',
    facilities: ['Ruang Baca Ber-AC', 'Koleksi Referensi & Skripsi', 'Wi-Fi Kampus', 'Area Diskusi'],
  },
  {
    id: 'gds',
    code: 'GD-GDS',
    name: 'Gedung Dewi Sartika',
    category: 'gedung',
    categoryLabel: 'Gedung',
    zone: 'Zona Tengah Timur',
    hours: '07.00 – 18.00 WIB',
    gateAccess: 'Akses langsung dari Plaza UNJ',
    description:
      'Gedung perkuliahan terpadu bertingkat yang dilengkapi ruang kelas modern, laboratorium pembelajaran, dan lift akses cepat.',
    facilities: ['Ruang Kuliah Smart Class', 'Lab Pembelajaran', 'Lift & Akses Difabel', 'Toilet Setiap Lantai'],
  },
  {
    id: 'rektorat',
    code: 'GD-REKT',
    name: 'Gedung Rektorat & Aula Latif',
    category: 'gedung',
    categoryLabel: 'Gedung',
    zone: 'Zona Tengah Selatan',
    hours: '07.30 – 16.00 WIB',
    gateAccess: 'Dekat Plaza UNJ & Teater Terbuka',
    description:
      'Pusat pimpinan dan administrasi universitas berdampingan dengan Aula Latif yang digunakan untuk seminar serta acara resmi.',
    facilities: ['Lobi Layanan Informasi', 'Aula Seminar Latif', 'Ruang Rapat Pimpinan', 'Teater Terbuka'],
  },
  {
    id: 'bung-hatta',
    code: 'GD-BH',
    name: 'Gedung Bung Hatta (Pascasarjana)',
    category: 'gedung',
    categoryLabel: 'Gedung',
    zone: 'Zona Utara · Dekat Jl. Pemuda',
    hours: '07.30 – 20.00 WIB',
    gateAccess: 'Akses Jl. Pemuda · Dekat Lab FT',
    description:
      'Gedung R Pascasarjana dan Aula untuk perkuliahan program Magister (S2), Doktor (S3), serta ruang sidang promosi.',
    facilities: ['Aula Pascasarjana', 'Ruang Sidang Promosi', 'Perpustakaan Riset', 'Ruang Kuliah S2/S3'],
  },
  {
    id: 'ki-hajar',
    code: 'GD-KHD',
    name: 'Gedung Ki Hajar Dewantara',
    category: 'gedung',
    categoryLabel: 'Gedung',
    zone: 'Zona Timur · Dekat UTC',
    hours: '07.00 – 18.00 WIB',
    gateAccess: 'Dekat Kantin Semak & Gedung H',
    description:
      'Gedung perkuliahan modern untuk lintas program studi dan aktivitas akademik di koridor timur Kampus A.',
    facilities: ['Ruang Kuliah Multimedia', 'Studio Belajar', 'Area Duduk Teduh', 'Akses Koridor Timur'],
  },
  {
    id: 'ft',
    code: 'FAK-FT',
    name: 'Gedung FT & SFD Tower A FT',
    category: 'fakultas',
    categoryLabel: 'Fakultas',
    zone: 'Zona Utara – Barat',
    hours: '07.00 – 17.30 WIB',
    gateAccess: 'Jl. Pemuda · Dekat Lab FT',
    description:
      'Kawasan perkuliahan, studio praktik, dan bengkel teknik milik Fakultas Teknik Universitas Negeri Jakarta.',
    facilities: ['Laboratorium & Bengkel FT', 'Ruang Dekanat', 'SFD Tower A FT', 'Ruang Sidang Skripsi'],
  },
  {
    id: 'fish-feb',
    code: 'FAK-FISH',
    name: 'Gedung K FISH & SFD Tower B FEB',
    category: 'fakultas',
    categoryLabel: 'Fakultas',
    zone: 'Zona Utara · Dekat Edura',
    hours: '07.00 – 18.00 WIB',
    gateAccess: 'Halte UNJ 9 Rawamangun (Jl. Pemuda)',
    description:
      'Pusat perkuliahan Fakultas Ilmu Sosial & Hukum (FISH) dan Fakultas Ekonomi & Bisnis (FEB) beserta Edura serta Arena Prestasi.',
    facilities: ['Ruang Kuliah FISH & FEB', 'Arena Prestasi', 'Edura', 'Galeri & Ruang Diskusi'],
  },
  {
    id: 'fmipa',
    code: 'FAK-FMIPA',
    name: 'Gedung FMIPA',
    category: 'fakultas',
    categoryLabel: 'Fakultas',
    zone: 'Zona Barat Tengah',
    hours: '07.00 – 18.00 WIB',
    gateAccess: 'Dekat Masjid Kampus & Kantin Dakstin',
    description:
      'Gedung perkuliahan dan laboratorium sains Matematika, Fisika, Kimia, Biologi, dan Ilmu Komputer.',
    facilities: ['Laboratorium Sains', 'Ruang Kuliah Terpadu', 'Dekat Masjid Kampus', 'Akses Kantin Dakstin'],
  },
  {
    id: 'fip',
    code: 'FAK-FIP',
    name: 'Fakultas Ilmu Pendidikan (FIP)',
    category: 'fakultas',
    categoryLabel: 'Fakultas',
    zone: 'Zona Selatan Barat',
    hours: '07.00 – 18.00 WIB',
    gateAccess: 'Jl. Rawamangun · Dekat BAKHUM',
    description:
      'Kompleks Fakultas Ilmu Pendidikan yang bersebelahan dengan Klinik UNJ, BAKHUM, dan Parkir Spiral.',
    facilities: ['Ruang Kuliah FIP', 'Lab Konseling & Pendidikan', 'Dekat Klinik UNJ', 'Akses Parkir Spiral'],
  },
  {
    id: 'masjid',
    code: 'MSL-UNJ',
    name: 'Masjid Kampus & Musala Fakultas',
    category: 'musala',
    categoryLabel: 'Musala',
    zone: 'Zona Tengah Barat · Utara FMIPA',
    hours: '04.30 – 21.00 WIB',
    gateAccess: 'Koridor Plaza UNJ & FMIPA',
    description:
      'Pusat ibadah utama sivitas akademika UNJ dilengkapi area wudhu luas, selasar teduh, dan titik musala di tiap fakultas.',
    facilities: ['Ruang Ibadah Utama', 'Area Wudhu Terpisah', 'Perlengkapan Ibadah', 'Selasar Kajian'],
  },
  {
    id: 'kantin',
    code: 'KNT-UNJ',
    name: 'Kantin Blok M, Dakstin, Biru & Semak',
    category: 'kantin',
    categoryLabel: 'Kantin',
    zone: 'Koridor Barat & Timur Kampus A',
    hours: '07.00 – 17.00 WIB',
    gateAccess: 'Tersebar di sisi Barat & Timur Kampus',
    description:
      'Empat sentra kuliner favorit mahasiswa dengan pilihan makanan terjangkau, minuman segar, dan area duduk nyaman.',
    facilities: ['Kantin Blok M & Dakstin', 'Kantin Biru & Semak', 'Area Makan Teduh', 'Pembayaran Tunai & QRIS'],
  },
  {
    id: 'layanan-umum',
    code: 'FAS-LYNN',
    name: 'BAKHUM, Klinik UNJ, PUSKOM & Parkir Spiral',
    category: 'fasilitas',
    categoryLabel: 'Fasilitas',
    zone: 'Zona Selatan · Akses Jl. Rawamangun',
    hours: '07.30 – 16.30 WIB',
    gateAccess: 'Gerbang Utama Jl. Rawamangun',
    description:
      'Pusat layanan administrasi kemahasiswaan, fasilitas kesehatan mahasiswa, layanan komputer (PUSKOM), dan gedung parkir bertingkat.',
    facilities: ['Layanan BAKHUM', 'Klinik Kesehatan UNJ', 'PUSKOM', 'Gedung Parkir Spiral'],
  },
];

export const CAMPUS_SITES: CampusSite[] = [
  {
    id: 'kampus-a',
    code: 'Kampus A',
    name: 'Kampus Utama Rawamangun',
    address: 'Jl. Rawamangun Muka, Jakarta Timur',
    focus: 'Rektorat, FIP, FBS, FMIPA, FISH, FT, FEB, Pascasarjana',
  },
  {
    id: 'kampus-b',
    code: 'Kampus B',
    name: 'Kampus Ilmu Keolahragaan',
    address: 'Jl. Pemuda No. 10, Rawamangun',
    focus: 'Fakultas Ilmu Keolahragaan dan Kesehatan (FIKK)',
  },
  {
    id: 'kampus-d',
    code: 'Kampus D',
    name: 'Kampus Halimun',
    address: 'Jl. Halimun Raya No. 2, Setiabudi',
    focus: 'Fakultas Pendidikan Psikologi (FPPsi)',
  },
  {
    id: 'kampus-e',
    code: 'Kampus E',
    name: 'Kampus PGSD Setiabudi',
    address: 'Jl. Taman Setiabudi I, Setiabudi',
    focus: 'Program Studi Pendidikan Guru Sekolah Dasar (PGSD)',
  },
];
