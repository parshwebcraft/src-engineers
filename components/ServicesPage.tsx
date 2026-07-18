'use client';

import { useQuote } from '@/components/Shell';
import { SERVICES } from '@/lib/data';
import {
  Zap, Factory, Lightbulb, ClipboardCheck, Boxes, Wrench,
  ArrowRight, CheckCircle,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap, Factory, Lightbulb, ClipboardCheck, Boxes, Wrench,
};

export default function ServicesPage() {
  const openQuote = useQuote();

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
          <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">Our Services</p>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
            Comprehensive <span className="text-gradient-gold">Electrical Solutions</span>
          </h1>
          <div className="gold-divider mx-auto" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6">
            From HT/LT contracting to panel manufacturing and AMC, we deliver end-to-end electrical
            services for government, industrial, and commercial clients across India.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {SERVICES.map((service, i) => {
              const Icon = iconMap[service.icon];
              const isEven = i % 2 === 0;
              return (
                <div
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-24 grid lg:grid-cols-2 gap-12 items-center"
                >
                  {/* Visual */}
                  <div className={`relative ${isEven ? '' : 'lg:order-2'}`}>
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-gold/20 bg-[#161616] flex items-center justify-center relative group">
                      <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent" />
                      {Icon && (
                        <Icon className="w-32 h-32 text-gold/30 group-hover:text-gold/50 group-hover:scale-110 transition-all duration-500" />
                      )}
                      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                        <div className="text-gold font-semibold text-sm tracking-wide uppercase">
                          Service {String(i + 1).padStart(2, '0')}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={isEven ? '' : 'lg:order-1'}>
                    <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mb-5">
                      {Icon && <Icon className="w-7 h-7 text-black" />}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{service.title}</h2>
                    <p className="text-gray-400 leading-relaxed mb-6">{service.description}</p>

                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-gold uppercase tracking-wide mb-3">Key Benefits</h3>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {service.benefits.map((b, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-300">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-gold uppercase tracking-wide mb-3">Industries Served</h3>
                      <div className="flex flex-wrap gap-2">
                        {service.industries.map((ind, idx) => (
                          <span key={idx} className="px-3 py-1.5 rounded-full border border-gold/20 text-xs text-gold bg-gold/5">
                            {ind}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={openQuote}
                      className="inline-flex items-center gap-2 text-gold font-medium hover:gap-3 transition-all"
                    >
                      Request a Quote for this service <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-10 sm:p-16 text-center gold-glow">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Need a Custom <span className="text-gradient-gold">Solution?</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Every project is unique. Let our engineers design a tailored electrical solution for your
              specific requirements.
            </p>
            <button
              onClick={openQuote}
              className="px-10 py-4 gold-gradient text-black font-semibold rounded-full hover:scale-105 transition-all duration-300"
            >
              Request A Quote
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
