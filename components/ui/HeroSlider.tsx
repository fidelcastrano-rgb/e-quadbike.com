'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const slides = [
  {
    id: 1,
    badge: 'Next-Generation Electric ATVs',
    titleLine1: 'SILENT POWER.',
    titleLine2: 'NO COMPROMISE.',
    subtitle: "UK's premier destination for high-performance electric quad bikes. Delivering 100% torque from zero RPM, zero emissions, and near-silent operation.",
    image: '/imgdert.webp',
    ctaPrimary: { label: 'Explore All Models', href: '/shop' },
    ctaSecondary: { label: 'View Price List', href: '/about' },
  },
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-[90vh] min-h-[650px] w-full overflow-hidden bg-[#050505] flex items-center justify-center">
      {/* Slide Image Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 0.45, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={slides[currentSlide].image}
            alt={slides[currentSlide].titleLine1}
            fill
            className="object-cover object-center filter brightness-[0.7] contrast-[1.05]"
            priority={currentSlide === 0}
            referrerPolicy="no-referrer"
          />
          {/* Subtle elegant dark vignetting overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/40 to-[#050505]" />
          <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#050505] to-transparent pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
        {/* Animated Badge */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`badge-${currentSlide}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.4 }}
            className="mb-6 px-4 py-1.5 border border-emerald-500/30 bg-emerald-500/10 rounded-full text-[10px] uppercase tracking-[0.25em] text-emerald-400 font-semibold"
          >
            {slides[currentSlide].badge}
          </motion.div>
        </AnimatePresence>

        {/* Hero Title */}
        <div className="max-w-4xl mb-6">
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${currentSlide}`}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-none"
            >
              {slides[currentSlide].titleLine1}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400">
                {slides[currentSlide].titleLine2}
              </span>
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Subheading text */}
        <div className="max-w-2xl mb-10">
          <AnimatePresence mode="wait">
            <motion.p
              key={`subtitle-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed font-sans"
            >
              {slides[currentSlide].subtitle}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* CTA Buttons */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`ctas-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4 relative z-20"
          >
            <Link
              href={slides[currentSlide].ctaPrimary.href}
              className="px-10 py-4 bg-blue-600 hover:bg-blue-500 rounded-full font-bold uppercase text-xs tracking-widest text-white transition-all shadow-lg shadow-blue-600/20 hover:scale-[1.02] active:scale-95 duration-200"
            >
              {slides[currentSlide].ctaPrimary.label}
            </Link>
            <Link
              href={slides[currentSlide].ctaSecondary.href}
              className="px-10 py-4 border border-white/20 hover:border-white/40 rounded-full font-bold uppercase text-xs tracking-widest text-white hover:bg-white/5 transition-all hover:scale-[1.02] active:scale-95 duration-200"
            >
              {slides[currentSlide].ctaSecondary.label}
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Progress indicators / dots using the Elegant Dark styling (w-12 h-1 lines) */}
        <div className="mt-16 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-12 bg-blue-500' : 'w-12 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Manual Slide Controls */}
      <div className="absolute bottom-10 right-8 z-20 flex gap-4 hidden md:flex">
        <button
          onClick={prevSlide}
          className="p-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white hover:bg-white/10 hover:border-blue-500/50 transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={nextSlide}
          className="p-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white hover:bg-white/10 hover:border-blue-500/50 transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
