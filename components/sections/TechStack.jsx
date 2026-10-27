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
    <div className="py-12 sm:py-16 border-y border-slate-200 dark:border-white/5 bg-slate-100/70 dark:bg-[#020617]/40 backdrop-blur-2xl overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-transparent to-slate-50 dark:from-[#020617] dark:via-transparent dark:to-[#020617] z-10 pointer-events-none" />

      <motion.div
        animate={shouldReduceMotion ? undefined : { x: [0, -1500] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="flex gap-12 sm:gap-20 whitespace-nowrap will-change-transform"
      >
        {[...technologies, ...technologies, ...technologies].map((tech, idx) => (
          <span
            key={idx}
            className="text-3xl sm:text-6xl font-black text-slate-300 dark:text-white/10 uppercase tracking-tight hover:text-emerald-500/50 dark:hover:text-emerald-500/30 transition-colors select-none flex items-center gap-6"
          >
            {tech} <span className="text-emerald-500/40 text-xl sm:text-3xl font-light">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
