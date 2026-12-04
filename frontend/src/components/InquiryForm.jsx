'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Upload, Loader2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

const generalSchema = z.object({
  name: z.string().trim().min(2, 'Name is required'),
  company: z.string().trim().optional().default(''),
  email: z.string().trim().email('Valid email required'),
  phone: z.string().trim().min(7, 'Valid phone number required'),
  city: z.string().trim().min(2, 'City is required'),
  subject: z.string().trim().optional().default(''),
  message: z.string().trim().min(5, 'Please enter your message'),
  honeypot: z.string().max(0).optional().default(''),
});

const productSchema = z.object({
  name: z.string().trim().min(2, 'Name is required'),
  company: z.string().trim().min(2, 'Company name is required'),
  email: z.string().trim().email('Valid email required'),
  phone: z.string().trim().min(7, 'Valid phone number required'),
  city: z.string().trim().min(2, 'City is required'),
  category: z.string().trim().optional().default(''),
  product: z.string().trim().min(1, 'Select a fabric'),
  quantity: z.string().trim().min(1, 'Quantity is required'),
  unit: z.enum(['meter', 'thaan', 'kg', 'yards']).default('meter'),
  requiredByDate: z.string().trim().optional().default(''),
  shade: z.string().trim().optional().default(''),
  requestSample: z.boolean().optional().default(false),
  message: z.string().trim().optional().default(''),
  honeypot: z.string().max(0).optional().default(''),
});

export default function InquiryForm({
  type = 'general',
  defaultProduct = '',
  defaultRequestSample = false,
}) {
  const { data, tradeMode, showToast } = useApp();
  const [submittedRef, setSubmittedRef] = useState('');
  const [file, setFile] = useState(null);
  const [serverError, setServerError] = useState('');

  const isProduct = type === 'product';
  const schema = isProduct ? productSchema : generalSchema;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      city: '',
      subject: '',
      category: data.categories[0]?.slug || '',
      product: defaultProduct || data.products[0]?.name || 'Grey Material',
      quantity: '',
      unit: 'meter',
      requiredByDate: '',
      shade: '',
      requestSample: defaultRequestSample,
      message: '',
      honeypot: '',
    },
  });

  const selectedCategory = watch('category');

  const categoryProducts = useMemo(() => {
    if (!selectedCategory) return data.products;
    const matched = data.products.filter((p) => p.category?.slug === selectedCategory);
    return matched.length ? matched : data.products;
  }, [data.products, selectedCategory]);

  useEffect(() => {
    if (defaultProduct) {
      setValue('product', defaultProduct);
      const prodObj = data.products.find((p) => p.name === defaultProduct);
      if (prodObj?.category?.slug) setValue('category', prodObj.category.slug);
    }
    setValue('requestSample', defaultRequestSample);
  }, [defaultProduct, defaultRequestSample, data.products, setValue]);

  const onSubmit = async (values) => {
    setServerError('');
    try {
      const formData = new FormData();
      formData.append('type', type);
      formData.append('mode', tradeMode);
      formData.append('sourcePage', typeof window !== 'undefined' ? window.location.pathname : '/');
      Object.entries(values).forEach(([k, v]) => {
        if (v !== undefined && v !== null) formData.append(k, String(v));
      });
      if (file) formData.append('attachment', file);

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Submission failed');

      setSubmittedRef(json.referenceNumber || json.id || 'AF-RECEIVED');
      showToast(json.message || 'We reply within 24 business hours.', 'success');
      reset();
      setFile(null);
    } catch (err) {
      setServerError(err.message);
      showToast(err.message, 'error');
    }
  };

  if (submittedRef) {
    return (
      <div
        aria-live="polite"
        className="bg-white border border-[#D4A62A]/45 rounded-2xl p-8 text-center shadow-xs"
      >
        <CheckCircle2 className="w-11 h-11 text-emerald-700 mx-auto mb-3" />
        <h3 className="font-serif text-2xl font-bold text-[#4F1020]">Thank You for Your Inquiry</h3>
        <div className="inline-block mt-2 px-3 py-1 rounded-full bg-[#4F1020] text-[#F2D675] text-xs font-mono font-semibold">
          Ref: {submittedRef}
        </div>
        <p className="text-sm text-[#6E5A5E] mt-3 max-w-md mx-auto">
          Confirmation sent to your email. Our {data.company.city} desk replies within 24 business hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedRef('')}
          className="mt-5 px-5 py-2 rounded-lg bg-[#4F1020] text-[#F6E6A6] text-xs font-semibold cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  const labelCls = 'block text-xs font-semibold text-[#2A171B] mb-1';
  const inputCls =
    'w-full px-3.5 py-2 rounded-lg border border-[#DFD2C5] bg-white text-sm text-[#2A171B] placeholder:text-[#9A878B] focus:outline-none focus:ring-2 focus:ring-[#D4A62A]/50 focus:border-[#D4A62A] transition-colors';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register('honeypot')}
      />

      {serverError && (
        <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className={labelCls}>Full Name *</label>
          <input {...register('name')} placeholder="Enter full name" className={inputCls} />
          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelCls}>Company Name {isProduct ? '*' : ''}</label>
          <input {...register('company')} placeholder="Enter company name" className={inputCls} />
          {errors.company && <p className="text-xs text-red-600 mt-1">{errors.company.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div>
          <label className={labelCls}>Email *</label>
          <input {...register('email')} type="email" placeholder="Email address" className={inputCls} />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className={labelCls}>Phone / WhatsApp *</label>
          <input {...register('phone')} placeholder="+91 Phone number" className={inputCls} />
          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>}
        </div>
        <div>
          <label className={labelCls}>City *</label>
          <input {...register('city')} placeholder="Delivery city" className={inputCls} />
          {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city.message}</p>}
        </div>
      </div>

      {!isProduct && (
        <div>
          <label className={labelCls}>Subject</label>
          <input {...register('subject')} placeholder="Inquiry subject" className={inputCls} />
        </div>
      )}

      {isProduct && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className={labelCls}>Category</label>
              <select {...register('category')} className={inputCls}>
                {data.categories.map((c) => (
                  <option key={c._id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Fabric / Material *</label>
              <select {...register('product')} className={inputCls}>
                {categoryProducts.map((p) => (
                  <option key={p._id} value={p.name}>
                    {p.name}
                  </option>
                ))}
                <option value="Custom Requirement">Custom Requirement</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className={labelCls}>Quantity *</label>
              <input {...register('quantity')} placeholder="Quantity" className={inputCls} />
              {errors.quantity && <p className="text-xs text-red-600 mt-1">{errors.quantity.message}</p>}
            </div>
            <div>
              <label className={labelCls}>Unit</label>
              <select {...register('unit')} className={inputCls}>
                <option value="meter">Metres</option>
                <option value="thaan">Thaans</option>
                <option value="kg">Kg</option>
                <option value="yards">Yards</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Required By</label>
              <input type="date" {...register('requiredByDate')} className={inputCls} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-end">
            <div>
              <label className={labelCls}>Shade / Colour</label>
              <input {...register('shade')} placeholder="Shade or colour name" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Attach Swatch / Design (Optional)</label>
              <label className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-dashed border-[#D4A62A]/60 bg-white text-xs text-[#6E5A5E] cursor-pointer hover:border-[#4F1020]">
                <Upload className="w-4 h-4 text-[#A47A14] shrink-0" />
                <span className="truncate">{file ? file.name : 'Upload PDF or Image (max 5MB)'}</span>
                <input
                  type="file"
                  className="hidden"
                  accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#4F1020] font-medium cursor-pointer pt-1">
            <input
              type="checkbox"
              {...register('requestSample')}
              className="w-4 h-4 accent-[#4F1020] rounded cursor-pointer"
            />
            Send a 1-meter sample swatch / shade card first
          </label>
        </>
      )}

      <div>
        <label className={labelCls}>Notes / Message {isProduct ? '(Optional)' : '*'}</label>
        <textarea
          {...register('message')}
          rows={2}
          placeholder="GSM, width (44&quot; / 58&quot;), or delivery notes"
          className={inputCls}
        />
        {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 px-6 rounded-xl bg-[#4F1020] hover:bg-[#240710] disabled:opacity-60 text-[#F6E6A6] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px]"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
          </>
        ) : (
          <>
            <span>Submit Inquiry</span>
            <ArrowRight className="w-4 h-4 text-[#F2D675]" />
          </>
        )}
      </button>
    </form>
  );
}
