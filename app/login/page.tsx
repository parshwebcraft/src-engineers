'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Zap, Mail, Lock, Loader2, AlertCircle } from 'lucide-react';
import { COMPANY } from '@/lib/data';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!data.success) {
        setError(data.message || 'Login failed');
        return;
      }
      router.push('/dashboard');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#0B0B0B]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/2388295/pexels-photo-2388295.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
      />
      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gold-gradient mb-4">
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-black fill-black" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 2L4.09 12.5H11L9 22L19.91 11.5H13L13 2Z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white">SRS <span className="text-gold">ENGINEERS</span></h1>
          <p className="text-sm text-gray-500 mt-1">Admin Dashboard Login</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-5">
          {error && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wide">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-all"
                placeholder="admin@srsengineers.info"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wide">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full gold-gradient text-black font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(201,162,39,0.4)] transition-all duration-300 disabled:opacity-60"
          >
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Logging in...</> : 'Login to Dashboard'}
          </button>
        </form>

        <p className="text-center text-xs text-gray-600 mt-6">
          {COMPANY.name} | Admin Access Only
        </p>
      </div>
    </div>
  );
}
