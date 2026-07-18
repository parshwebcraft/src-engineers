'use client';

import { useState, useMemo } from 'react';
import { Search, MapPin, Wrench, X } from 'lucide-react';
import { PROJECTS } from '@/lib/data';

const PROJECT_IMAGES: Record<string, string> = {
  substation: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  'power-line': 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  panel: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  government: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  transformer: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  metro: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  solar: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  industrial: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  'it-park': 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  substation2: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  consultancy: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  panel2: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  cable: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  testing: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  hospital: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  substation3: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  commercial: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  amc: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  transformer2: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  infrastructure: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  panel3: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  commissioning: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  quarters: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  distribution: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
  sez: 'https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=800',
};

const LOCATIONS = ['All Locations', ...Array.from(new Set(PROJECTS.map((p) => p.location)))];
const WORK_TYPES = ['All Types', ...Array.from(new Set(PROJECTS.map((p) => p.workType)))];

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('All Locations');
  const [workTypeFilter, setWorkTypeFilter] = useState('All Types');
  const [selected, setSelected] = useState<(typeof PROJECTS)[0] | null>(null);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesLocation = locationFilter === 'All Locations' || p.location === locationFilter;
      const matchesType = workTypeFilter === 'All Types' || p.workType === workTypeFilter;
      return matchesSearch && matchesLocation && matchesType;
    });
  }, [search, locationFilter, workTypeFilter]);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=1920')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B] via-[#0B0B0B]/80 to-[#0B0B0B]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">Our Projects</p>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
            Project <span className="text-gradient-gold">Showcase</span>
          </h1>
          <div className="gold-divider mx-auto" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6">
            Explore our portfolio of 250+ completed projects across India — from government
            substations to industrial power distribution systems.
          </p>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-16 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="mb-10 space-y-4">
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#161616] border border-gold/20 rounded-full pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-all"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="bg-[#161616] border border-gold/20 rounded-full px-5 py-2.5 text-sm text-white focus:border-gold outline-none cursor-pointer"
              >
                {LOCATIONS.map((l) => (
                  <option key={l} value={l} className="bg-[#161616]">
                    {l}
                  </option>
                ))}
              </select>
              <select
                value={workTypeFilter}
                onChange={(e) => setWorkTypeFilter(e.target.value)}
                className="bg-[#161616] border border-gold/20 rounded-full px-5 py-2.5 text-sm text-white focus:border-gold outline-none cursor-pointer"
              >
                {WORK_TYPES.map((t) => (
                  <option key={t} value={t} className="bg-[#161616]">
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-sm text-gray-500">
              Showing {filtered.length} of {PROJECTS.length} projects
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <div
                key={i}
                onClick={() => setSelected(project)}
                className="glass-card card-hover rounded-2xl overflow-hidden cursor-pointer group"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-semibold">
                      {project.workType}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-gold transition-colors">
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <MapPin className="w-4 h-4 text-gold" />
                    {project.location}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No projects found matching your filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelected(null)}
        >
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />
          <div
            className="relative bg-[#111111] border border-gold/30 rounded-2xl max-w-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 flex items-center justify-center text-white hover:text-gold transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="p-8">
              <span className="inline-block px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-semibold mb-4">
                {selected.workType}
              </span>
              <h2 className="text-2xl font-bold text-white mb-6">{selected.name}</h2>
              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gold/10">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Location</p>
                  <p className="text-white flex items-center gap-1.5 text-sm">
                    <MapPin className="w-4 h-4 text-gold" /> {selected.location}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Work Type</p>
                  <p className="text-white flex items-center gap-1.5 text-sm">
                    <Wrench className="w-4 h-4 text-gold" /> {selected.workType}
                  </p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                {selected.description || `This project was executed by SRS Engineers with full compliance to government standards and safety protocols. Our team handled design, supply, installation, testing, and commissioning, delivering the project on time and within budget.`}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
