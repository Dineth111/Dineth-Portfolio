'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function TechStack() {
  const shouldReduceMotion = useReducedMotion();
  const technologies = [
    'React',
    'Next.js',
    'React Native',
    'Kotlin',
    'TypeScript',
    'Node.js',
    'Spring Boot',
    'MongoDB',
    'Express',
    'MySQL',
    'Java',
    'Python',
    'Dart & Flutter',
    'Tailwind CSS',
    'Framer Motion',
    'Supabase',
  ];

  return (
    <div className="py-12 sm:py-16 border-y border-white/5 dark:border-white/5 light:border-slate-200 bg-[#020617]/40 dark:bg-[#020617]/40 light:bg-slate-100/60 backdrop-blur-2xl overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-[#020617] dark:from-[#020617] light:from-slate-50 via-transparent to-[#020617] dark:to-[#020617] light:to-slate-50 z-10 pointer-events-none" />

      <motion.div
        animate={shouldReduceMotion ? undefined : { x: [0, -1500] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="flex gap-12 sm:gap-20 whitespace-nowrap will-change-transform"
      >
        {[...technologies, ...technologies, ...technologies].map((tech, idx) => (
          <span
            key={idx}
            className="text-3xl sm:text-6xl font-black text-white/10 dark:text-white/10 light:text-slate-300 uppercase tracking-tight hover:text-emerald-500/30 transition-colors select-none flex items-center gap-6"
          >
            {tech} <span className="text-emerald-500/30 text-xl sm:text-3xl font-light">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
