'use client';

import { useQuote } from '@/components/Shell';
import { COMPANY, TIMELINE, CORE_VALUES } from '@/lib/data';
import {
  Target, Eye, Award, Users, Lightbulb, ShieldCheck, HardHat, Clock,
  MapPin, CheckCircle, Zap, Download,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Target, Eye, Award, Users, Lightbulb, ShieldCheck, HardHat, Clock,
};

export default function AboutPage() {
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
          <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">About Us</p>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
            Engineering <span className="text-gradient-gold">Excellence</span>
          </h1>
          <div className="gold-divider mx-auto" />
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">Who We Are</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                A Trusted Name in Government Electrical Contracting
              </h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                {COMPANY.name} is a premier Government Electrical Contracting and Consultancy Company
                headquartered in {COMPANY.location}. Since our inception in 2008, we have been at the
                forefront of delivering reliable, innovative, and cost-effective electrical solutions
                for government departments, industrial clients, EPC contractors, and infrastructure
                companies.
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                With a team of highly skilled engineers and technicians, we have successfully completed
                over 250 projects across 15 states in India. Our commitment to quality, safety, and
                on-time delivery has earned us the trust of leading government and private organizations.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {['ISO 9001:2015', 'CPWD Class I', 'MSME Registered', 'Pan India Operations'].map((tag) => (
                  <span key={tag} className="px-4 py-2 rounded-full border border-gold/30 text-sm text-gold bg-gold/5">
                    {tag}
                  </span>
                ))}
              </div>
              <div>
                <a
                  href="/srs-company-profile.pdf"
                  download="SRS_Engineers_Company_Profile.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold text-black border border-gold font-semibold tracking-wide rounded hover:bg-transparent hover:text-gold transition-all duration-300 text-sm"
                >
                  <Download className="w-4.5 h-4.5" />
                  DOWNLOAD COMPANY PROFILE
                </a>
              </div>
            </div>
            <div className="relative">
              <div
                className="rounded-2xl overflow-hidden h-[400px] bg-cover bg-center border border-gold/20"
                style={{
                  backgroundImage:
                    "url('https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=1200')",
                }}
              />
              <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-6 max-w-[200px]">
                <div className="text-3xl font-bold text-gradient-gold">18+</div>
                <div className="text-sm text-gray-400">Years of Engineering Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">Our Story</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">From Pune to Pan India</h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="space-y-4 text-gray-400 leading-relaxed">
            <p>
              Founded in 2008 in Pune, Maharashtra, SRS Engineers began as a small electrical contracting
              firm with a vision to serve government departments with reliable and professional electrical
              solutions. Our founders, with decades of combined experience in electrical engineering,
              recognized the need for a contractor that combined technical expertise with unwavering
              commitment to quality and safety.
            </p>
            <p>
              Over the years, we have grown from a local Pune-based contractor to a Pan India operation,
              serving clients across 15 states. Our journey has been marked by significant milestones —
              obtaining CPWD Class I license, achieving ISO 9001 certification, setting up our own panel
              manufacturing unit, and crossing the 250-project milestone.
            </p>
            <p>
              Today, SRS Engineers stands as a trusted partner for government departments, industrial
              giants, and infrastructure leaders, delivering excellence in every project we undertake.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card card-hover rounded-2xl p-10">
              <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To be India's most trusted and preferred government electrical contracting company,
                recognized for engineering excellence, innovation, and unwavering commitment to powering
                the nation's infrastructure and industrial growth.
              </p>
            </div>
            <div className="glass-card card-hover rounded-2xl p-10">
              <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To deliver reliable, innovative, and cost-effective electrical solutions that exceed
                client expectations, while maintaining the highest standards of safety, quality, and
                environmental responsibility across every project we undertake.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">Core Values</p>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">What We Stand For</h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((value, i) => {
              const Icon = iconMap[value.icon];
              return (
                <div key={i} className="glass-card card-hover rounded-2xl p-8 group">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5 group-hover:gold-gradient transition-all duration-300">
                    {Icon && <Icon className="w-7 h-7 text-gold group-hover:text-black transition-colors duration-300" />}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">{value.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose SRS */}
      <section className="py-20 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">Why Choose SRS Engineers</p>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">The SRS Advantage</h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              'Government-approved electrical contractor with Class I licenses',
              '18+ years of experience in electrical contracting',
              '250+ projects completed across 15 states',
              'In-house panel manufacturing facility',
              'ISO 9001:2015 certified quality management',
              'Dedicated team of 50+ engineers and technicians',
              '24/7 support and rapid emergency response',
              'Zero-compromise safety culture on all sites',
            ].map((point, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl hover:bg-gold/5 transition-colors">
                <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-gray-300">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">Our Journey</p>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">Timeline of Growth</h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-gold via-gold/50 to-transparent -translate-x-1/2" />
            <div className="space-y-12">
              {TIMELINE.map((item, i) => (
                <div
                  key={i}
                  className={`relative flex items-center gap-6 ${
                    i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 sm:left-1/2 w-4 h-4 rounded-full gold-gradient -translate-x-1/2 border-4 border-[#111111] z-10" />
                  {/* Content */}
                  <div className={`sm:w-1/2 pl-12 sm:pl-0 ${i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12'}`}>
                    <div className="glass-card card-hover rounded-2xl p-6">
                      <div className="text-gold font-bold text-xl mb-2">{item.year}</div>
                      <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0B0B0B]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-10 sm:p-16 text-center gold-glow">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Partner with <span className="text-gradient-gold">Excellence</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Discover why government departments and industry leaders trust SRS Engineers for their
              critical electrical projects.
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
