'use client';

import { useQuote } from '@/components/Shell';
import { CERTIFICATIONS } from '@/lib/data';
import { Award, CheckCircle } from 'lucide-react';

export default function CertificationsPage() {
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
          <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">Certifications</p>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
            Approved & <span className="text-gradient-gold">Certified</span>
          </h1>
          <div className="gold-divider mx-auto" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6">
            Our government approvals, licenses, and certifications reflect our commitment to
            maintaining the highest standards of quality and compliance.
          </p>
        </div>
      </section>

      {/* Certifications List */}
      <section className="py-20 bg-[#0B0B0B]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold/20">
            <div className="space-y-2">
              {CERTIFICATIONS.map((cert, i) => (
                <div key={i} className="flex items-center gap-4 py-4 border-b border-gold/10 last:border-0 hover:bg-gold/5 px-4 rounded-xl transition-all duration-200">
                  <Award className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-gray-200 font-medium text-base sm:text-lg leading-relaxed">{cert.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">Compliance</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Standards We Uphold</h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {[
              'ISI-marked materials and equipment',
              'Indian Electricity Rules compliance',
              'CEA safety standards adherence',
              'BIS-certified manufacturing processes',
              'Environmental clearance compliance',
              'ISO 9001:2015 quality management',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl hover:bg-gold/5 transition-colors">
                <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0B0B0B]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-10 sm:p-16 text-center gold-glow">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Verified. Certified. <span className="text-gradient-gold">Trusted.</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Our certifications are your assurance of quality. Partner with a certified government
              electrical contractor for your next project.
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
