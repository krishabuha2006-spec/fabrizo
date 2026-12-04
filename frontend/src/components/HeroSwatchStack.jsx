'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const SWATCHES = [
  {
    id: 'showroom',
    src: '/images/hero-fabrics.jpg',
    alt: 'Aadishiv Fabrizo draped royal maroon, gold, and ivory silk-blend textiles',
    tag: 'Signature Collection',
    sub: 'Saree & Dress Base',
  },
  {
    id: 'grey',
    src: '/images/grey-material.jpg',
    alt: 'Unbleached loom-state Grey Material rolls',
    tag: 'Grey Material',
    sub: '65–120 GSM · RFD Ready',
  },
  {
    id: 'dyed',
    src: '/images/dyed-material.jpg',
    alt: 'Soft-flow Dyed Material saree fabrics in maroon and gold',
    tag: 'Dyed Material',
    sub: '120+ Shades · ISO Grade 4-5',
  },
];

export default function HeroSwatchStack({ city = 'Surat' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SWATCHES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // Compute slot position relative to activeIndex: 0 = front, 1 = right-back, 2 = left-back
  const getSlotProps = (idx) => {
    const rel = (idx - activeIndex + SWATCHES.length) % SWATCHES.length;
    if (rel === 0) {
      return {
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        zIndex: 30,
        opacity: 1,
      };
    }
    if (rel === 1) {
      return {
        x: 92,
        y: 18,
        rotate: 8,
        scale: 0.84,
        zIndex: 20,
        opacity: 0.92,
      };
    }
    return {
      x: -92,
      y: -14,
      rotate: -8,
      scale: 0.84,
      zIndex: 10,
      opacity: 0.92,
    };
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={handleMouseLeave}
      className="relative py-4 select-none"
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-[400px] sm:h-[440px] flex items-center justify-center"
      >
        {SWATCHES.map((item, idx) => {
          const slot = getSlotProps(idx);
          const isFront = idx === activeIndex;

          return (
            <motion.div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              animate={{
                x: slot.x,
                y: slot.y,
                rotate: slot.rotate,
                scale: slot.scale,
                zIndex: slot.zIndex,
                opacity: slot.opacity,
              }}
              whileHover={{
                scale: isFront ? 1.03 : 0.89,
                y: slot.y - 8,
              }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 24,
              }}
              className={`absolute w-64 sm:w-72 h-80 sm:h-96 rounded-2xl overflow-hidden cursor-pointer shadow-2xl bg-[#240710] ${isFront
                ? 'border-2 border-[#F2D675]/85 ring-4 ring-[#D4A62A]/15'
                : 'border border-[#F2D675]/40'
                }`}
            >
              {/* Gentle continuous fabric breath */}
              <motion.div
                animate={{ scale: isFront ? [1, 1.04, 1] : 1 }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-full h-full"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Moving silk sheen highlight on active card */}
              {isFront && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-120%' }}
                  animate={{ x: '220%' }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: [0.2, 0.7, 0.2, 1],
                  }}
                  className="absolute inset-y-0 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#F6E6A6]/20 to-transparent pointer-events-none"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#240710] via-[#240710]/20 to-transparent" />

              {/* Top pill tag (always readable even on side cards) */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-[#240710]/80 backdrop-blur-md border border-[#D4A62A]/45 text-[10px] font-bold uppercase tracking-wider text-[#F6E6A6]">
                  {item.tag}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Swatch Switcher Dots */}
      <div className="flex items-center justify-center gap-2 mt-2">
        {SWATCHES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${s.tag}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex
              ? 'w-7 bg-[#F2D675]'
              : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
          />
        ))}
      </div>
    </div>
  );
}
