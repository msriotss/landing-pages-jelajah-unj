import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Compass,
  Map,
  MapPin,
  MessageSquareHeart,
  Navigation,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  KAMPUS_A_BUILDINGS,
  OFFICIAL_ASSETS,
  PageRoute,
  VIRTUAL_MAPS_URL,
} from '../data/campusData';

interface LandingPageProps {
  onNavigate: (page: PageRoute) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const NO_LOGIN_REASONS = [
  {
    index: '01.',
    title: 'Tanpa Login Akun Google atau Gmail',
    description:
      'Tidak perlu masuk akun, menautkan email, atau membuat kata sandi baru. Semua pengguna dapat langsung mengakses peta kampus kapan saja.',
  },
  {
    index: '02.',
    title: 'Buka Tautan, Langsung Jelajahi Kampus',
    description:
      'Cukup klik tombol Mulai Jelajah dari ponsel atau laptop, lalu pilih gedung tujuan Anda tanpa melewati halaman pendaftaran.',
  },
  {
    index: '03.',
    title: 'Praktis untuk Mahasiswa Baru & Tamu',
    description:
      'Memudahkan mahasiswa baru, peserta ujian, orang tua, maupun pengunjung luar yang membutuhkan penunjuk arah cepat di lingkungan UNJ.',
  },
];

interface CompanionPreset {
  id: string;
  name: string;
  styleLabel: string;
  greeting: string;
  jacketColor: string;
  accentColor: string;
  hairColor: string;
  accessory: 'tie' | 'ribbon' | 'scarf';
}

const COMPANION_PRESETS: CompanionPreset[] = [
  {
    id: 'uno-almamater',
    name: 'Uno · Jas Almamater',
    styleLabel: 'Gaya Resmi UNJ',
    greeting: '“Mau ke mana bareng Uno hari ini? Yuk cek arah ke ruang kuliahmu!”',
    jacketColor: '#144D29',
    accentColor: '#F2C94C',
    hairColor: '#1E2923',
    accessory: 'tie',
  },
  {
    id: 'nara-peta',
    name: 'Nara · Pemandu Kampus',
    styleLabel: 'Gaya Eksplorasi',
    greeting: '“Lagi cari UPT Perpustakaan atau Gedung Dewi Sartika? Sini aku bantu tunjukkan!”',
    jacketColor: '#1F6A3B',
    accentColor: '#8FD14F',
    hairColor: '#2B2420',
    accessory: 'ribbon',
  },
  {
    id: 'raka-santai',
    name: 'Raka · Gaya Santai',
    styleLabel: 'Gaya Harian',
    greeting: '“Habis kuliah mau istirahat ke Kantin Blok M atau Dakstin? Cek jam bukanya dulu!”',
    jacketColor: '#2A593C',
    accentColor: '#F2C94C',
    hairColor: '#272320',
    accessory: 'scarf',
  },
];

const KOMASAN_SAMPLES = [
  {
    author: 'Mahasiswa Baru · FIP',
    topic: 'Informasi Lokasi',
    text: '“Info jam operasional Perpustakaan & lokasi Parkir Spiral sangat membantu di hari pertama!”',
  },
  {
    author: 'Pengunjung · FMIPA',
    topic: 'Saran Fasilitas',
    text: '“Boleh tambahkan keterangan akses musala terdekat di sekitar Gedung G dan Gedung H.”',
  },
  {
    author: 'Mahasiswa · FT',
    topic: 'Apresiasi',
    text: '“Praktis banget karena langsung bisa dipakai tanpa login Google/Gmail.”',
  },
];

const SAMPLE_PREVIEW_IDS = ['perpus', 'gds', 'kantin', 'masjid'] as const;

function CompanionAvatar({ preset }: { preset: CompanionPreset }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-24 h-24 shrink-0"
      role="img"
      aria-label={`Ilustrasi karakter pendamping ${preset.name}`}
    >
      <circle cx="60" cy="60" r="56" fill="#FAF8F0" stroke="#C7DEC9" strokeWidth="2.5" />
      {/* Shoulders & UNJ Blazer */}
      <path
        d="M 24 106 C 26 84 40 76 60 76 C 80 76 94 84 96 106 Z"
        fill={preset.jacketColor}
      />
      {/* White Collar */}
      <path d="M 48 76 L 60 92 L 72 76 Z" fill="#FFFFFF" />
      {/* Accessory detail */}
      {preset.accessory === 'tie' && (
        <path d="M 57 82 L 63 82 L 64 102 L 60 107 L 56 102 Z" fill={preset.accentColor} />
      )}
      {preset.accessory === 'scarf' && (
        <rect x="44" y="75" width="32" height="10" rx="5" fill={preset.accentColor} />
      )}
      {/* UNJ Golden Emblem on Blazer */}
      <circle cx="75" cy="94" r="5" fill="#F2C94C" stroke="#112A1C" strokeWidth="1" />
      {/* Neck */}
      <rect x="54" y="66" width="12" height="12" rx="5" fill="#FBE3CF" />
      {/* Hair back */}
      <circle cx="60" cy="48" r="24" fill={preset.hairColor} />
      {/* Face */}
      <circle cx="60" cy="52" r="20" fill="#FDE7D4" />
      {/* Hair bangs */}
      <path
        d="M 38 48 C 40 28 80 28 82 48 C 76 42 68 44 60 40 C 52 44 44 42 38 48 Z"
        fill={preset.hairColor}
      />
      {/* Ribbon for Nara */}
      {preset.accessory === 'ribbon' && (
        <g transform="translate(76, 33) rotate(16)">
          <ellipse cx="-5" cy="0" rx="6" ry="4" fill={preset.accentColor} stroke="#144D29" strokeWidth="1" />
          <ellipse cx="5" cy="0" rx="6" ry="4" fill={preset.accentColor} stroke="#144D29" strokeWidth="1" />
          <circle cx="0" cy="0" r="2.5" fill="#144D29" />
        </g>
      )}
      {/* Expressive eyes */}
      <circle cx="52" cy="53" r="2.8" fill="#112A1C" />
      <circle cx="68" cy="53" r="2.8" fill="#112A1C" />
      <circle cx="53" cy="52" r="0.9" fill="#FFFFFF" />
      <circle cx="69" cy="52" r="0.9" fill="#FFFFFF" />
      {/* Subtle blush */}
      <ellipse cx="46" cy="58" rx="3" ry="1.6" fill="#F3A683" opacity="0.55" />
      <ellipse cx="74" cy="58" rx="3" ry="1.6" fill="#F3A683" opacity="0.55" />
      {/* Warm smile */}
      <path
        d="M 55 61 Q 60 66 65 61"
        fill="none"
        stroke="#112A1C"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(COMPANION_PRESETS[0].id);
  const [previewLocationId, setPreviewLocationId] = useState<string>('perpus');

  const activePreset =
    COMPANION_PRESETS.find((p) => p.id === selectedPresetId) ?? COMPANION_PRESETS[0];

  const sampleLocations = KAMPUS_A_BUILDINGS.filter((item) =>
    SAMPLE_PREVIEW_IDS.includes(item.id as (typeof SAMPLE_PREVIEW_IDS)[number])
  );
  const activePreviewLocation =
    sampleLocations.find((item) => item.id === previewLocationId) ?? sampleLocations[0];

  return (
    <div>
      {/* Section 1: Hero Preview Card with Official App Icon & Official Green-Gold Map */}
      <section className="max-w-[1200px] mx-auto px-6 pt-8 pb-12 lg:pt-12 lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="rounded-3xl bg-white border border-[#E8E3D4] p-6 sm:p-10 lg:p-12 shadow-[0_6px_28px_rgba(20,77,41,0.05)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO }}
                  className="flex items-center gap-3.5 mb-6"
                >
                  <img
                    src={OFFICIAL_ASSETS.appIcon}
                    alt="Ikon resmi Jelajah UNJ"
                    className="w-12 h-12 rounded-xl object-cover border border-[#E8E3D4] shrink-0"
                  />
                  <div className="text-sm text-[#4A6052]">
                    <p className="font-semibold text-[#144D29]">Universitas Negeri Jakarta</p>
                    <p className="text-xs text-[#4A6052]">
                      Pratinjau Portal · Peta Virtual Kampus
                    </p>
                  </div>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
                  className="font-display font-bold tracking-tight text-[#112A1C] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08]"
                >
                  Jelajahi{' '}
                  <span className="text-[#144D29]">Universitas Negeri Jakarta</span>{' '}
                  Sesuai Keinginanmu!
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.18, ease: EASE_OUT_EXPO }}
                  className="mt-4 font-display text-xl sm:text-2xl font-semibold text-[#144D29] tracking-tight"
                >
                  Kenali Kampus, Temukan Arah
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.24, ease: EASE_OUT_EXPO }}
                  className="mt-4 text-base text-[#4A6052] leading-relaxed max-w-[54ch]"
                >
                  Kenali gedung, fakultas, kantin, musala, jam operasional, dan fasilitas di Kampus
                  A UNJ ditemani karakter pendamping — langsung dipakai di peramban tanpa login akun
                  Google atau Gmail.
                </motion.p>

                {/* Primary & Secondary CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.3, ease: EASE_OUT_EXPO }}
                  className="mt-8 flex flex-wrap items-center gap-3.5"
                >
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    href={VIRTUAL_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-semibold text-white bg-[#144D29] hover:bg-[#0D381D] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144D29]"
                  >
                    <span>Mulai Jelajah Tanpa Login</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </motion.a>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => onNavigate('denah')}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-bold text-[#112A1C] bg-[#F2C94C] hover:bg-[#E5B935] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144D29]"
                  >
                    <Map className="w-4 h-4 shrink-0 text-[#144D29]" aria-hidden="true" />
                    <span>Lihat Pratinjau Denah</span>
                  </motion.button>
                </motion.div>
              </div>

              {/* Clean unboxed highlights */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.38 }}
                className="mt-8 pt-6 border-t border-[#E8E3D4] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#4A6052]"
              >
                <span className="font-semibold text-[#144D29]">Tanpa login Google / Gmail</span>
                <span aria-hidden="true">·</span>
                <span>Kustomisasi karakter</span>
                <span aria-hidden="true">·</span>
                <span>Jam buka & fasilitas</span>
                <span aria-hidden="true">·</span>
                <span>Fitur Koma-san</span>
              </motion.div>
            </div>

            {/* Right column: Soft Sage Panel with Official Green & Gold Kampus A Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6 flex"
            >
              <div className="w-full rounded-2xl bg-[#E1EFE6] border border-[#C7DEC9] p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-display text-base sm:text-lg font-bold text-[#112A1C]">
                    Universitas Negeri Jakarta (UNJ)
                  </p>
                  <a
                    href={VIRTUAL_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#112A1C] bg-white hover:bg-[#FAF8F0] border border-[#C7DEC9] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Buka Peta Penuh</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#144D29]" aria-hidden="true" />
                  </a>
                </div>

                {/* Official Kampus A Map Preview */}
                <div className="rounded-xl overflow-hidden border border-[#C7DEC9] bg-[#46A844]">
                  <img
                    src={OFFICIAL_ASSETS.campusMap}
                    alt="Peta resmi Kampus A Universitas Negeri Jakarta berwarna hijau dan emas menampilkan Jalan Pemuda, UPT Perpustakaan, Gedung Dewi Sartika, FMIPA, FIP, hingga Jalan Rawamangun"
                    className="w-full h-auto max-h-[410px] object-contain mx-auto block"
                  />
                </div>

                {/* Bottom Selected Landmark Preview Bar */}
                <div className="rounded-xl bg-white border border-[#C7DEC9] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#F2C94C] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#112A1C]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm sm:text-base font-bold text-[#112A1C] truncate">
                        UPT Perpustakaan & Plaza UNJ
                      </p>
                      <p className="text-xs text-[#4A6052] truncate">
                        08.00 – 17.00 WIB · Pratinjau Kampus A Rawamangun
                      </p>
                    </div>
                  </div>

                  <a
                    href={VIRTUAL_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#144D29] hover:bg-[#0D381D] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Rute ke Sini</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Section 2: Alasan Utama — Tanpa Login Akun Google / Gmail (Scroll Reveal) */}
      <section className="bg-white border-y border-[#E8E3D4]">
        <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#144D29] mb-2">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Keunggulan Utama Akses</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#112A1C]">
                Langsung jelajah tanpa perlu login akun Google atau Gmail
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4A6052] max-w-md leading-relaxed">
              Jelajah UNJ dirancang bebas hambatan agar siapa pun dapat mencari gedung dan mengenal
              kampus dalam satu klik tanpa registrasi akun.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#E8E3D4]">
            {NO_LOGIN_REASONS.map((reason, idx) => (
              <motion.div
                key={reason.index}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={{ y: -3 }}
                className="space-y-2.5 transition-transform"
              >
                <p className="font-mono text-sm font-semibold text-[#144D29] tabular-nums">
                  {reason.index}
                </p>
                <h3 className="font-display text-xl font-bold text-[#112A1C]">
                  {reason.title}
                </h3>
                <p className="text-sm text-[#4A6052] leading-relaxed">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: 3 Fitur Unggulan with Aesthetic Scroll & Interactive Micro-Animations */}
      <section
        id="fitur-unggulan"
        className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20 scroll-mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="max-w-2xl mb-12"
        >
          <p className="text-sm font-semibold text-[#144D29] mb-2">
            3 Fitur Unggulan Aplikasi
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#112A1C]">
            Tiga fitur utama yang membuat eksplorasi kampus lebih seru dan informatif
          </h2>
          <p className="mt-3 text-base text-[#4A6052] leading-relaxed">
            Pratinjau interaktif tiga fitur unggulan yang tersedia saat Anda membuka aplikasi
            Jelajah UNJ Virtual Maps.
          </p>
        </motion.div>

        <div className="space-y-8">
          {/* FITUR 01: Kustomisasi Karakter Pendamping */}
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="rounded-3xl bg-white border border-[#E8E3D4] p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(20,77,41,0.04)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#144D29]">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">01.</span>
                  <span>Fitur Unggulan</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#112A1C]">
                  Kustomisasi Karakter Pendamping
                </h3>
                <p className="text-sm sm:text-base text-[#4A6052] leading-relaxed">
                  Jelajahi Kampus A UNJ ditemani karakter pendamping yang dapat disesuaikan dengan
                  gaya favorit Anda. Coba klik pratinjau gaya di samping untuk melihat perubahan
                  karakter dan sapaannya.
                </p>

                {/* Animated Style Preset Tabs */}
                <div className="pt-2">
                  <p className="text-xs font-semibold text-[#4A6052] mb-2.5">
                    Pratinjau pilihan gaya karakter:
                  </p>
                  <div
                    role="tablist"
                    aria-label="Pratinjau gaya karakter pendamping"
                    className="flex flex-wrap gap-2"
                  >
                    {COMPANION_PRESETS.map((preset) => {
                      const active = preset.id === activePreset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedPresetId(preset.id)}
                          className={`relative min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'text-white'
                              : 'bg-[#FAF8F0] text-[#112A1C] border border-[#E8E3D4] hover:border-[#144D29]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="activeCharacterTab"
                              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                              className="absolute inset-0 bg-[#144D29] rounded-xl -z-0"
                            />
                          )}
                          <span className="relative z-10">{preset.styleLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Animated Companion Stage */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-[#E1EFE6] border border-[#C7DEC9] p-6 sm:p-7 space-y-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePreset.id}
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.96 }}
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="flex flex-col sm:flex-row items-center gap-5"
                    >
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <CompanionAvatar preset={activePreset} />
                      </motion.div>

                      <div className="flex-1 rounded-2xl bg-white border border-[#C7DEC9] p-4 space-y-1.5 text-center sm:text-left">
                        <p className="text-xs font-semibold text-[#144D29]">{activePreset.name}</p>
                        <p className="text-sm text-[#112A1C] font-medium leading-relaxed">
                          {activePreset.greeting}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <div className="pt-4 border-t border-[#C7DEC9] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#4A6052]">
                      Kustomisasi lengkap tersedia di menu <strong className="text-[#112A1C]">Karakter</strong>
                    </span>
                    <a
                      href={VIRTUAL_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 text-xs font-bold text-[#112A1C] bg-[#F2C94C] hover:bg-[#E5B935] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Coba di Aplikasi</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* FITUR 02: Informasi Lengkap Setiap Gedung & Lokasi */}
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="rounded-3xl bg-white border border-[#E8E3D4] p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(20,77,41,0.04)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#144D29]">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">02.</span>
                  <span>Fitur Unggulan</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#112A1C]">
                  Informasi Lengkap Setiap Gedung & Lokasi
                </h3>
                <p className="text-sm sm:text-base text-[#4A6052] leading-relaxed">
                  Setiap gedung, fakultas, kantin, hingga musala menampilkan detail praktis mulai
                  dari <strong className="text-[#112A1C]">jam operasional</strong> sampai{' '}
                  <strong className="text-[#112A1C]">daftar fasilitas yang tersedia</strong>{' '}
                  sebelum Anda menuju lokasi.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('denah')}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#144D29] hover:text-[#0D381D] cursor-pointer"
                  >
                    <span>Lihat Pratinjau Denah</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={VIRTUAL_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#4A6052] hover:text-[#112A1C]"
                  >
                    <span>Cek semua gedung</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Interactive Animated Location Info Card */}
              <div className="lg:col-span-7 space-y-4">
                <div
                  role="tablist"
                  aria-label="Pratinjau lokasi gedung UNJ"
                  className="flex flex-wrap gap-2"
                >
                  {sampleLocations.map((loc) => {
                    const active = loc.id === activePreviewLocation.id;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setPreviewLocationId(loc.id)}
                        className={`relative min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'text-white'
                            : 'bg-[#FAF8F0] text-[#112A1C] border border-[#E8E3D4] hover:border-[#144D29]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="activeLocationTab"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 bg-[#144D29] rounded-xl -z-0"
                          />
                        )}
                        <span className="relative z-10">{loc.name.split('&')[0].trim()}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-[#FAF8F0] border border-[#E8E3D4] p-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePreviewLocation.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-medium text-[#4A6052]">
                            {activePreviewLocation.categoryLabel} · {activePreviewLocation.zone}
                          </p>
                          <h4 className="font-display text-xl font-bold text-[#112A1C] mt-1">
                            {activePreviewLocation.name}
                          </h4>
                        </div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#144D29] bg-[#E1EFE6] px-3 py-1.5 rounded-lg tabular-nums">
                          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{activePreviewLocation.hours}</span>
                        </div>
                      </div>

                      <p className="text-sm text-[#4A6052] leading-relaxed">
                        {activePreviewLocation.description}
                      </p>

                      <div className="pt-3 border-t border-[#E8E3D4]">
                        <p className="text-xs font-semibold text-[#112A1C] mb-2.5">
                          Fasilitas Tersedia:
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-[#112A1C]">
                          {activePreviewLocation.facilities.map((fac, idx) => (
                            <motion.li
                              key={fac}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05, duration: 0.22 }}
                              className="truncate"
                            >
                              · {fac}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.article>

          {/* FITUR 03: Koma-san (Kotak Masukan & Saran) */}
          <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="rounded-3xl bg-[#E1EFE6] border border-[#C7DEC9] p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#144D29]">
                  <MessageSquareHeart className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">03.</span>
                  <span>Fitur Unggulan</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#112A1C]">
                  Koma-san (Kotak Masukan & Saran)
                </h3>
                <p className="text-sm sm:text-base text-[#4A6052] leading-relaxed">
                  Wadah terbuka di dalam aplikasi agar mahasiswa, dosen, maupun tamu dapat
                  memberikan kritik, saran, serta masukan pembaruan informasi kampus secara langsung
                  demi penyempurnaan Jelajah UNJ.
                </p>

                <div className="pt-2">
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    href={VIRTUAL_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-white bg-[#144D29] hover:bg-[#0D381D] rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Buka Koma-san di Aplikasi</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </motion.a>
                </div>
              </div>

              {/* Staggered Scroll-Animated Feedback Cards Preview */}
              <div className="lg:col-span-7 space-y-3.5">
                {KOMASAN_SAMPLES.map((item, idx) => (
                  <motion.div
                    key={item.author}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.12,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={{ x: -4 }}
                    className="rounded-2xl bg-white border border-[#C7DEC9] p-4 sm:p-5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4A6052]">
                      <span className="font-semibold text-[#144D29]">{item.author}</span>
                      <span>{item.topic}</span>
                    </div>
                    <p className="text-sm text-[#112A1C] leading-relaxed">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Section 4: Deep Forest Green Conversion Banner (Scroll Reveal) */}
      <section className="max-w-[1200px] mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="rounded-3xl bg-[#144D29] text-white px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 max-w-2xl">
            <img
              src={OFFICIAL_ASSETS.appIcon}
              alt="Ikon aplikasi Jelajah UNJ"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#F2C94C]/60 shrink-0"
            />
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#F2C94C] tracking-wide">
                Kenali Kampus · Temukan Arah
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Siap menjelajahi Universitas Negeri Jakarta sesuai keinginanmu?
              </h2>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed tracking-[0.01em]">
                Akses langsung tanpa login akun Google atau Gmail — pilih karakter pendampingmu,
                cek jam operasional gedung, dan kirim masukan lewat Koma-san di aplikasi resmi.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={VIRTUAL_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-bold text-[#112A1C] bg-[#F2C94C] hover:bg-[#E5B935] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Compass className="w-4 h-4 shrink-0 text-[#144D29]" aria-hidden="true" />
              <span>Buka Jelajah UNJ Virtual Maps</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </motion.a>
            <span className="text-xs text-white/75 text-center lg:text-right">
              Tanpa login Google/Gmail · Gratis · Langsung di peramban
            </span>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
