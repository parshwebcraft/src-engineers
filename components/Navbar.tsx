'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ClipboardList } from 'lucide-react';
import { NAV_LINKS, COMPANY } from '@/lib/data';

interface NavbarProps {
  onQuoteClick: () => void;
}

export default function Navbar({ onQuoteClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0B0B0B]/96 backdrop-blur-md border-b border-gold/20 py-2'
          : 'bg-[#0B0B0B]/85 backdrop-blur-sm py-3'
      }`}
    >
      <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0 group -my-2">
          <img
            src="/logo.png"
            alt="SRS Engineers Logo"
            className="h-20 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 group ${
                  active ? 'text-gold' : 'text-gray-300 hover:text-gold'
                }`}
              >
                {link.name.toUpperCase()}
                <span
                  className={`absolute bottom-0 left-3 right-3 h-[2px] bg-gold transition-all duration-300 ${
                    active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Quote Button */}
        <button
          onClick={onQuoteClick}
          className="hidden xl:flex items-center gap-2 px-5 py-2.5 bg-gold text-black border border-gold font-semibold text-[13px] tracking-wide rounded hover:bg-transparent hover:text-gold transition-all duration-300 shrink-0"
        >
          REQUEST A QUOTE
          <ClipboardList className="w-4 h-4" />
        </button>

        {/* Mobile toggle */}
        <button
          className="xl:hidden text-white p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="xl:hidden absolute top-full left-0 right-0 bg-[#0B0B0B]/98 backdrop-blur-md border-b border-gold/20 animate-fade-in">
          <div className="px-6 py-6 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium py-1 border-b border-white/5 transition-colors ${
                  pathname === link.href ? 'text-gold' : 'text-gray-300 hover:text-gold'
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
            <button
              onClick={() => { setMobileOpen(false); onQuoteClick(); }}
              className="mt-3 px-6 py-3 border border-gold text-gold font-semibold rounded text-sm flex items-center justify-center gap-2"
            >
              REQUEST A QUOTE <ClipboardList className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
