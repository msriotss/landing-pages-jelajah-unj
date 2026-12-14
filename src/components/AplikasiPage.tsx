import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { OFFICIAL_ASSETS, VIRTUAL_MAPS_URL } from '../data/campusData';

type ViewportMode = 'desktop' | 'mobile';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const APP_HIGHLIGHTS = [
  {
    index: '01.',
    title: 'Tanpa Login Google atau Gmail',
    description:
      'Buka aplikasi dan langsung jelajahi Kampus A UNJ tanpa masuk akun, tanpa pendaftaran, dan tanpa pengumpulan data pribadi.',
  },
  {
    index: '02.',
    title: 'Karakter Pendamping & Info Lengkap Gedung',
    description:
      'Kustomisasi karakter pendamping favoritmu sambil mengecek jam operasional serta fasilitas yang tersedia di setiap lokasi.',
  },
  {
    index: '03.',
    title: 'Koma-san (Kotak Masukan & Saran)',
    description:
      'Gunakan menu Koma-san langsung di dalam aplikasi untuk mengirimkan kritik, saran, atau masukan pengembangan Jelajah UNJ.',
  },
];

export function AplikasiPage() {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [copied, setCopied] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(VIRTUAL_MAPS_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = VIRTUAL_MAPS_URL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10 lg:py-14">
      {/* Header with Official App Icon */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E8E3D4]"
      >
        <div className="flex items-start gap-4 max-w-2xl">
          <img
            src={OFFICIAL_ASSETS.appIcon}
            alt="Ikon resmi aplikasi Jelajah UNJ Virtual Maps"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-[#E8E3D4] shrink-0 mt-1"
          />
          <div>
            <p className="text-sm font-semibold text-[#144D29] mb-1.5">
              Aplikasi Web Resmi · Tanpa Login Akun Google / Gmail
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#112A1C]">
              Pratinjau Aplikasi Jelajah UNJ Virtual Maps
            </h1>
            <p className="mt-3 text-base text-[#4A6052] leading-relaxed">
              Coba langsung tampilan aplikasi resmi di bawah ini atau luncurkan dalam tab layar
              penuh untuk menikmati seluruh fitur peta virtual, karakter pendamping, dan Koma-san.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-bold text-[#112A1C] bg-[#F2C94C] hover:bg-[#E5B935] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#144D29] shrink-0" aria-hidden="true" />
                <span>Tautan Disalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#144D29] shrink-0" aria-hidden="true" />
                <span>Salin Tautan</span>
              </>
            )}
          </button>

          <a
            href={VIRTUAL_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-white bg-[#144D29] hover:bg-[#0D381D] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Buka Layar Penuh</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* Live App Preview Frame */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
        className="mt-8 rounded-2xl border border-[#C7DEC9] bg-white overflow-hidden"
      >
        <div className="px-5 py-3.5 border-b border-[#C7DEC9] bg-[#E1EFE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-bold text-[#112A1C] shrink-0">Tautan Resmi</span>
            <a
              href={VIRTUAL_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[#144D29] hover:underline truncate"
            >
              {VIRTUAL_MAPS_URL}
            </a>
          </div>

          <div
            role="group"
            aria-label="Pilih ukuran pratinjau"
            className="inline-flex items-center gap-1 p-1 bg-white rounded-xl border border-[#C7DEC9] self-start sm:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewport === 'desktop'
                  ? 'bg-[#144D29] text-white'
                  : 'text-[#4A6052] hover:text-[#112A1C]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewport === 'mobile'
                  ? 'bg-[#144D29] text-white'
                  : 'text-[#4A6052] hover:text-[#112A1C]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ponsel</span>
            </button>
          </div>
        </div>

        <div className="bg-[#FAF8F0] p-4 sm:p-6 flex justify-center">
          <div
            className={`relative bg-white rounded-2xl overflow-hidden border border-[#E8E3D4] transition-all duration-200 ${
              viewport === 'desktop' ? 'w-full h-[660px]' : 'w-full max-w-[400px] h-[680px]'
            }`}
          >
            {!iframeLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAF8F0] p-6 text-center z-10">
                <p className="font-display text-lg font-bold text-[#112A1C]">
                  Memuat Jelajah UNJ Virtual Maps...
                </p>
                <p className="text-sm text-[#4A6052] mt-1.5 max-w-md">
                  Menghubungkan ke aplikasi peta virtual Universitas Negeri Jakarta tanpa login.
                </p>
                <a
                  href={VIRTUAL_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#144D29] hover:underline"
                >
                  <span>Atau buka langsung di tab baru</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}

            <iframe
              src={VIRTUAL_MAPS_URL}
              title="Jelajah UNJ Virtual Maps — Aplikasi Peta Virtual Universitas Negeri Jakarta"
              onLoad={() => setIframeLoaded(true)}
              className="w-full h-full border-0"
              allow="geolocation; fullscreen"
              loading="eager"
            />
          </div>
        </div>

        <div className="px-5 py-4 border-t border-[#E8E3D4] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#4A6052]">
          <p>
            Seluruh fitur (Kustomisasi Karakter, Info Gedung & Koma-san) berjalan langsung di
            tautan aplikasi resmi tanpa akun Google/Gmail.
          </p>
          <a
            href={VIRTUAL_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-[#144D29] hover:text-[#0D381D] whitespace-nowrap shrink-0"
          >
            <span>Buka di tab baru</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </motion.section>

      {/* Summary of what users get in the app */}
      <section className="mt-16 pt-12 border-t border-[#E8E3D4]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="max-w-2xl mb-10"
        >
          <p className="text-sm font-semibold text-[#144D29] mb-1.5">Ringkasan Aplikasi</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#112A1C]">
            Semua yang dapat Anda jelajahi di Jelajah UNJ Virtual Maps
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {APP_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1, ease: EASE_OUT_EXPO }}
              className="space-y-2.5 pt-5 border-t border-[#E8E3D4]"
            >
              <p className="font-mono text-sm font-semibold text-[#144D29] tabular-nums">
                {item.index}
              </p>
              <h3 className="font-display text-lg font-bold text-[#112A1C]">{item.title}</h3>
              <p className="text-sm text-[#4A6052] leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
