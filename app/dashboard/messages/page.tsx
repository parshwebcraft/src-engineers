'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone, MessageSquare, Calendar } from 'lucide-react';

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
}

export default function MessagesManager() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const fetchMessages = async () => {
    setLoading(true);
    const res = await fetch(`/api/dashboard/contacts?${filter ? `status=${filter}` : ''}`, { credentials: 'include' });
    const data = await res.json();
    if (data.success) setMessages(data.data.messages);
    setLoading(false);
  };

  useEffect(() => { fetchMessages(); }, [filter]);

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/dashboard/contacts', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
      credentials: 'include',
    });
    fetchMessages();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-1">Contact Messages</h1>
      <p className="text-gray-500 text-sm mb-6">View and manage contact form submissions</p>

      <div className="flex gap-2 mb-6">
        {['', 'new', 'read', 'replied', 'closed'].map((s) => (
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
      ) : messages.length === 0 ? (
        <p className="text-gray-500 text-center py-20">No messages found.</p>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <div key={m.id} className="bg-[#161616] border border-gold/15 rounded-xl p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-white font-semibold">{m.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      m.status === 'new' ? 'bg-green-500/10 text-green-400' :
                      m.status === 'read' ? 'bg-blue-500/10 text-blue-400' :
                      m.status === 'replied' ? 'bg-yellow-500/10 text-yellow-400' :
                      'bg-gray-500/10 text-gray-400'
                    }`}>{m.status}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <p className="flex items-center gap-2 text-gray-400"><Mail className="w-4 h-4 text-gold" /> {m.email}</p>
                    {m.phone && <p className="flex items-center gap-2 text-gray-400"><Phone className="w-4 h-4 text-gold" /> {m.phone}</p>}
                    <p className="flex items-center gap-2 text-gray-400"><MessageSquare className="w-4 h-4 text-gold" /> {m.subject || 'No subject'}</p>
                    <p className="flex items-center gap-2 text-gray-400"><Calendar className="w-4 h-4 text-gold" /> {new Date(m.created_at).toLocaleDateString('en-IN')}</p>
                  </div>
                  <p className="text-sm text-gray-300 mt-3 p-3 bg-black/30 rounded-lg">{m.message}</p>
                </div>
                <select
                  value={m.status}
                  onChange={(e) => updateStatus(m.id, e.target.value)}
                  className="bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold cursor-pointer"
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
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
