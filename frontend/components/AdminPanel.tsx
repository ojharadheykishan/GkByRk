'use client';

import { useEffect, useMemo, useState } from 'react';

interface Stats {
  users: number;
  notes: number;
  quizzes: number;
  mockTests: number;
  videos: number;
  pdfs: number;
}

interface Category {
  _id: string;
  title: string;
  slug: string;
  description?: string;
}

export function AdminPanel() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'stats' | 'users' | 'categories' | 'content'>('stats');
  const [categoryTitle, setCategoryTitle] = useState('');
  const [categorySlug, setCategorySlug] = useState('');
  const [categoryDescription, setCategoryDescription] = useState('');

  const apiBase = process.env.NEXT_PUBLIC_API_BASE;
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;

  const authHeaders = useMemo(() => ({
    Authorization: token ? `Bearer ${token}` : '',
    'Content-Type': 'application/json',
  }), [token]);

  useEffect(() => {
    if (!apiBase) return;
    const fetchStats = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${apiBase}/admin/stats`, { headers: authHeaders });
        const result = await response.json();
        if (result.success) setStats(result.data);
      } finally {
        setLoading(false);
      }
    };
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${apiBase}/admin/categories`, { headers: authHeaders });
        const result = await response.json();
        if (result.success) setCategories(result.data || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchStats();
    fetchCategories();
  }, [apiBase, authHeaders]);

  const createCategory = async () => {
    if (!apiBase || !categoryTitle || !categorySlug) return;
    const response = await fetch(`${apiBase}/admin/categories`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ title: categoryTitle, slug: categorySlug, description: categoryDescription }),
    });
    const result = await response.json();
    if (result.success) {
      setCategories((prev) => [result.data, ...prev]);
      setCategoryTitle('');
      setCategorySlug('');
      setCategoryDescription('');
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        {['stats', 'users', 'categories', 'content'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab as typeof activeTab)}
            className={`rounded-3xl border px-4 py-3 text-sm font-semibold transition ${activeTab === tab ? 'border-cyan-500 bg-slate-900 text-white' : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-cyan-400'}`}>
            {tab === 'stats' ? 'Stats' : tab === 'users' ? 'Users' : tab === 'categories' ? 'Categories' : 'Content'}
          </button>
        ))}
      </div>

      {activeTab === 'stats' && (
        <section className="grid gap-6 rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Admin Overview</h2>
          {loading ? (
            <p className="text-slate-400">Loading admin stats...</p>
          ) : stats ? (
            <div className="grid gap-4 sm:grid-cols-3">
              {Object.entries(stats).map(([label, value]) => (
                <div key={label} className="rounded-3xl bg-slate-900/90 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{label}</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-500">Admin stats require valid admin authentication.</p>
          )}
        </section>
      )}

      {activeTab === 'users' && (
        <section className="space-y-6 rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">User Management</h2>
          <p className="text-slate-400">Use backend admin APIs to manage roles and remove accounts from the system.</p>
          <p className="text-sm text-slate-500">For full functionality, login as an admin and refresh the page.</p>
        </section>
      )}

      {activeTab === 'categories' && (
        <section className="space-y-6 rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Category Management</h2>
              <p className="text-slate-400">Create and manage category data directly from the admin panel.</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="flex flex-col gap-2 text-sm text-slate-300">
              Title
              <input value={categoryTitle} onChange={(e) => setCategoryTitle(e.target.value)} className="rounded-3xl border border-slate-800 bg-slate-900 p-3 text-white outline-none" />
            </label>
            <label className="flex flex-col gap-2 text-sm text-slate-300">
              Slug
              <input value={categorySlug} onChange={(e) => setCategorySlug(e.target.value.toLowerCase())} className="rounded-3xl border border-slate-800 bg-slate-900 p-3 text-white outline-none" />
            </label>
            <label className="flex flex-col gap-2 text-sm text-slate-300">
              Description
              <input value={categoryDescription} onChange={(e) => setCategoryDescription(e.target.value)} className="rounded-3xl border border-slate-800 bg-slate-900 p-3 text-white outline-none" />
            </label>
          </div>
          <button type="button" onClick={createCategory} className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Add Category
          </button>
          <div className="grid gap-4">
            {categories.map((category) => (
              <div key={category._id} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5">
                <p className="text-lg font-semibold text-white">{category.title}</p>
                <p className="text-sm text-slate-400">{category.slug}</p>
                <p className="mt-2 text-slate-500">{category.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'content' && (
        <section className="space-y-6 rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Content Control</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: 'Notes', description: 'Add or edit notes content and publish study materials.' },
              { title: 'Quizzes', description: 'Create quizzes, set time limits and damage parameters.' },
              { title: 'Mock Tests', description: 'Publish full exam simulations directly online.' },
              { title: 'Videos', description: 'Upload or register YouTube playlists for courses.' },
              { title: 'PDFs', description: 'Manage downloadable study PDFs and premium assets.' },
              { title: 'Current Affairs', description: 'Publish daily and monthly current affairs in one click.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-500">The backend admin APIs are active. Use a valid admin token to connect the UI to live content operations.</p>
        </section>
      )}
    </div>
  );
}
