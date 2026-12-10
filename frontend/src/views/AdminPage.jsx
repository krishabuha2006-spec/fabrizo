'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LogOut,
  Plus,
  Trash2,
  Download,
  Edit3,
  Layers,
  Package,
  FileText,
  HelpCircle,
  MessageSquare,
  Users,
  Search,
  Upload,
  X,
  ExternalLink,
  Menu,
} from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import AdminLoginCard from '../components/AdminLoginCard.jsx';
import { useApp } from '../context/AppContext.jsx';

const STATUS_COLORS = {
  new: 'bg-amber-50 text-amber-800 border-amber-200',
  contacted: 'bg-sky-50 text-sky-800 border-sky-200',
  quoted: 'bg-purple-50 text-purple-800 border-purple-200',
  won: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  lost: 'bg-stone-100 text-stone-600 border-stone-200',
};

export default function AdminPage() {
  const router = useRouter();
  const { showToast, data } = useApp();
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [tab, setTab] = useState('leads');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [stats, setStats] = useState({});
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [leads, setLeads] = useState([]);

  const [leadSearch, setLeadSearch] = useState('');
  const [leadStatus, setLeadStatus] = useState('');

  const [catForm, setCatForm] = useState({ name: '', description: '', image: '', order: 0 });
  const [editingCatId, setEditingCatId] = useState(null);

  const emptyProd = {
    name: '',
    category: '',
    shortDescription: '',
    description: '',
    images: '',
    unit: 'meter',
    moq: '500 meters',
    packaging: 'Standard bale / roll packing',
    status: 'published',
    featured: true,
    specs: [{ label: 'GSM', value: '' }],
    shades: [{ name: '', hex: '#4F1020', code: '' }],
    seo: { title: '', description: '' },
  };
  const [prodForm, setProdForm] = useState(emptyProd);
  const [editingProdId, setEditingProdId] = useState(null);

  const [blogForm, setBlogForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    coverImage: '',
    status: 'published',
  });
  const [faqForm, setFaqForm] = useState({
    question: '',
    answer: '',
    category: 'Products',
    isAeoFeatured: false,
  });
  const [testForm, setTestForm] = useState({
    name: '',
    company: '',
    city: '',
    role: 'Director',
    quote: '',
  });

  const loadAll = useCallback(async () => {
    try {
      const [st, cats, prods, blgs, fqs, tests, lds] = await Promise.all([
        fetch('/api/admin/stats', { credentials: 'include' }).then((r) => r.json()),
        fetch('/api/admin/categories', { credentials: 'include' }).then((r) => r.json()),
        fetch('/api/admin/products', { credentials: 'include' }).then((r) => r.json()),
        fetch('/api/admin/blogs', { credentials: 'include' }).then((r) => r.json()),
        fetch('/api/admin/faqs', { credentials: 'include' }).then((r) => r.json()),
        fetch('/api/admin/testimonials', { credentials: 'include' }).then((r) => r.json()),
        fetch('/api/admin/leads', { credentials: 'include' }).then((r) => r.json()),
      ]);
      setStats(st);
      setCategories(Array.isArray(cats) ? cats : []);
      setProducts(Array.isArray(prods) ? prods : []);
      setBlogs(Array.isArray(blgs) ? blgs : []);
      setFaqs(Array.isArray(fqs) ? fqs : []);
      setTestimonials(Array.isArray(tests) ? tests : []);
      setLeads(Array.isArray(lds) ? lds : []);
    } catch {
      showToast('Failed to load admin data', 'error');
    }
  }, [showToast]);

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.user) {
          setUser(d.user);
          loadAll();
        }
      })
      .finally(() => setCheckingAuth(false));
  }, [loadAll]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    setUser(null);
    showToast('Signed out');
    router.push('/');
  };

  const uploadImage = async (file, onDone) => {
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        credentials: 'include',
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Upload failed');
      onDone(json.url);
      showToast('Image uploaded');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploading(false);
    }
  };

  const saveCategory = async (e) => {
    e.preventDefault();
    const url = editingCatId ? `/api/admin/categories/${editingCatId}` : '/api/admin/categories';
    const method = editingCatId ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(catForm),
    });
    if (res.ok) {
      showToast(editingCatId ? 'Category updated' : 'Category created');
      setCatForm({ name: '', description: '', image: '', order: 0 });
      setEditingCatId(null);
      loadAll();
    } else {
      showToast('Failed to save category', 'error');
    }
  };

  const saveProduct = async (e) => {
    e.preventDefault();
    const payload = {
      ...prodForm,
      category: prodForm.category || categories[0]?._id,
      images:
        typeof prodForm.images === 'string'
          ? prodForm.images.split(',').map((s) => s.trim()).filter(Boolean)
          : prodForm.images,
      specs: prodForm.specs.filter((s) => s.label && s.value),
      shades: prodForm.shades.filter((s) => s.name && s.hex),
    };
    const url = editingProdId ? `/api/admin/products/${editingProdId}` : '/api/admin/products';
    const method = editingProdId ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      showToast(editingProdId ? 'Product updated' : 'Product created');
      setEditingProdId(null);
      setProdForm(emptyProd);
      loadAll();
    } else {
      showToast('Failed to save product', 'error');
    }
  };

  const deleteItem = async (endpoint, id) => {
    if (!confirm('Delete this item permanently?')) return;
    await fetch(`/api/admin/${endpoint}/${id}`, { method: 'DELETE', credentials: 'include' });
    showToast('Deleted');
    loadAll();
  };

  const updateLeadStatus = async (id, status) => {
    await fetch(`/api/admin/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ status }),
    });
    showToast('Lead status updated');
    loadAll();
  };

  if (checkingAuth) {
    return (
      <div className="pt-36 pb-20 text-center text-sm text-[#6E5A5E]">
        Verifying Trade Console session...
      </div>
    );
  }

  if (!user) {
    return (
      <AdminLoginCard
        onSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          loadAll();
        }}
      />
    );
  }

  const filteredLeads = leads.filter((l) => {
    if (leadStatus && l.status !== leadStatus) return false;
    if (leadSearch) {
      const q = leadSearch.toLowerCase();
      return (
        l.referenceNumber?.toLowerCase().includes(q) ||
        l.name?.toLowerCase().includes(q) ||
        l.company?.toLowerCase().includes(q) ||
        l.email?.toLowerCase().includes(q) ||
        l.city?.toLowerCase().includes(q) ||
        l.product?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const tabs = [
    { id: 'leads', label: 'Leads', count: leads.length, icon: Users },
    { id: 'products', label: 'Products', count: products.length, icon: Package },
    { id: 'categories', label: 'Categories', count: categories.length, icon: Layers },
    { id: 'blogs', label: 'Blogs', count: blogs.length, icon: FileText },
    { id: 'faqs', label: 'FAQs', count: faqs.length, icon: HelpCircle },
    { id: 'testimonials', label: 'Reviews', count: testimonials.length, icon: MessageSquare },
  ];

  const activeTabInfo = tabs.find((tb) => tb.id === tab) || tabs[0];

  const inputCls =
    'w-full px-3.5 py-2.5 rounded-xl border border-[#DFD2C5] text-sm bg-white text-[#2A171B] placeholder:text-[#9A878B] focus:outline-none focus:ring-2 focus:ring-[#D4A62A]/60 focus:border-[#D4A62A]';
  const labelCls = 'block text-[11px] font-bold uppercase tracking-wider text-[#4F1020] mb-1';

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#240710] via-[#390B17] to-[#240710] text-white">
      {/* Brand */}
      <div className="p-5 border-b border-[#D4A62A]/25 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#F2D675] shrink-0">
          <img src="/images/logo-mark.png" alt={data.company.name} className="w-full h-full object-cover" />
        </div>
        <div className="min-w-0">
          <div className="font-serif text-base font-bold text-white truncate">
            {data.company.name}
            <sup className="text-[9px] font-sans font-bold text-[#F2D675] ml-0.5">TM</sup>
          </div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-[#F2D675]">Trade Console</div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-3.5 space-y-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
          Management
        </div>
        {tabs.map((tb) => {
          const active = tab === tb.id;
          return (
            <button
              key={tb.id}
              type="button"
              onClick={() => {
                setTab(tb.id);
                setSidebarOpen(false);
              }}
              className={`relative w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                active ? 'text-[#240710]' : 'text-white/80 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="adminSidebarActive"
                  className="absolute inset-0 rounded-xl bg-gold-gradient shadow-sm"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2.5">
                <tb.icon className="w-4 h-4" />
                <span>{tb.label}</span>
              </span>
              <span
                className={`relative z-10 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  active ? 'bg-[#240710]/15 text-[#240710]' : 'bg-white/10 text-[#F6E6A6]'
                }`}
              >
                {tb.count}
              </span>
            </button>
          );
        })}

        <div className="pt-4 mt-4 border-t border-white/10">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-[#F6E6A6]/85 hover:text-[#F2D675] hover:bg-white/[0.06] transition-colors"
          >
            <span>View Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>

      {/* Bottom User & Sign Out */}
      <div className="p-4 border-t border-[#D4A62A]/25 space-y-3 bg-[#1A040B]/50">
        <div className="text-xs">
          <div className="text-white/55 text-[10px] uppercase tracking-wider">Signed in as</div>
          <div className="font-semibold text-[#F6E6A6] truncate">{user.email}</div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-[#D4A62A]/30 text-xs font-semibold text-white cursor-pointer transition-colors"
        >
          <LogOut className="w-3.5 h-3.5 text-[#F2D675]" /> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      <SeoHead title="Admin Console" noIndex />
      <div className="min-h-screen flex bg-[#FBF5F0]">
        {/* Desktop Full-Height Left Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen shadow-xl z-20">
          <SidebarContent />
        </aside>

        {/* Mobile Sidebar Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
            <div className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
              <SidebarContent />
            </div>
          </div>
        )}

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top Workspace Header */}
          <header className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-5 sm:px-8 py-4 border-b border-[#E6D8CC] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open admin menu"
                className="lg:hidden p-2 rounded-xl bg-[#F1E7DD] text-[#4F1020]"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A47A14]">
                  Admin Workspace
                </div>
                <h1 className="font-serif text-2xl font-bold text-[#4F1020] leading-tight">
                  {activeTabInfo.label}
                </h1>
              </div>
            </div>

            {/* Compact KPI Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { label: 'New Leads', value: stats.newLeads ?? 0 },
                { label: 'Products', value: stats.products ?? 0 },
                { label: 'Categories', value: stats.categories ?? 0 },
                { label: 'FAQs', value: stats.faqs ?? 0 },
              ].map((k, i) => (
                <div
                  key={i}
                  className="px-3.5 py-1.5 rounded-xl bg-[#FBF5F0] border border-[#E6D8CC] text-xs flex items-center gap-2"
                >
                  <span className="font-serif text-base font-bold text-[#4F1020]">{k.value}</span>
                  <span className="text-[#6E5A5E] font-medium">{k.label}</span>
                </div>
              ))}
            </div>
          </header>

          <div className="p-5 sm:p-8 space-y-6 flex-1">

        {/* LEADS TAB */}
        {tab === 'leads' && (
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E6D8CC] shadow-2xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 text-[#A47A14] absolute left-3 pointer-events-none" />
                  <input
                    placeholder="Search ref, buyer, company, city..."
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                    className="pl-9 pr-3.5 py-2 rounded-xl border border-[#DFD2C5] text-xs w-64 focus:outline-none focus:ring-2 focus:ring-[#D4A62A]/50"
                  />
                </div>
                <select
                  value={leadStatus}
                  onChange={(e) => setLeadStatus(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-[#DFD2C5] text-xs font-medium bg-[#FBF5F0] text-[#2A171B]"
                >
                  <option value="">All Statuses</option>
                  {['new', 'contacted', 'quoted', 'won', 'lost'].map((s) => (
                    <option key={s} value={s}>{s.toUpperCase()}</option>
                  ))}
                </select>
              </div>
              <a
                href="/api/admin/leads/export/csv"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-gradient text-[#240710] text-xs font-bold shadow-xs hover:brightness-105 transition"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </a>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#6E5A5E]">
                No inquiries match your current filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#FBF5F0] text-[#4F1020] uppercase text-[11px] border-y border-[#E6D8CC]">
                    <tr>
                      <th className="p-3">Ref &amp; Date</th>
                      <th className="p-3">Buyer &amp; Company</th>
                      <th className="p-3">Contact</th>
                      <th className="p-3">Requirement</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1E7DD]">
                    {filteredLeads.map((l) => (
                      <tr key={l._id} className="hover:bg-[#FBF5F0]/50 transition-colors">
                        <td className="p-3 whitespace-nowrap">
                          {l.referenceNumber && (
                            <div className="font-mono font-bold text-[#4F1020]">{l.referenceNumber}</div>
                          )}
                          <div className="text-[#6E5A5E]">
                            {new Date(l.createdAt).toLocaleDateString('en-IN')}
                          </div>
                          <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-[#F1E7DD] text-[10px] font-semibold uppercase text-[#4F1020]">
                            {l.type}
                          </span>
                        </td>
                        <td className="p-3">
                          <div className="font-semibold text-[#2A171B]">{l.name}</div>
                          <div className="text-[#6E5A5E]">
                            {l.company ? `${l.company} · ` : ''}{l.city}
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="font-medium text-[#2A171B]">{l.phone}</div>
                          <div className="text-[#6E5A5E]">{l.email}</div>
                        </td>
                        <td className="p-3 max-w-xs">
                          {l.product && (
                            <div className="font-semibold text-[#4F1020]">
                              {l.product} ({l.quantity} {l.unit})
                            </div>
                          )}
                          {l.requiredByDate && (
                            <div className="text-[11px] text-[#A47A14]">By: {l.requiredByDate}</div>
                          )}
                          <div className="text-[#6E5A5E] truncate">{l.message}</div>
                        </td>
                        <td className="p-3">
                          <select
                            value={l.status}
                            onChange={(e) => updateLeadStatus(l._id, e.target.value)}
                            className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold uppercase cursor-pointer ${
                              STATUS_COLORS[l.status] || 'bg-white border-stone-300'
                            }`}
                          >
                            {['new', 'contacted', 'quoted', 'won', 'lost'].map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* CATEGORIES TAB */}
        {tab === 'categories' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={saveCategory}
              className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E6D8CC] space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-[#4F1020]">
                  {editingCatId ? 'Edit Category' : 'Add New Category'}
                </h2>
                {editingCatId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCatId(null);
                      setCatForm({ name: '', description: '', image: '', order: 0 });
                    }}
                    className="text-xs text-[#6E5A5E] hover:text-[#4F1020] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                )}
              </div>

              <div>
                <label className={labelCls}>Category Name *</label>
                <input
                  required
                  placeholder="e.g. Materials, Cotton, Georgette"
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Description</label>
                <textarea
                  rows={3}
                  placeholder="Short description for catalog & SEO"
                  value={catForm.description}
                  onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Category Image</label>
                <div className="flex gap-2">
                  <input
                    placeholder="/images/hero-fabrics.jpg or URL"
                    value={catForm.image}
                    onChange={(e) => setCatForm({ ...catForm, image: e.target.value })}
                    className={inputCls}
                  />
                  <label className="px-3 py-2 rounded-xl border border-[#D4A62A]/50 bg-[#FBF5F0] text-[#4F1020] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0 hover:bg-[#F1E7DD]">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        uploadImage(e.target.files?.[0], (url) => setCatForm({ ...catForm, image: url }))
                      }
                    />
                  </label>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#4F1020] hover:bg-[#240710] text-[#F6E6A6] text-sm font-semibold cursor-pointer transition-colors"
              >
                {editingCatId ? 'Update Category' : 'Create Category'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {categories.map((c) => (
                <div
                  key={c._id}
                  className="bg-white p-4 rounded-2xl border border-[#E6D8CC] flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={c.image || '/images/hero-fabrics.jpg'}
                      alt={c.name}
                      className="w-12 h-12 rounded-xl object-cover border border-[#E6D8CC]"
                    />
                    <div>
                      <div className="font-serif text-base font-bold text-[#4F1020]">{c.name}</div>
                      <div className="text-xs text-[#6E5A5E]">/products/{c.slug}</div>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(c._id);
                        setCatForm({
                          name: c.name,
                          description: c.description || '',
                          image: c.image || '',
                          order: c.order || 0,
                        });
                      }}
                      className="p-2 rounded-lg hover:bg-[#F1E7DD] text-[#4F1020] cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteItem('categories', c._id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === 'products' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={saveProduct}
              className="lg:col-span-6 bg-white p-6 rounded-2xl border border-[#E6D8CC] space-y-3.5 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-[#4F1020]">
                  {editingProdId ? 'Edit Product' : 'Add New Product'}
                </h2>
                {editingProdId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProdId(null);
                      setProdForm(emptyProd);
                    }}
                    className="text-xs text-[#6E5A5E] hover:text-[#4F1020] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                )}
              </div>

              <div>
                <label className={labelCls}>Product Name *</label>
                <input
                  required
                  placeholder="e.g. Pure Viscose Georgette"
                  value={prodForm.name}
                  onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Category</label>
                  <select
                    value={prodForm.category || categories[0]?._id || ''}
                    onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                    className={inputCls}
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Unit</label>
                  <select
                    value={prodForm.unit}
                    onChange={(e) => setProdForm({ ...prodForm, unit: e.target.value })}
                    className={inputCls}
                  >
                    <option value="meter">Meter</option>
                    <option value="thaan">Thaan</option>
                    <option value="kg">Kg</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>MOQ</label>
                  <input
                    placeholder="e.g. 500 meters"
                    value={prodForm.moq}
                    onChange={(e) => setProdForm({ ...prodForm, moq: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Status</label>
                  <select
                    value={prodForm.status}
                    onChange={(e) => setProdForm({ ...prodForm, status: e.target.value })}
                    className={inputCls}
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelCls}>Short Summary</label>
                <input
                  placeholder="One-line summary for product card"
                  value={prodForm.shortDescription}
                  onChange={(e) => setProdForm({ ...prodForm, shortDescription: e.target.value })}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Full Description</label>
                <textarea
                  rows={3}
                  placeholder="Detailed mill specifications and saree/dress use cases"
                  value={prodForm.description}
                  onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Product Images (comma-separated URLs or Upload)</label>
                <div className="flex gap-2">
                  <input
                    placeholder="/images/grey-material.jpg"
                    value={prodForm.images}
                    onChange={(e) => setProdForm({ ...prodForm, images: e.target.value })}
                    className={inputCls}
                  />
                  <label className="px-3 py-2 rounded-xl border border-[#D4A62A]/50 bg-[#FBF5F0] text-[#4F1020] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0 hover:bg-[#F1E7DD]">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        uploadImage(e.target.files?.[0], (url) =>
                          setProdForm((prev) => ({
                            ...prev,
                            images: prev.images ? `${prev.images}, ${url}` : url,
                          }))
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              {/* Specs */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs font-bold text-[#4F1020]">
                  <span>Specifications</span>
                  <button
                    type="button"
                    onClick={() =>
                      setProdForm({ ...prodForm, specs: [...prodForm.specs, { label: '', value: '' }] })
                    }
                    className="text-[#A47A14] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Spec
                  </button>
                </div>
                {prodForm.specs.map((sp, i) => (
                  <div key={i} className="grid grid-cols-2 gap-2">
                    <input
                      placeholder="Label (e.g. GSM)"
                      value={sp.label}
                      onChange={(e) => {
                        const copy = [...prodForm.specs];
                        copy[i].label = e.target.value;
                        setProdForm({ ...prodForm, specs: copy });
                      }}
                      className={inputCls}
                    />
                    <input
                      placeholder="Value (e.g. 85 GSM)"
                      value={sp.value}
                      onChange={(e) => {
                        const copy = [...prodForm.specs];
                        copy[i].value = e.target.value;
                        setProdForm({ ...prodForm, specs: copy });
                      }}
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>

              {/* Shade Swatches */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs font-bold text-[#4F1020]">
                  <span>Shade Swatches</span>
                  <button
                    type="button"
                    onClick={() =>
                      setProdForm({
                        ...prodForm,
                        shades: [...prodForm.shades, { name: '', hex: '#4F1020', code: '' }],
                      })
                    }
                    className="text-[#A47A14] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Shade
                  </button>
                </div>
                {prodForm.shades.map((sh, i) => (
                  <div key={i} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      type="color"
                      value={sh.hex || '#4F1020'}
                      onChange={(e) => {
                        const copy = [...prodForm.shades];
                        copy[i].hex = e.target.value;
                        setProdForm({ ...prodForm, shades: copy });
                      }}
                      className="col-span-2 h-9 w-full rounded-lg border border-[#DFD2C5] p-0.5 cursor-pointer bg-white"
                    />
                    <input
                      placeholder="Shade Name"
                      value={sh.name}
                      onChange={(e) => {
                        const copy = [...prodForm.shades];
                        copy[i].name = e.target.value;
                        setProdForm({ ...prodForm, shades: copy });
                      }}
                      className={`${inputCls} col-span-6`}
                    />
                    <input
                      placeholder="Code"
                      value={sh.code}
                      onChange={(e) => {
                        const copy = [...prodForm.shades];
                        copy[i].code = e.target.value;
                        setProdForm({ ...prodForm, shades: copy });
                      }}
                      className={`${inputCls} col-span-4`}
                    />
                  </div>
                ))}
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-[#4F1020] cursor-pointer">
                <input
                  type="checkbox"
                  checked={prodForm.featured}
                  onChange={(e) => setProdForm({ ...prodForm, featured: e.target.checked })}
                  className="accent-[#4F1020]"
                />
                Featured on Homepage
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#4F1020] hover:bg-[#240710] text-[#F6E6A6] text-sm font-semibold cursor-pointer transition-colors"
              >
                {editingProdId ? 'Update Product' : 'Save Product'}
              </button>
            </form>

            <div className="lg:col-span-6 space-y-3">
              {products.map((p) => (
                <div
                  key={p._id}
                  className="bg-white p-4 rounded-2xl border border-[#E6D8CC] flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={p.images?.[0] || '/images/hero-fabrics.jpg'}
                      alt={p.name}
                      className="w-12 h-12 rounded-xl object-cover border border-[#E6D8CC]"
                    />
                    <div>
                      <div className="font-serif text-base font-bold text-[#4F1020]">{p.name}</div>
                      <div className="text-xs text-[#6E5A5E]">
                        {p.category?.name} &middot; {p.moq} &middot;{' '}
                        <span className="uppercase font-semibold">{p.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProdId(p._id);
                        setProdForm({
                          ...p,
                          category: p.category?._id || '',
                          images: (p.images || []).join(', '),
                          specs: p.specs?.length ? p.specs : [{ label: 'GSM', value: '' }],
                          shades: p.shades?.length ? p.shades : [{ name: '', hex: '#4F1020', code: '' }],
                        });
                      }}
                      className="p-2 rounded-lg hover:bg-[#F1E7DD] text-[#4F1020] cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteItem('products', p._id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BLOGS TAB */}
        {tab === 'blogs' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetch('/api/admin/blogs', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  credentials: 'include',
                  body: JSON.stringify(blogForm),
                });
                setBlogForm({ title: '', excerpt: '', content: '', coverImage: '', status: 'published' });
                showToast('Article published');
                loadAll();
              }}
              className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E6D8CC] space-y-3.5 h-fit"
            >
              <h2 className="font-serif text-xl font-bold text-[#4F1020]">New Article</h2>
              <input required placeholder="Title" value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} className={inputCls} />
              <input placeholder="Excerpt" value={blogForm.excerpt} onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })} className={inputCls} />
              <input placeholder="Cover Image URL" value={blogForm.coverImage} onChange={(e) => setBlogForm({ ...blogForm, coverImage: e.target.value })} className={inputCls} />
              <textarea required rows={5} placeholder="Article Content" value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} className={inputCls} />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-[#4F1020] hover:bg-[#240710] text-[#F6E6A6] text-sm font-semibold cursor-pointer">
                Publish Article
              </button>
            </form>
            <div className="lg:col-span-7 space-y-3">
              {blogs.map((b) => (
                <div key={b._id} className="bg-white p-4 rounded-2xl border border-[#E6D8CC] flex items-center justify-between">
                  <div>
                    <div className="font-serif text-base font-bold text-[#4F1020]">{b.title}</div>
                    <div className="text-xs text-[#6E5A5E]">/blog/{b.slug}</div>
                  </div>
                  <button type="button" onClick={() => deleteItem('blogs', b._id)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQS TAB */}
        {tab === 'faqs' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetch('/api/admin/faqs', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  credentials: 'include',
                  body: JSON.stringify(faqForm),
                });
                setFaqForm({ question: '', answer: '', category: 'Products', isAeoFeatured: false });
                showToast('FAQ added');
                loadAll();
              }}
              className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E6D8CC] space-y-3.5 h-fit"
            >
              <h2 className="font-serif text-xl font-bold text-[#4F1020]">Add FAQ</h2>
              <input required placeholder="Question" value={faqForm.question} onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })} className={inputCls} />
              <textarea required rows={4} placeholder="Direct 40-60 word answer (AEO)" value={faqForm.answer} onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })} className={inputCls} />
              <label className="flex items-center gap-2 text-xs font-semibold text-[#4F1020] cursor-pointer">
                <input type="checkbox" checked={faqForm.isAeoFeatured} onChange={(e) => setFaqForm({ ...faqForm, isAeoFeatured: e.target.checked })} className="accent-[#4F1020]" />
                Feature in Home AEO Block
              </label>
              <button type="submit" className="w-full py-2.5 rounded-xl bg-[#4F1020] hover:bg-[#240710] text-[#F6E6A6] text-sm font-semibold cursor-pointer">
                Add FAQ
              </button>
            </form>
            <div className="lg:col-span-7 space-y-3">
              {faqs.map((f) => (
                <div key={f._id} className="bg-white p-4 rounded-2xl border border-[#E6D8CC] flex items-start justify-between gap-4">
                  <div>
                    <div className="font-semibold text-sm text-[#4F1020]">{f.question}</div>
                    <div className="text-xs text-[#6E5A5E] mt-1 leading-relaxed">{f.answer}</div>
                  </div>
                  <button type="button" onClick={() => deleteItem('faqs', f._id)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {tab === 'testimonials' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetch('/api/admin/testimonials', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  credentials: 'include',
                  body: JSON.stringify(testForm),
                });
                setTestForm({ name: '', company: '', city: '', role: 'Director', quote: '' });
                showToast('Review added');
                loadAll();
              }}
              className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E6D8CC] space-y-3.5 h-fit"
            >
              <h2 className="font-serif text-xl font-bold text-[#4F1020]">Add Client Review</h2>
              <input required placeholder="Client Name" value={testForm.name} onChange={(e) => setTestForm({ ...testForm, name: e.target.value })} className={inputCls} />
              <input required placeholder="Company" value={testForm.company} onChange={(e) => setTestForm({ ...testForm, company: e.target.value })} className={inputCls} />
              <input required placeholder="City" value={testForm.city} onChange={(e) => setTestForm({ ...testForm, city: e.target.value })} className={inputCls} />
              <textarea required rows={3} placeholder="Quote" value={testForm.quote} onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })} className={inputCls} />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-[#4F1020] hover:bg-[#240710] text-[#F6E6A6] text-sm font-semibold cursor-pointer">
                Add Review
              </button>
            </form>
            <div className="lg:col-span-7 space-y-3">
              {testimonials.map((item) => (
                <div key={item._id} className="bg-white p-4 rounded-2xl border border-[#E6D8CC] flex items-start justify-between gap-4">
                  <div>
                    <div className="font-semibold text-sm text-[#4F1020]">
                      {item.name} &mdash; {item.company} ({item.city})
                    </div>
                    <div className="text-xs text-[#6E5A5E] mt-1 italic">&ldquo;{item.quote}&rdquo;</div>
                  </div>
                  <button type="button" onClick={() => deleteItem('testimonials', item._id)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
          </div>
        </div>
      </div>
    </>
  );
}
