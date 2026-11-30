'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export function Hero() {
  const { personal } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="home"
      className="pt-28 pb-20 sm:pt-36 sm:pb-28 px-5 sm:px-8"
      aria-label="Introduction"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: Editorial Intro */}
          <motion.div {...fadeUp} className="lg:col-span-8 space-y-7">
            {/* Location & Availability line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-ink-muted">
              <span className="inline-flex items-center gap-2 text-ink-secondary">
                <span className="w-2 h-2 rounded-full bg-terracotta" />
                {personal.location}
              </span>
              <span aria-hidden="true">/</span>
              <span>{personal.availabilityStatus}</span>
            </div>

            {/* Display Heading */}
            <h1 className="font-serif text-[42px] sm:text-[58px] lg:text-[66px] leading-[1.06] tracking-tight text-ink">
              Software developer &amp;{' '}
              <span className="italic text-terracotta">IT project manager</span>{' '}
              building web, mobile, and AI applications.
            </h1>

            {/* Grounded intro paragraph */}
            <p className="text-base sm:text-[17px] text-ink-secondary leading-[1.7] max-w-2xl">
              I&apos;m <strong className="font-semibold text-ink">{personal.fullName}</strong>, an Information Technology undergraduate at{' '}
              <span className="text-ink font-medium">{personal.educationInstitution}</span> and recent IT intern at{' '}
              <span className="text-ink font-medium">Airport &amp; Aviation Services (AASL)</span>. {personal.pitch}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-ink text-paper hover:bg-terracotta hover:text-white text-sm font-medium transition-colors"
              >
                Selected work
                <ArrowDownRight size={16} />
              </a>

              <a
                href={personal.resumeUrl}
                download="Dineth_Sanjula_CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-line-strong hover:border-ink text-ink text-sm font-medium bg-transparent hover:bg-surface/70 transition-colors"
              >
                <Download size={15} />
                Download résumé
              </a>
            </div>

            {/* Quiet direct links */}
            <div className="pt-4 border-t border-line flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-mono text-ink-secondary">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-terracotta transition-colors"
              >
                GitHub <ArrowUpRight size={13} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-terracotta transition-colors"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-1 hover:text-terracotta transition-colors"
              >
                {personal.email}
              </a>
            </div>
          </motion.div>

          {/* Right: Clean Framed Portrait */}
          <motion.figure
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
                })}
            className="lg:col-span-4 max-w-[280px] sm:max-w-[320px] lg:max-w-none w-full"
          >
            <div className="p-2 bg-surface border border-line rounded-lg">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded bg-surface">
                <Image
                  src={personal.profilePhoto}
                  alt={personal.fullName}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 320px, 340px"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-[11px] font-mono text-ink-muted">
              <span>W. A. Dineth Sanjula</span>
              <span>BSc (Hons) IT · SLIIT</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
