'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { TextMask, ParallaxImage, EDITORIAL_EASE } from '@/components/MotionPrimitives';

export function Hero() {
  const { personal } = portfolioData;
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-5 sm:px-8"
      aria-label="Introduction"
    >
      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left: Editorial Intro */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Line */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-ink-muted"
            >
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="w-2 h-2 rounded-full bg-terracotta" />
                {personal.currentRole} · Raxwo Pvt Ltd
              </span>
              <span aria-hidden="true">/</span>
              <span>{personal.location}</span>
            </motion.div>

            {/* Masked Kinetic Display Heading */}
            <h1 className="font-serif text-[42px] sm:text-[56px] lg:text-[64px] leading-[1.05] tracking-tight text-ink">
              <TextMask delay={0.05}>Associate Software</TextMask>
              <TextMask delay={0.14}>
                Engineer <span className="italic text-terracotta">&amp; Full-Stack</span>
              </TextMask>
              <TextMask delay={0.22}>Builder.</TextMask>
            </h1>

            {/* Pitch */}
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EDITORIAL_EASE }}
              className="text-base sm:text-[17px] text-ink-secondary leading-[1.7] max-w-xl"
            >
              I&apos;m <strong className="font-semibold text-ink">{personal.fullName}</strong>. {personal.pitch}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.a
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-ink text-paper hover:bg-terracotta hover:text-white text-sm font-medium transition-colors shadow-sm"
              >
                Explore work
                <ArrowDownRight size={16} />
              </motion.a>

              <motion.a
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                href={personal.resumeUrl}
                download="Dineth_Sanjula_CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-line-strong hover:border-ink text-ink text-sm font-medium bg-elevated/60 hover:bg-surface transition-colors"
              >
                <Download size={15} />
                Download CV
              </motion.a>
            </motion.div>

            {/* Quiet direct links */}
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.46 }}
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

          {/* Right: Editorial Framed Portrait with Parallax */}
          <motion.figure
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 max-w-[320px] sm:max-w-[360px] lg:max-w-none w-full mx-auto lg:mx-0 group"
          >
            <div className="p-2.5 bg-surface border border-line rounded-2xl shadow-md">
              <ParallaxImage className="aspect-[4/5] w-full rounded-xl bg-surface" offset={16}>
                <Image
                  src={personal.profilePhoto}
                  alt={personal.fullName}
                  fill
                  priority
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 360px, 420px"
                />
              </ParallaxImage>
            </div>
            <figcaption className="mt-3 px-1 flex items-center justify-between text-[11px] font-mono text-ink-muted">
              <span>Dineth Sanjula Weerakkody</span>
              <span>BSc (Hons) IT · SLIIT</span>
            </figcaption>
          </motion.figure>
        </div>

        {/* Grounded Editorial Highlights Bar */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: EDITORIAL_EASE }}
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
