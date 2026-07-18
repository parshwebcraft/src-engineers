'use client';

import { useEffect, useState } from 'react';
import { Plus, Search, Trash2, Pencil, X, Loader2 } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  slug: string;
  location: string;
  project_value: string;
  work_type: string;
  description: string | null;
  image: string | null;
  featured: boolean;
  created_at: string;
}

export default function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState({ title: '', slug: '', location: '', projectValue: '', workType: '', description: '', image: '', featured: false });

  const fetchProjects = async () => {
    setLoading(true);
    const res = await fetch(`/api/projects?search=${search}&limit=100`, { credentials: 'include' });
    const data = await res.json();
    if (data.success) setProjects(data.data.projects);
    setLoading(false);
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editing ? 'PUT' : 'POST';
    const url = editing ? `/api/projects/${editing.id}` : '/api/projects';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
      credentials: 'include',
    });

    setShowForm(false);
    setEditing(null);
    setForm({ title: '', slug: '', location: '', projectValue: '', workType: '', description: '', image: '', featured: false });
    fetchProjects();
  };

  const handleEdit = (p: Project) => {
    setEditing(p);
    setForm({
      title: p.title,
      slug: p.slug,
      location: p.location,
      projectValue: p.project_value,
      workType: p.work_type,
      description: p.description || '',
      image: p.image || '',
      featured: p.featured,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE', credentials: 'include' });
    fetchProjects();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Projects</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your project portfolio</p>
        </div>
        <button
          onClick={() => { setEditing(null); setForm({ title: '', slug: '', location: '', projectValue: '', workType: '', description: '', image: '', featured: false }); setShowForm(true); }}
          className="flex items-center gap-2 px-4 py-2.5 gold-gradient text-black font-semibold text-sm rounded-lg hover:scale-105 transition-transform"
        >
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && fetchProjects()}
          className="w-full max-w-md bg-[#161616] border border-gold/20 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:border-gold outline-none"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div key={p.id} className="bg-[#161616] border border-gold/15 rounded-xl overflow-hidden group">
              <div className="h-32 bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center">
                {p.image ? (
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gold/30 text-sm">{p.work_type}</span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-white font-medium text-sm">{p.title}</h3>
                  {p.featured && <span className="text-xs px-2 py-0.5 rounded-full bg-gold/20 text-gold shrink-0">Featured</span>}
                </div>
                <p className="text-xs text-gray-500 mb-3">{p.location} · {p.project_value}</p>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(p)} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 text-xs">
                    <Pencil className="w-3 h-3" /> Edit
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs">
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80" onClick={() => setShowForm(false)}>
          <div className="bg-[#111111] border border-gold/30 rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">{editing ? 'Edit Project' : 'Add Project'}</h2>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-300 mb-1">Title *</label>
                  <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-xs text-gray-300 mb-1">Slug *</label>
                  <input required value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-xs text-gray-300 mb-1">Location *</label>
                  <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-xs text-gray-300 mb-1">Project Value *</label>
                  <input required value={form.projectValue} onChange={(e) => setForm({ ...form, projectValue: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-xs text-gray-300 mb-1">Work Type *</label>
                  <input required value={form.workType} onChange={(e) => setForm({ ...form, workType: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-xs text-gray-300 mb-1">Image URL</label>
                  <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-300 mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full bg-[#0B0B0B] border border-gold/20 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-gold resize-none" />
              </div>
              <label className="flex items-center gap-2 text-sm text-gray-300">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="accent-gold" /> Featured Project
              </label>
              <button type="submit" className="w-full gold-gradient text-black font-semibold py-2.5 rounded-lg">{editing ? 'Update' : 'Create'} Project</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
