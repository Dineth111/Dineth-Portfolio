'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Download, Briefcase, Code2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { TextMask, ParallaxImage, EDITORIAL_EASE } from '@/components/MotionPrimitives';
import { MagneticButton } from '@/components/MagneticButton';

export function Hero() {
  const { personal } = portfolioData;
  const roles = personal.subRoles || [personal.title];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section
      id="home"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-5 sm:px-8 overflow-hidden"
      aria-label="Introduction"
    >
      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Editorial Intro */}
          <div className="lg:col-span-7 space-y-6">
            {/* Animated Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-line text-xs font-mono text-ink-secondary"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terracotta opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-terracotta" />
              </span>
              <span>{personal.currentRole} · Raxwo Pvt Ltd</span>
            </motion.div>

            {/* Masked Kinetic Display Heading */}
            <div>
              <h1 className="font-serif text-[44px] sm:text-[58px] lg:text-[66px] leading-[1.04] tracking-tight text-ink">
                <TextMask delay={0.05}>Dineth Sanjula</TextMask>
                <TextMask delay={0.14}>
                  <span className="italic text-terracotta">Weerakkody.</span>
                </TextMask>
              </h1>

              {/* Animated Cycling Role Ticker */}
              <div className="h-9 sm:h-11 mt-4 flex items-center gap-2.5 overflow-hidden">
                <span className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                  Role //
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    className="text-base sm:text-xl font-semibold text-terracotta"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Pitch */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EDITORIAL_EASE }}
              className="text-base sm:text-[17px] text-ink-secondary leading-[1.7] max-w-xl"
            >
              {personal.pitch}
            </motion.p>

            {/* Magnetic Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticButton
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-ink text-paper hover:bg-terracotta hover:text-white text-sm font-medium transition-colors shadow-sm"
              >
                Explore work
                <ArrowDownRight size={16} />
              </MagneticButton>

              <MagneticButton
                href={personal.resumeUrl}
                download="Dineth_Sanjula_CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-line-strong hover:border-ink text-ink text-sm font-medium bg-elevated/80 hover:bg-surface transition-colors"
              >
                <Download size={15} className="text-terracotta" />
                Download CV
              </MagneticButton>
            </motion.div>

            {/* Quiet direct links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.44 }}
              className="pt-4 border-t border-line flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-mono text-ink-secondary"
            >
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
            </motion.div>
          </div>

          {/* Right: Editorial Framed Portrait with Tasteful Floating Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 relative max-w-[320px] sm:max-w-[360px] lg:max-w-none w-full mx-auto lg:mx-0 group"
          >
            <div className="p-2.5 bg-surface border border-line rounded-2xl shadow-lg">
              <ParallaxImage className="aspect-[4/5] w-full rounded-xl bg-surface" offset={16}>
                <Image
                  src={personal.profilePhoto}
                  alt={personal.fullName}
                  fill
                  priority
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 360px, 420px"
                />
              </ParallaxImage>
            </div>

            {/* Gentle Floating Editorial Card 1: Current Company */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-3 sm:-left-6 px-3.5 py-2.5 rounded-xl bg-paper/95 backdrop-blur-md border border-line shadow-lg flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-terracotta text-white flex items-center justify-center shrink-0">
                <Briefcase size={16} />
              </div>
              <div>
                <div className="text-xs font-semibold text-ink leading-tight">Raxwo Pvt Ltd</div>
                <div className="text-[10px] font-mono text-ink-muted">Associate SE · ERP</div>
              </div>
            </motion.div>

            {/* Gentle Floating Editorial Card 2: Shipped Projects */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="absolute -top-3 -right-2 sm:-right-5 px-3.5 py-2 rounded-xl bg-paper/95 backdrop-blur-md border border-line shadow-lg flex items-center gap-2.5"
            >
              <Code2 size={15} className="text-terracotta shrink-0" />
              <div className="text-[11px] font-mono font-medium text-ink">
                15+ Builds · SLIIT
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated Editorial Highlights Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-line"
        >
          {personal.highlights.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-3">
              <span className="font-serif text-3xl sm:text-4xl text-terracotta">
                {stat.value}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-ink-secondary">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
