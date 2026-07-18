'use client';

import { useEffect, useState } from 'react';
import { FolderKanban, Star, Mail, MessageSquare, FileText, TrendingUp, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

interface Stats {
  totalProjects: number;
  featuredProjects: number;
  totalQuotes: number;
  totalContacts: number;
  totalCertifications: number;
  newQuotes: number;
  newContacts: number;
  recentQuotes: Array<{ id: string; name: string; email: string; city: string; created_at: string; status: string }>;
  recentContacts: Array<{ id: string; name: string; email: string; subject: string; created_at: string; status: string }>;
}

export default function DashboardOverview() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/stats', { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => { if (d.success) setStats(d.data); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!stats) {
    return <p className="text-gray-400">Failed to load stats.</p>;
  }

  const cards = [
    { label: 'Total Projects', value: stats.totalProjects, icon: FolderKanban, color: 'text-blue-400' },
    { label: 'Featured Projects', value: stats.featuredProjects, icon: Star, color: 'text-yellow-400' },
    { label: 'Quote Requests', value: stats.totalQuotes, icon: Mail, color: 'text-green-400' },
    { label: 'Contact Messages', value: stats.totalContacts, icon: MessageSquare, color: 'text-purple-400' },
    { label: 'Certifications', value: stats.totalCertifications, icon: FileText, color: 'text-orange-400' },
    { label: 'New Quotes', value: stats.newQuotes, icon: TrendingUp, color: 'text-red-400' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Dashboard Overview</h1>
      <p className="text-gray-500 text-sm mb-8">Welcome back. Here's what's happening with your website.</p>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="bg-[#161616] border border-gold/15 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <Icon className={`w-6 h-6 ${card.color}`} />
                <span className="text-2xl font-bold text-white">{card.value}</span>
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">{card.label}</p>
            </div>
          );
        })}
      </div>

      {/* Recent activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Quotes */}
        <div className="bg-[#161616] border border-gold/15 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Recent Quote Requests</h2>
            <Link href="/dashboard/quotes" className="text-xs text-gold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {stats.recentQuotes.length === 0 ? (
              <p className="text-sm text-gray-500">No quote requests yet.</p>
            ) : (
              stats.recentQuotes.map((q) => (
                <div key={q.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-sm text-white font-medium">{q.name}</p>
                    <p className="text-xs text-gray-500">{q.email} · {q.city}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    q.status === 'new' ? 'bg-green-500/10 text-green-400' :
                    q.status === 'contacted' ? 'bg-yellow-500/10 text-yellow-400' :
                    'bg-gray-500/10 text-gray-400'
                  }`}>{q.status}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="bg-[#161616] border border-gold/15 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Recent Messages</h2>
            <Link href="/dashboard/messages" className="text-xs text-gold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {stats.recentContacts.length === 0 ? (
              <p className="text-sm text-gray-500">No messages yet.</p>
            ) : (
              stats.recentContacts.map((m) => (
                <div key={m.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-sm text-white font-medium">{m.name}</p>
                    <p className="text-xs text-gray-500">{m.email} · {m.subject || 'No subject'}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    m.status === 'new' ? 'bg-green-500/10 text-green-400' :
                    m.status === 'read' ? 'bg-blue-500/10 text-blue-400' :
                    'bg-gray-500/10 text-gray-400'
                  }`}>{m.status}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
