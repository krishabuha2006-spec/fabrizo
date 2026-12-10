'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    if (sessionStorage.getItem('af_preloader_shown')) return;

    setVisible(true);
    sessionStorage.setItem('af_preloader_shown', '1');
    const timer = setTimeout(() => setVisible(false), 1150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.2, 0.7, 0.2, 1] } }}
          className="fixed inset-0 z-50 bg-[#240710] flex flex-col items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="rgba(242,214,117,0.18)"
                strokeWidth="2.5"
              />
              <motion.circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="url(#preloaderGold)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              />
              <defs>
                <linearGradient id="preloaderGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A47A14" />
                  <stop offset="50%" stopColor="#F2D675" />
                  <stop offset="100%" stopColor="#F6E6A6" />
                </linearGradient>
              </defs>
            </svg>

            <motion.div
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
              className="w-20 h-20 rounded-full overflow-hidden flex items-center justify-center shadow-2xl"
            >
              <img
                src="/images/logo-mark.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.45 }}
            className="mt-4 font-serif text-lg tracking-[0.2em] uppercase text-[#F2D675]"
          >
            Aadishiv Fabrizo<sup className="text-[10px] font-sans font-bold tracking-normal ml-0.5">TM</sup>
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
