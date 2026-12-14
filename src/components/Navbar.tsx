import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PageRoute, VIRTUAL_MAPS_URL } from '../data/campusData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const NAV_ITEMS: { id: string; page: PageRoute; sectionId?: string; label: string }[] = [
  { id: 'beranda', page: 'beranda', label: 'Beranda' },
  { id: 'fitur', page: 'beranda', sectionId: 'fitur-unggulan', label: 'Fitur' },
  { id: 'denah', page: 'denah', label: 'Denah' },
  { id: 'aplikasi', page: 'aplikasi', label: 'Aplikasi' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const handleSelect = (page: PageRoute, sectionId?: string) => {
    onNavigate(page, sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#144D29] text-white border-b border-[#0D381D]">
      <div className="max-w-[1200px] mx-auto h-full px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean text wordmark */}
        <a
          href="#/beranda"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('beranda');
          }}
          className="font-display text-xl font-bold tracking-tight text-white hover:text-[#F2C94C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2C94C]"
        >
          Jelajah UNJ
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = !item.sectionId && currentPage === item.page;
            return (
              <a
                key={item.id}
                href={`#/${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.page, item.sectionId);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2C94C] ${
                  isActive
                    ? 'text-[#F2C94C] font-semibold'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[21px] h-[3px] bg-[#F2C94C]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={VIRTUAL_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-[#112A1C] bg-[#F2C94C] hover:bg-[#E5B935] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Mulai Jelajah</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-[#0D381D] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C94C]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Crisp scroll reading progress bar (compositor-only scaleX) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2.5px] bg-[#F2C94C] origin-left"
      />

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#144D29] border-b border-[#0D381D] px-6 py-4">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = !item.sectionId && currentPage === item.page;
              return (
                <a
                  key={item.id}
                  href={`#/${item.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.page, item.sectionId);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#0D381D] text-[#F2C94C] font-semibold'
                      : 'text-white/90 hover:bg-[#0D381D] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={VIRTUAL_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-bold text-[#112A1C] bg-[#F2C94C] hover:bg-[#E5B935] rounded-lg transition-colors duration-150"
            >
              <span>Mulai Jelajah</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
