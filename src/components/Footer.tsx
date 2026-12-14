import { ArrowUpRight } from 'lucide-react';
import { OFFICIAL_ASSETS, PageRoute, VIRTUAL_MAPS_URL } from '../data/campusData';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E8E3D4] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E8E3D4]">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#/beranda"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('beranda');
              }}
              className="inline-flex items-center gap-3"
            >
              <img
                src={OFFICIAL_ASSETS.appIcon}
                alt="Ikon Jelajah UNJ"
                className="w-9 h-9 rounded-lg object-cover border border-[#E8E3D4]"
              />
              <span className="font-display text-lg font-bold tracking-tight text-[#144D29]">
                Jelajah UNJ
              </span>
            </a>
            <p className="text-sm text-[#4A6052] leading-relaxed max-w-sm">
              Kenali Kampus, Temukan Arah. Halaman pratinjau resmi untuk peta virtual interaktif
              Universitas Negeri Jakarta — langsung akses tanpa login akun Google atau Gmail.
            </p>
            <p className="text-xs text-[#4A6052]">
              Kampus A · Jl. Rawamangun Muka, Pulo Gadung, Jakarta Timur 13220
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-[#112A1C]">Navigasi Pratinjau</h2>
            <ul className="space-y-2 text-sm text-[#4A6052]">
              <li>
                <a
                  href="#/beranda"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('beranda');
                  }}
                  className="hover:text-[#144D29] transition-colors"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#/beranda"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('beranda', 'fitur-unggulan');
                  }}
                  className="hover:text-[#144D29] transition-colors"
                >
                  3 Fitur Unggulan
                </a>
              </li>
              <li>
                <a
                  href="#/denah"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('denah');
                  }}
                  className="hover:text-[#144D29] transition-colors"
                >
                  Pratinjau Denah
                </a>
              </li>
              <li>
                <a
                  href="#/aplikasi"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('aplikasi');
                  }}
                  className="hover:text-[#144D29] transition-colors"
                >
                  Halaman Aplikasi
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-sm font-semibold text-[#112A1C]">Buka Aplikasi Resmi</h2>
            <p className="text-sm text-[#4A6052] leading-relaxed">
              Mulai jelajahi kampus ditemani karakter pendamping, cek info jam operasional gedung,
              dan kirim masukan melalui Koma-san.
            </p>
            <a
              href={VIRTUAL_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#144D29] hover:text-[#0D381D] transition-colors"
            >
              <span>jelajah-unj-virtual-maps-apps.vercel.app</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4A6052]">
          <p>© {new Date().getFullYear()} Jelajah UNJ · Universitas Negeri Jakarta</p>
          <p>Kenali Kampus · Temukan Arah · Tanpa Login Google/Gmail</p>
        </div>
      </div>
    </footer>
  );
}
