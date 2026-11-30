'use client';

import React from 'react';
import { motion } from 'framer-motion';

const TECHNOLOGIES = [
  'React',
  'Next.js',
  'React Native',
  'Node.js',
  'Express.js',
  'MongoDB',
  'TypeScript',
  'Kotlin',
  'Python',
  'Supabase',
  'Spring Boot',
  'MySQL',
  'AWS Cloud',
  'Microsoft Azure',
  'Flutter',
  'Tailwind CSS',
];

export function TechMarquee() {
  return (
    <div
      className="py-5 sm:py-6 border-y border-line bg-surface/60 overflow-hidden relative select-none"
      aria-label="Technologies ticker"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-paper to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-paper to-transparent z-10" />

      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
        className="flex items-center gap-8 sm:gap-12 whitespace-nowrap w-max will-change-transform"
      >
        {[...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, idx) => (
          <span
            key={`${tech}-${idx}`}
            className="inline-flex items-center gap-8 sm:gap-12 font-serif italic text-xl sm:text-2xl text-ink-secondary hover:text-terracotta transition-colors"
          >
            <span>{tech}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta/50" aria-hidden="true" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
