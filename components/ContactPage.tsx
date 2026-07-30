'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Clock, Send, Loader2, CheckCircle, Building, Download } from 'lucide-react';
import { COMPANY } from '@/lib/data';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrors({});

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          subject: form.company,
          message: form.message,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        if (data.errors) {
          const fieldErrors: Record<string, string> = {};
          Object.entries(data.errors.fieldErrors || {}).forEach(([field, errs]: [string, unknown]) => {
            if (Array.isArray(errs) && errs.length > 0) fieldErrors[field] = errs[0];
          });
          setErrors(fieldErrors);
        } else {
          setErrors({ general: data.message || 'Failed to send message. Please try again.' });
        }
        setStatus('idle');
        return;
      }

      if (data.data?.whatsappLink) {
        window.open(data.data.whatsappLink, '_blank');
      }

      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setForm({ name: '', company: '', phone: '', email: '', message: '' });
      }, 2500);
    } catch {
      setStatus('idle');
      setErrors({ general: 'Network error. Please try again.' });
    }
  };

  const contactInfo = [
    { icon: MapPin, label: 'Office Address', value: COMPANY.address },
    { icon: Phone, label: 'Phone Number', value: COMPANY.phone, href: `tel:${COMPANY.phoneRaw}` },
    { icon: Mail, label: 'Email Address', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: `https://wa.me/${COMPANY.whatsapp}` },
    { icon: Clock, label: 'Business Hours', value: COMPANY.hours },
  ];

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
          <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">Contact Us</p>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
            Get In <span className="text-gradient-gold">Touch</span>
          </h1>
          <div className="gold-divider mx-auto" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6">
            Have a project in mind? Reach out to us through any of the channels below or fill out the
            form and we'll get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">Contact Information</h2>
              <div className="space-y-5">
                {contactInfo.map((info, i) => {
                  const Icon = info.icon;
                  const content = (
                    <div className="glass-card card-hover rounded-2xl p-6 flex items-start gap-4 group">
                      <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0 group-hover:gold-gradient transition-all duration-300">
                        <Icon className="w-6 h-6 text-gold group-hover:text-black transition-colors duration-300" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{info.label}</p>
                        <p className="text-white text-sm leading-relaxed">{info.value}</p>
                      </div>
                    </div>
                  );
                  return info.href ? (
                    <a key={i} href={info.href} target={info.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={i}>{content}</div>
                  );
                })}
              </div>

              {/* Download Company Profile */}
              <div className="mt-6">
                <a
                  href="/srs-company-profile.pdf"
                  download="SRS_Engineers_Company_Profile.pdf"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gold text-black border border-gold font-semibold tracking-wide rounded-2xl hover:bg-transparent hover:text-gold transition-all duration-300 text-sm"
                >
                  <Download className="w-5 h-5" />
                  DOWNLOAD COMPANY PROFILE
                </a>
              </div>

              {/* Map */}
              <div className="mt-6 rounded-2xl overflow-hidden border border-gold/20">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.2023704198696!2d73.82041869999999!3d18.609965300000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b90017bb416f%3A0xc3835892e2b71148!2sSRS%20ENGINEERS%20Office!5e0!3m2!1sen!2sin!4v1785160250851!5m2!1sen!2sin"
                  width="100%"
                  height="250"
                  style={{ border: 0, filter: 'grayscale(0.6) invert(0.9)' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SRS Engineers Location"
                />
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">Send Us a Message</h2>
              {status === 'success' ? (
                <div className="glass-card rounded-2xl p-10 text-center">
                  <CheckCircle className="w-16 h-16 text-gold mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-sm text-gray-400">
                    We've received your enquiry and opened WhatsApp for instant communication.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wide">
                        Name <span className="text-gold">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wide">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-all"
                        placeholder="Company name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wide">
                        Phone <span className="text-gold">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-all"
                        placeholder="Your phone"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wide">
                        Email <span className="text-gold">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-all"
                        placeholder="Your email"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wide">
                      Message <span className="text-gold">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  {errors.general && <p className="text-sm text-red-400 mt-2">{errors.general}</p>}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full gold-gradient text-black font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(201,162,39,0.4)] transition-all duration-300 disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
