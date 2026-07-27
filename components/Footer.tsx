'use client';

import Link from 'next/link';
import { Zap, MapPin, Phone, Mail, MessageCircle, Clock, Facebook, Linkedin, Twitter, Instagram } from 'lucide-react';
import { COMPANY, NAV_LINKS, SERVICES } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t border-gold/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center mb-4 group -ml-2">
              <img
                src="/logo.png"
                alt="SRS Engineers Logo"
                className="h-20 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              {COMPANY.tagline} A leading government electrical contracting company based in {COMPANY.location}.
            </p>
            <div className="flex gap-3">
              {[Facebook, Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-gold/70 hover:bg-gold hover:text-black transition-all duration-300"
                  aria-label="Social media"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Quick Links</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-gold transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Services</h3>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-sm text-gray-400 hover:text-gold transition-colors duration-200"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <span className="text-sm text-gray-400">{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href={`tel:${COMPANY.phoneRaw}`} className="text-sm text-gray-400 hover:text-gold transition-colors">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="text-sm text-gray-400 hover:text-gold transition-colors">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-gold transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span className="text-sm text-gray-400">{COMPANY.hours}</span>
              </li>
            </ul>
          </div>

          {/* Map Card */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Our Location</h3>
            <div className="rounded-xl overflow-hidden border border-gold/20 shadow-md h-[180px] bg-[#161616] p-1">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.2023704198696!2d73.82041869999999!3d18.609965300000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b90017bb416f%3A0xc3835892e2b71148!2sSRS%20ENGINEERS%20Office!5e0!3m2!1sen!2sin!4v1785160250851!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.6) invert(0.9)', borderRadius: '0.5rem' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SRS Engineers Location"
              />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-gold/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved. | {COMPANY.location}
          </p>
          <p className="text-sm text-gray-500 text-center sm:text-right">
            Developed by{' '}
            <a
              href="https://www.parshwebcraft.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/80 hover:text-gold hover:underline transition-all font-medium"
            >
              ParshWebCraft
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
