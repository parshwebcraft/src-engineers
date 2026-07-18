'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Zap, Factory, Lightbulb, ClipboardCheck, Boxes, Wrench,
  Users, ShieldCheck, HardHat, Settings,
  Landmark, Building2, Home, Construction,
  ArrowRight, Phone, MessageCircle, Mail, ChevronLeft, ChevronRight,
  Download,
} from 'lucide-react';
import { SERVICES, WHY_CHOOSE_US, STATS, INDUSTRIES, COMPANY } from '@/lib/data';
import Counter from '@/components/Counter';
import ClientCarousel from '@/components/ClientCarousel';
import { useQuote } from '@/components/Shell';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap, Factory, Lightbulb, ClipboardCheck, Boxes, Wrench,
  Users, ShieldCheck, HardHat, Settings,
  Landmark, Building2, Home, Construction,
};

// Hero quick service icons (matching reference image)
const HERO_SERVICES = [
  { icon: Zap, label: 'HT/LT Electrical\nContracting' },
  { icon: Factory, label: 'Substations &\nTransformers' },
  { icon: ClipboardCheck, label: 'Testing &\nCommissioning' },
  { icon: Lightbulb, label: 'Electrical\nConsultancy' },
];

export default function HomePage() {
  const onQuoteClick = useQuote();
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (dir: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const card = sliderRef.current.querySelector('.service-card') as HTMLElement;
    const scrollAmt = card ? card.offsetWidth + 24 : 320;
    sliderRef.current.scrollBy({ left: dir === 'right' ? scrollAmt : -scrollAmt, behavior: 'smooth' });
  };

  return (
    <>
      {/* ========== HERO ========== */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        {/* Overlay: strong on left, fades to transparent on right */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(105deg, rgba(11,11,11,0.97) 0%, rgba(11,11,11,0.92) 40%, rgba(11,11,11,0.55) 65%, rgba(11,11,11,0.15) 100%)'
        }} />

        {/* Content row */}
        <div className="relative z-10 flex-1 flex items-center">
          <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 flex flex-col lg:flex-row items-stretch justify-between gap-8 pt-28 pb-8">

            {/* LEFT — main content */}
            <div className="flex-1 max-w-2xl flex flex-col justify-center">
              {/* Label */}
              <p className="text-gold text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-4">
                Engineering Excellence
              </p>

              {/* Heading */}
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-4 leading-none">
                <span className="text-white">SRS </span>
                <span className="text-gold">ENGINEERS</span>
              </h1>

              {/* Tagline */}
              <p className="text-lg sm:text-xl text-white font-medium mb-5">
                {COMPANY.tagline}
              </p>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8 max-w-lg">
                We are a leading electrical contracting and consultancy company delivering
                innovative, reliable and cost-effective solutions for industrial, commercial
                and infrastructure projects.
              </p>

              {/* Quick service icons row */}
              <div className="flex flex-wrap gap-x-6 gap-y-4 mb-10">
                {HERO_SERVICES.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={i} className="flex items-center gap-2.5 group">
                      <div className="w-10 h-10 border border-gold/40 rounded flex items-center justify-center group-hover:bg-gold/10 transition-colors shrink-0">
                        <Icon className="w-5 h-5 text-gold" />
                      </div>
                      <span className="text-[11px] text-gray-300 leading-tight whitespace-pre-line">
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onQuoteClick}
                  className="flex items-center justify-center gap-2 px-7 py-3.5 gold-gradient text-black font-semibold text-sm tracking-wide border border-transparent hover:border-gold hover:text-gold hover:bg-none transition-all duration-300"
                >
                  REQUEST A QUOTE <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/projects"
                  className="flex items-center justify-center gap-2 px-7 py-3.5 border border-white text-white font-semibold text-sm tracking-wide hover:bg-white hover:text-black transition-all duration-300"
                >
                  VIEW OUR PROJECTS <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="/srs-company-profile.pdf"
                  download="SRS_Engineers_Company_Profile.pdf"
                  className="flex items-center justify-center gap-2 px-7 py-3.5 border border-gold text-gold font-semibold text-sm tracking-wide hover:bg-gold hover:text-black transition-all duration-300"
                >
                  DOWNLOAD PROFILE <Download className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* RIGHT — contact info panel */}
            <div className="hidden lg:flex flex-col justify-center w-72 shrink-0">
              <div className="flex flex-col divide-y divide-white/10 border border-white/10 bg-black/60 backdrop-blur-sm">
                {/* Call */}
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-center gap-4 px-6 py-5 hover:bg-gold/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center shrink-0 group-hover:bg-gold/10 transition-colors">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">Call Us</p>
                    <p className="text-gold text-sm">{COMPANY.phone}</p>
                  </div>
                </a>
                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 px-6 py-5 hover:bg-gold/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center shrink-0 group-hover:bg-gold/10 transition-colors">
                    <MessageCircle className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">WhatsApp</p>
                    <p className="text-gold text-sm">Chat with us</p>
                  </div>
                </a>
                {/* Email */}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-4 px-6 py-5 hover:bg-gold/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center shrink-0 group-hover:bg-gold/10 transition-colors">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">Email Us</p>
                    <p className="text-gold text-xs break-all">{COMPANY.email}</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="bg-[#0B0B0B] border-t border-gold/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
            {WHY_CHOOSE_US.map((item, i) => {
              const Icon = iconMap[item.icon];
              return (
                <div
                  key={i}
                  className="flex flex-col items-center text-center px-8 py-12 group hover:bg-gold/5 transition-colors duration-300"
                >
                  <div className="mb-5">
                    {Icon && (
                      <Icon className="w-12 h-12 text-gold group-hover:scale-110 transition-transform duration-300" />
                    )}
                  </div>
                  <h3 className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== SERVICES CAROUSEL ========== */}
      <section className="py-20 bg-[#0B0B0B]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-3">Our Services</p>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">What We Do</h2>
            <div className="gold-divider mx-auto" />
          </div>

          {/* Carousel wrapper */}
          <div className="relative">
            {/* Prev button */}
            <button
              onClick={() => scrollSlider('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 w-10 h-10 rounded-full bg-[#0B0B0B] border border-gold/40 hidden xl:flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Scrollable row / Grid */}
            <div
              ref={sliderRef}
              className="flex xl:grid xl:grid-cols-6 gap-6 overflow-x-auto xl:overflow-x-visible scrollbar-hide pb-2 snap-x snap-mandatory xl:snap-none"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {SERVICES.map((service, i) => {
                const Icon = iconMap[service.icon];
                return (
                  <Link
                    key={i}
                    href={`/services#${service.slug}`}
                    className="service-card flex-shrink-0 xl:flex-shrink-0 snap-start w-[260px] sm:w-[280px] xl:w-full border border-white/10 bg-[#0f0f0f] p-6 group hover:border-gold/50 transition-all duration-300 flex flex-col items-center text-center justify-start"
                  >
                    <div className="mb-6 flex justify-center">
                      {Icon && (
                        <Icon className="w-12 h-12 text-gold group-hover:scale-110 transition-transform duration-300" />
                      )}
                    </div>
                    <h3 className="text-white font-bold text-base mb-3 group-hover:text-gold transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{service.short}</p>
                  </Link>
                );
              })}
            </div>

            {/* Next button */}
            <button
              onClick={() => scrollSlider('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 w-10 h-10 rounded-full bg-[#0B0B0B] border border-gold/40 hidden xl:flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section className="py-20 bg-[#111111] border-y border-gold/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 lg:divide-x divide-gold/10">
            {STATS.map((stat, i) => (
              <div key={i} className="py-4 lg:py-0">
                <Counter value={stat.value} suffix={stat.suffix} label={stat.label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== INDUSTRIES ========== */}
      <section className="py-20 sm:py-28 bg-[#0B0B0B]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="text-center mb-16">
            <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-3">Industries We Serve</p>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">Powering Every Sector</h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((item, i) => {
              const Icon = iconMap[item.icon];
              return (
                <div key={i} className="flex items-start gap-5 p-8 border border-gold/15 bg-[#0f0f0f] group hover:border-gold/40 transition-all duration-300 card-hover">
                  <div className="w-14 h-14 border border-gold/30 flex items-center justify-center shrink-0 group-hover:bg-gold/10 transition-colors">
                    {Icon && <Icon className="w-7 h-7 text-gold" />}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ========== CLIENTS ========== */}
      <section className="py-20 bg-[#0B0B0B] border-t border-gold/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-3">Our Clients</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Trusted by Leading Organizations</h2>
            <div className="gold-divider mx-auto" />
          </div>
          <ClientCarousel />
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-20 bg-[#111111] border-t border-gold/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <p className="text-gold text-xs font-bold tracking-[0.25em] uppercase mb-4">Get Started</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Power Your Next Project?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            From government infrastructure to industrial plants, SRS Engineers delivers excellence
            at every step. Let&apos;s discuss your requirements.
          </p>
          <button
            onClick={onQuoteClick}
            className="inline-flex items-center gap-2 px-10 py-4 border border-gold text-gold font-semibold tracking-wide hover:bg-gold hover:text-black transition-all duration-300"
          >
            Request A Quote <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </>
  );
}
