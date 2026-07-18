'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Pencil, X } from 'lucide-react';

interface Cert {
  id: string;
  title: string;
  issuer: string | null;
  year: string | null;
  pdf_url: string | null;
  image_url: string | null;
  created_at: string;
}

export default function CertificationsManager() {
  const [certs, setCerts] = useState<Cert[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Cert | null>(null);
  const [form, setForm] = useState({ title: '', issuer: '', year: '', pdfUrl: '', imageUrl: '' });

  const fetchCerts = async () => {
    setLoading(true);
    const res = await fetch('/api/certifications', { credentials: 'include' });
    const data = await res.json();
    if (data.success) setCerts(data.data);
    setLoading(false);
  };

  useEffect(() => { fetchCerts(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editing ? 'PUT' : 'POST';
    const url = editing ? `/api/certifications/${editing.id}` : '/api/certifications';
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
      credentials: 'include',
    });
    setShowForm(false);
    setEditing(null);
    setForm({ title: '', issuer: '', year: '', pdfUrl: '', imageUrl: '' });
    fetchCerts();
  };

  const handleEdit = (c: Cert) => {
    setEditing(c);
    setForm({ title: c.title, issuer: c.issuer || '', year: c.year || '', pdfUrl: c.pdf_url || '', imageUrl: c.image_url || '' });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this certification?')) return;
    await fetch(`/api/certifications/${id}`, { method: 'DELETE', credentials: 'include' });
    fetchCerts();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Certifications</h1>
          <p className="text-gray-500 text-sm mt-1">Manage certifications and licenses</p>
        </div>
        <button
          onClick={() => { setEditing(null); setForm({ title: '', issuer: '', year: '', pdfUrl: '', imageUrl: '' }); setShowForm(true); }}
          className="flex items-center gap-2 px-4 py-2.5 gold-gradient text-black font-semibold text-sm rounded-lg hover:scale-105 transition-transform"
        >
          <Plus className="w-4 h-4" /> Add Certification
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((c) => (
            <div key={c.id} className="bg-[#161616] border border-gold/15 rounded-xl p-5">
              <h3 className="text-white font-medium text-sm mb-1">{c.title}</h3>
              <p className="text-xs text-gray-500 mb-3">{c.issuer} · {c.year}</p>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(c)} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 text-xs">
                  <Pencil className="w-3 h-3" /> Edit
                </button>
                <button onClick={() => handleDelete(c.id)} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs">
                  <Trash2 className="w-3 h-3" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80" onClick={() => setShowForm(false)}>
          <div className="bg-[#111111] border border-gold/30 rounded-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">{editing ? 'Edit Certification' : 'Add Certification'}</h2>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-gray-300 mb-1">Title *</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-300 mb-1">Issuer</label>
                  <input value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-xs text-gray-300 mb-1">Year</label>
                  <input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-300 mb-1">PDF URL</label>
                <input value={form.pdfUrl} onChange={(e) => setForm({ ...form, pdfUrl: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
              </div>
              <div>
                <label className="block text-xs text-gray-300 mb-1">Image URL</label>
                <input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
              </div>
              <button type="submit" className="w-full gold-gradient text-black font-semibold py-2.5 rounded-lg">{editing ? 'Update' : 'Create'} Certification</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
