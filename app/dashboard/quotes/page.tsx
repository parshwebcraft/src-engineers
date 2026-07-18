'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Building, Calendar } from 'lucide-react';

interface Quote {
  id: string;
  name: string;
  company: string | null;
  phone: string;
  email: string;
  city: string;
  requirement: string;
  status: string;
  created_at: string;
}

export default function QuotesManager() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const fetchQuotes = async () => {
    setLoading(true);
    const res = await fetch(`/api/dashboard/quotes?${filter ? `status=${filter}` : ''}`, { credentials: 'include' });
    const data = await res.json();
    if (data.success) setQuotes(data.data.quotes);
    setLoading(false);
  };

  useEffect(() => { fetchQuotes(); }, [filter]);

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/dashboard/quotes', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
      credentials: 'include',
    });
    fetchQuotes();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-1">Quote Requests</h1>
      <p className="text-gray-500 text-sm mb-6">View and manage quote enquiries</p>

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        {['', 'new', 'contacted', 'closed'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === s ? 'bg-gold text-black' : 'bg-[#161616] text-gray-400 border border-gold/15 hover:text-white'
            }`}
          >
            {s === '' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" /></div>
      ) : quotes.length === 0 ? (
        <p className="text-gray-500 text-center py-20">No quote requests found.</p>
      ) : (
        <div className="space-y-4">
          {quotes.map((q) => (
            <div key={q.id} className="bg-[#161616] border border-gold/15 rounded-xl p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-white font-semibold">{q.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      q.status === 'new' ? 'bg-green-500/10 text-green-400' :
                      q.status === 'contacted' ? 'bg-yellow-500/10 text-yellow-400' :
                      'bg-gray-500/10 text-gray-400'
                    }`}>{q.status}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    {q.company && <p className="flex items-center gap-2 text-gray-400"><Building className="w-4 h-4 text-gold" /> {q.company}</p>}
                    <p className="flex items-center gap-2 text-gray-400"><Phone className="w-4 h-4 text-gold" /> {q.phone}</p>
                    <p className="flex items-center gap-2 text-gray-400"><Mail className="w-4 h-4 text-gold" /> {q.email}</p>
                    <p className="flex items-center gap-2 text-gray-400"><MapPin className="w-4 h-4 text-gold" /> {q.city}</p>
                    <p className="flex items-center gap-2 text-gray-400"><Calendar className="w-4 h-4 text-gold" /> {new Date(q.created_at).toLocaleDateString('en-IN')}</p>
                  </div>
                  <p className="text-sm text-gray-300 mt-3 p-3 bg-black/30 rounded-lg">{q.requirement}</p>
                </div>
                <select
                  value={q.status}
                  onChange={(e) => updateStatus(q.id, e.target.value)}
                  className="bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold cursor-pointer"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
