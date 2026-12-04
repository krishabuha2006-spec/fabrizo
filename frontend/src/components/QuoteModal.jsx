'use client';

import React from 'react';
import { X, Clock, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import InquiryForm from './InquiryForm.jsx';

export default function QuoteModal() {
  const { quoteModal, closeQuoteModal, data } = useApp();

  return (
    <AnimatePresence>
      {quoteModal.open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#140308]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          onClick={closeQuoteModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="no-scrollbar bg-[#FBF5F0] rounded-3xl max-w-3xl w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-[#D4A62A]/40"
          >
            {/* Luxury Gradient Header */}
            <div className="sticky top-0 z-10 bg-gradient-to-r from-[#240710] via-[#4F1020] to-[#390B17] text-white px-6 py-4 border-b border-[#D4A62A]/40 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full overflow-hidden shadow-md shrink-0 ring-1 ring-[#D4A62A]/70">
                  <img
                    src="/images/logo-mark.png"
                    alt={data.company.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 id="quote-modal-title" className="font-serif text-xl sm:text-2xl font-bold text-white">
                      Request B2B Quote / Sample
                    </h2>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F2D675]/15 border border-[#F2D675]/40 text-[10px] font-semibold text-[#F6E6A6]">
                      <Clock className="w-3 h-3" /> 24h Reply
                    </span>
                  </div>
                  <p className="text-xs text-white/75 mt-0.5 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4A62A]" />
                    <span>Direct mill pricing &amp; pan-India dispatch from {data.company.city}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeQuoteModal}
                aria-label="Close modal"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white/85 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <InquiryForm
                type="product"
                defaultProduct={quoteModal.product}
                defaultRequestSample={quoteModal.requestSample}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
