'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function AdminLoginCard({ onSuccess }) {
  const { showToast, data } = useApp();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: form.email.trim(),
          password: form.password,
        }),
      });
      const d = await res.json();
      if (!res.ok) {
        throw new Error(d.error || 'Invalid email or password');
      }
      showToast('Signed in to Aadishiv Fabrizo Console', 'success');
      onSuccess?.(d.user);
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 flex items-center justify-center px-4 bg-[#FBF5F0]">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
        className="w-full max-w-md rounded-3xl overflow-hidden bg-white border border-[#D4A62A]/40 shadow-2xl"
      >
        {/* Maroon & Gold Header */}
        <div className="bg-gradient-to-r from-[#240710] via-[#4F1020] to-[#390B17] text-white p-7 text-center border-b border-[#D4A62A]/40">
          <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-3 ring-2 ring-[#F2D675] shadow-lg">
            <img
              src="/images/logo-mark.png"
              alt={data.company.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="font-serif text-2xl font-bold text-white">
            {data.company.name}
            <sup className="text-[10px] font-sans font-bold text-[#F2D675] ml-0.5">TM</sup> Console
          </h1>
          <p className="text-xs text-[#F6E6A6]/90 mt-1 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F2D675]" />
            <span>Authorized Trade &amp; Catalog Management</span>
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-7 space-y-5 bg-[#FBF5F0]/50">
          {error && (
            <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4F1020] mb-1.5">
              Admin Email
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-[#A47A14] absolute left-3.5 pointer-events-none" />
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="admin@aadishivfabrizo.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#DFD2C5] bg-white text-sm text-[#2A171B] focus:outline-none focus:ring-2 focus:ring-[#D4A62A]/60 focus:border-[#D4A62A]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4F1020] mb-1.5">
              Password
            </label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-[#A47A14] absolute left-3.5 pointer-events-none" />
              <input
                type={showPass ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#DFD2C5] bg-white text-sm text-[#2A171B] focus:outline-none focus:ring-2 focus:ring-[#D4A62A]/60 focus:border-[#D4A62A]"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? 'Hide password' : 'Show password'}
                className="absolute right-3 text-[#6E5A5E] hover:text-[#4F1020] cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="shimmer-hover w-full py-3 rounded-xl bg-gradient-to-r from-[#4F1020] via-[#7C2D37] to-[#4F1020] text-[#F6E6A6] border border-[#D4A62A]/50 font-bold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-60 min-h-[44px]"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Signing In...
              </>
            ) : (
              <>
                <span>Sign In to Console</span>
                <ArrowRight className="w-4 h-4 text-[#F2D675]" />
              </>
            )}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
