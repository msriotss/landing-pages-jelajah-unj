import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { DenahPage } from './components/DenahPage';
import { AplikasiPage } from './components/AplikasiPage';
import { Navbar } from './components/Navbar';
import { PageRoute } from './data/campusData';

const VALID_ROUTES: PageRoute[] = ['beranda', 'denah', 'aplikasi'];

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageRoute;
  return VALID_ROUTES.includes(raw) ? raw : 'beranda';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute());

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/beranda');
    }

    const handleHashChange = () => {
      setCurrentPage(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    const targetHash = `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF8F0] text-[#112A1C]">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

        <main className="flex-1">
          {currentPage === 'beranda' && <LandingPage onNavigate={handleNavigate} />}
          {currentPage === 'denah' && <DenahPage />}
          {currentPage === 'aplikasi' && <AplikasiPage />}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
