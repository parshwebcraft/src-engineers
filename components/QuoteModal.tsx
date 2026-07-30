'use client';

import { useState } from 'react';
import { X, Send, Loader2, CheckCircle } from 'lucide-react';

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
}

export default function QuoteModal({ open, onClose }: QuoteModalProps) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    mobile: '',
    email: '',
    city: '',
    requirement: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!open) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrors({});

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          phone: form.mobile,
          email: form.email,
          city: form.city,
          requirement: form.requirement,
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
          setErrors({ general: data.message || 'Failed to submit quote. Please try again.' });
        }
        setStatus('idle');
        return;
      }

      // Open WhatsApp with pre-filled message if link is returned
      if (data.data?.whatsappLink) {
        window.open(data.data.whatsappLink, '_blank');
      }

      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setForm({ name: '', company: '', mobile: '', email: '', city: '', requirement: '' });
        onClose();
      }, 2500);
    } catch {
      setStatus('idle');
      setErrors({ general: 'Network error. Please try again.' });
    }
  };

  const fields = [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'company', label: 'Company Name', type: 'text', required: false },
    { name: 'mobile', label: 'Mobile Number', type: 'tel', required: true },
    { name: 'email', label: 'Email Address', type: 'email', required: true },
    { name: 'city', label: 'City', type: 'text', required: true },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="relative bg-[#111111] border border-gold/30 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gold transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {status === 'success' ? (
          <div className="py-12 text-center">
            <CheckCircle className="w-16 h-16 text-gold mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Request Sent!</h3>
            <p className="text-sm text-gray-400">
              We&apos;ve received your enquiry and opened WhatsApp for instant communication.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-1">
                Request A <span className="text-gold">Quote</span>
              </h2>
              <p className="text-sm text-gray-400">
                Fill in your project details and we&apos;ll get back to you within 24 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fields.map((f) => (
                  <div key={f.name}>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wide">
                      {f.label} {f.required && <span className="text-gold">*</span>}
                    </label>
                    <input
                      type={f.type}
                      name={f.name}
                      value={form[f.name as keyof typeof form]}
                      onChange={handleChange}
                      required={f.required}
                      className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-all"
                    />
                    {errors[f.name] && <p className="text-xs text-red-400 mt-1">{errors[f.name]}</p>}
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wide">
                  Project Requirement <span className="text-gold">*</span>
                </label>
                <textarea
                  name="requirement"
                  value={form.requirement}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-all resize-none"
                  placeholder="Describe your project requirements..."
                />
                {errors.requirement && <p className="text-xs text-red-400 mt-1">{errors.requirement}</p>}
              </div>
              {errors.general && <p className="text-sm text-red-400">{errors.general}</p>}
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
                    <Send className="w-4 h-4" /> Submit Request
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
