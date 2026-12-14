import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Clock,
  Compass,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  BuildingCategory,
  CAMPUS_SITES,
  CampusBuilding,
  KAMPUS_A_BUILDINGS,
  OFFICIAL_ASSETS,
  VIRTUAL_MAPS_URL,
} from '../data/campusData';

type FilterValue = 'semua' | BuildingCategory;

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FILTER_OPTIONS: { id: FilterValue; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'gedung', label: 'Gedung' },
  { id: 'fakultas', label: 'Fakultas' },
  { id: 'kantin', label: 'Kantin' },
  { id: 'musala', label: 'Musala' },
  { id: 'fasilitas', label: 'Fasilitas' },
];

export function DenahPage() {
  const [filter, setFilter] = useState<FilterValue>('semua');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(KAMPUS_A_BUILDINGS[0].id);
  const [zoom, setZoom] = useState<number>(1);

  const filteredBuildings = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return KAMPUS_A_BUILDINGS.filter((building) => {
      const matchesCategory = filter === 'semua' || building.category === filter;
      const matchesQuery =
        normalized.length === 0 ||
        building.name.toLowerCase().includes(normalized) ||
        building.code.toLowerCase().includes(normalized) ||
        building.zone.toLowerCase().includes(normalized) ||
        building.description.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  const selectedBuilding: CampusBuilding = useMemo(() => {
    return (
      KAMPUS_A_BUILDINGS.find((b) => b.id === selectedId) ?? KAMPUS_A_BUILDINGS[0]
    );
  }, [selectedId]);

  const handleZoomIn = () => setZoom((z) => Math.min(1.6, Number((z + 0.2).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(1, Number((z - 0.2).toFixed(2))));
  const handleZoomReset = () => setZoom(1);

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10 lg:py-14">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E8E3D4]"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#144D29] mb-2">
            Pratinjau Denah Kampus A · Jalan Pemuda – Jalan Rawamangun
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#112A1C]">
            Denah Kampus Universitas Negeri Jakarta
          </h1>
          <p className="mt-3 text-base text-[#4A6052] leading-relaxed">
            Lihat pratinjau peta resmi Kampus A UNJ beserta jam operasional dan fasilitas tiap
            gedung. Untuk navigasi rute interaktif langsung tanpa login, buka aplikasi Jelajah UNJ
            Virtual Maps.
          </p>
        </div>

        <a
          href={VIRTUAL_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold text-white bg-[#144D29] hover:bg-[#0D381D] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <span>Buka Peta Interaktif Penuh</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </motion.div>

      {/* Main Split: Official Map Preview + Preview Building Info Directory */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Official Kampus A Green & Gold Map with Zoom Controls (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="lg:col-span-7 rounded-2xl border border-[#C7DEC9] bg-[#E1EFE6] overflow-hidden"
        >
          <div className="px-5 py-3.5 border-b border-[#C7DEC9] bg-white/85 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[#4A6052] flex items-center gap-2">
              <span className="font-bold text-[#112A1C]">Peta Kampus A Rawamangun</span>
              <span aria-hidden="true">·</span>
              <span>Mode Pratinjau</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleZoomOut}
                aria-label="Perkecil denah"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#C7DEC9] bg-white text-[#112A1C] hover:border-[#144D29] hover:text-[#144D29] transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs text-[#112A1C] w-12 text-center tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label="Perbesar denah"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#C7DEC9] bg-white text-[#112A1C] hover:border-[#144D29] hover:text-[#144D29] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleZoomReset}
                aria-label="Reset ukuran denah"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#C7DEC9] bg-white text-[#112A1C] hover:border-[#144D29] hover:text-[#144D29] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="overflow-auto p-4 sm:p-6 max-h-[700px]">
            <div
              className="origin-top-left transition-transform duration-200 mx-auto max-w-[540px]"
              style={{ transform: `scale(${zoom})` }}
            >
              <img
                src={OFFICIAL_ASSETS.campusMap}
                alt="Denah resmi Kampus A Universitas Negeri Jakarta dari Jalan Pemuda hingga Jalan Rawamangun"
                className="w-full h-auto rounded-xl border border-[#C7DEC9] block"
              />
            </div>
          </div>

          <div className="px-5 py-3.5 border-t border-[#C7DEC9] bg-white flex flex-wrap items-center justify-between gap-3 text-xs text-[#4A6052]">
            <span>Gunakan tombol perbesar untuk membaca nama gedung lebih jelas</span>
            <a
              href={VIRTUAL_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#144D29] hover:underline"
            >
              Buka rute interaktif →
            </a>
          </div>
        </motion.div>

        {/* Right: Building Detail Preview (Jam Op & Fasilitas) + Filterable List (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5 space-y-6"
        >
          {/* Selected Building Preview Card */}
          <div className="rounded-2xl border border-[#E8E3D4] bg-white p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedBuilding.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="space-y-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#4A6052]">
                    <span className="font-mono font-semibold text-[#144D29]">{selectedBuilding.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedBuilding.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedBuilding.zone}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#112A1C] mt-2">
                    {selectedBuilding.name}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#4A6052] leading-relaxed">
                    {selectedBuilding.description}
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#E8E3D4] text-sm">
                  <div>
                    <dt className="text-xs text-[#4A6052] inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#144D29]" aria-hidden="true" />
                      Jam Operasional
                    </dt>
                    <dd className="font-semibold text-[#112A1C] mt-1 tabular-nums">
                      {selectedBuilding.hours}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4A6052]">Patokan Akses</dt>
                    <dd className="font-medium text-[#112A1C] mt-1">
                      {selectedBuilding.gateAccess}
                    </dd>
                  </div>
                </dl>

                <div>
                  <h3 className="text-xs font-semibold text-[#4A6052] mb-2">Fasilitas Tersedia</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-[#112A1C]">
                    {selectedBuilding.facilities.map((item) => (
                      <li key={item} className="truncate">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={VIRTUAL_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-white bg-[#144D29] hover:bg-[#0D381D] rounded-xl transition-colors duration-150"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Buka Lokasi Ini di Aplikasi</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Filter & Search Preview List */}
          <div className="rounded-2xl border border-[#E8E3D4] bg-white overflow-hidden">
            <div className="p-4 border-b border-[#E8E3D4] bg-[#FAF8F0] space-y-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#4A6052] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari gedung, fakultas, kantin..."
                  aria-label="Cari lokasi kampus"
                  className="w-full min-h-[42px] pl-9 pr-3 py-2 text-sm bg-white border border-[#E8E3D4] rounded-xl text-[#112A1C] placeholder:text-[#4A6052]/70 focus:outline-none focus:border-[#144D29]"
                />
              </div>

              <div
                role="tablist"
                aria-label="Filter kategori lokasi"
                className="flex flex-wrap gap-1.5"
              >
                {FILTER_OPTIONS.map((option) => {
                  const active = filter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(option.id)}
                      className={`min-h-[34px] px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#144D29] text-white'
                          : 'bg-[#F2C94C] text-[#112A1C] hover:bg-[#E5B935]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredBuildings.length === 0 ? (
              <div className="p-6 text-center space-y-2">
                <p className="text-sm font-medium text-[#112A1C]">
                  Lokasi tidak ditemukan pada pratinjau.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter('semua');
                    setQuery('');
                  }}
                  className="text-xs font-bold text-[#144D29] hover:underline cursor-pointer"
                >
                  Tampilkan semua lokasi
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#E8E3D4] max-h-[300px] overflow-y-auto">
                {filteredBuildings.map((building) => {
                  const active = building.id === selectedBuilding.id;
                  return (
                    <button
                      key={building.id}
                      type="button"
                      onClick={() => setSelectedId(building.id)}
                      className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer ${
                        active ? 'bg-[#E1EFE6]' : 'hover:bg-[#FAF8F0]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p
                          className={`text-sm truncate ${
                            active ? 'font-bold text-[#144D29]' : 'font-medium text-[#112A1C]'
                          }`}
                        >
                          {building.name}
                        </p>
                        <p className="text-xs text-[#4A6052] truncate mt-0.5 tabular-nums">
                          {building.hours} · {building.zone}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#4A6052] shrink-0">
                        {building.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Ringkasan Kawasan Kampus UNJ */}
      <section className="mt-16 pt-12 border-t border-[#E8E3D4]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <p className="text-sm font-semibold text-[#144D29] mb-1.5">Sebaran Wilayah</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#112A1C]">
              Empat Kawasan Kampus Universitas Negeri Jakarta
            </h2>
          </div>
          <a
            href={VIRTUAL_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#144D29] hover:text-[#0D381D] whitespace-nowrap shrink-0"
          >
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Buka Jelajah UNJ Virtual Maps</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAMPUS_SITES.map((site, idx) => (
            <motion.div
              key={site.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-[#E8E3D4] bg-white p-5 space-y-2"
            >
              <p className="font-mono text-xs font-semibold text-[#144D29]">{site.code}</p>
              <h3 className="font-display text-lg font-bold text-[#112A1C]">{site.name}</h3>
              <p className="text-xs text-[#4A6052] leading-relaxed">{site.address}</p>
              <p className="text-xs text-[#112A1C] font-medium pt-2 border-t border-[#E8E3D4]">
                {site.focus}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
