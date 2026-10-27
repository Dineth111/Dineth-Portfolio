'use client';

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import {
  Zap,
  ChevronRight,
  Download,
  Code2,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { MagneticButton } from '@/components/MagneticButton';

export function Hero() {
  const { personal } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personal.subRoles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [personal.subRoles.length]);

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center px-4 sm:px-8 overflow-hidden pt-28 sm:pt-32 pb-16 bg-[#020617] dark:bg-[#020617] light:bg-slate-50 transition-colors"
      aria-label="Introduction"
    >
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 animate-grid opacity-[0.03] dark:opacity-[0.04] light:opacity-[0.02]" />
        <div className="absolute -top-[15%] -left-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-emerald-500/15 dark:bg-emerald-500/15 light:bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[0%] right-[-5%] w-[45vw] h-[45vw] max-w-[550px] max-h-[550px] bg-cyan-500/15 dark:bg-cyan-500/15 light:bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Column: Headline and Bio */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
          {/* Availability Badge */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 bg-white/5 dark:bg-white/5 light:bg-emerald-50 border border-emerald-500/20 px-4 py-1.5 rounded-full backdrop-blur-md"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 dark:text-emerald-400 light:text-emerald-700">
              {personal.availabilityStatus}
            </span>
          </motion.div>

          {/* Main Name Heading */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] uppercase italic text-white dark:text-white light:text-slate-900">
              Dineth <br />
              <span className="text-emerald-500">
                Sanjula<span className="text-white dark:text-white light:text-slate-900">.</span>
              </span>
            </h1>

            {/* Cycling Dynamic Role */}
            <div className="h-10 sm:h-12 mt-4 flex items-center">
              <span className="text-xs sm:text-sm uppercase font-bold tracking-[0.3em] text-slate-500 mr-3">
                Focus:
              </span>
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="text-base sm:text-2xl font-bold uppercase tracking-wider text-cyan-400 dark:text-cyan-400 light:text-emerald-700"
              >
                {personal.subRoles[roleIndex]}
              </motion.span>
            </div>
          </motion.div>

          {/* Pitch */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-xl text-slate-300 dark:text-slate-300 light:text-slate-700 font-light max-w-xl leading-relaxed"
          >
            I build <span className="text-white dark:text-white light:text-slate-900 font-medium">high-performance web & mobile applications</span> with clean architecture, modern responsive design, and intuitive user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2"
          >
            <MagneticButton
              href="#projects"
              className="px-8 py-4 bg-white text-black font-black text-xs uppercase tracking-[0.25em] rounded-full hover:bg-emerald-400 transition-colors shadow-lg shadow-white/10 flex items-center gap-2.5"
            >
              View Projects <Zap size={15} fill="currentColor" />
            </MagneticButton>

            <MagneticButton
              href={personal.resumeUrl}
              download="Dineth_Sanjula_CV.pdf"
              className="px-7 py-4 bg-emerald-600/90 text-white font-black text-xs uppercase tracking-[0.25em] rounded-full hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-900/30 flex items-center gap-2"
            >
              Download CV <Download size={14} />
            </MagneticButton>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-emerald-400 transition-colors group px-2 py-3"
            >
              Contact Me <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform text-emerald-400" />
            </a>
          </motion.div>

          {/* Social Icons & Quick Info */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="pt-4 flex items-center gap-4"
          >
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
              Connect:
            </span>
            <div className="flex gap-2.5">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-200 border border-white/10 dark:border-white/10 light:border-slate-300 flex items-center justify-center text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-emerald-400 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-200 border border-white/10 dark:border-white/10 light:border-slate-300 flex items-center justify-center text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-emerald-400 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-200 border border-white/10 dark:border-white/10 light:border-slate-300 flex items-center justify-center text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-emerald-400 transition-colors"
                aria-label="WhatsApp Contact"
              >
                <MessageSquare size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="w-10 h-10 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-200 border border-white/10 dark:border-white/10 light:border-slate-300 flex items-center justify-center text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-emerald-400 transition-colors"
                aria-label="Send Direct Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Hero Profile Image & Floating Cards */}
        <div className="lg:col-span-5 relative flex justify-center mt-6 lg:mt-0">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-[340px] sm:max-w-[420px]"
          >
            {/* Glowing background ring */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 via-cyan-500/10 to-transparent rounded-[50px] sm:rounded-[80px] blur-2xl pointer-events-none" />

            {/* Profile Picture Card */}
            <div className="relative glass-card p-3 sm:p-4 rounded-[40px] sm:rounded-[60px] border border-white/15 overflow-hidden group shadow-2xl">
              <div className="relative aspect-square w-full rounded-[32px] sm:rounded-[50px] overflow-hidden bg-slate-900">
                <Image
                  src={personal.profilePhoto}
                  alt={personal.fullName}
                  fill
                  priority
                  className="object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  sizes="(max-width: 640px) 320px, 420px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />
              </div>
            </div>

            {/* Floating Metric 1: Projects Completed */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-8 glass-card bg-[#020617]/90 dark:bg-[#020617]/90 light:bg-white/95 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-emerald-500/30 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                  <Code2 className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black italic text-white dark:text-white light:text-slate-900">
                    {personal.stats.projectsCompleted}
                  </h3>
                  <p className="text-[8px] sm:text-[9px] uppercase font-bold tracking-widest text-slate-400">
                    Projects Delivered
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating Metric 2: University / Education */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-6 glass-card bg-[#020617]/90 dark:bg-[#020617]/90 light:bg-white/95 px-4 py-3 rounded-2xl border border-cyan-500/30 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-cyan-400" />
                <span className="text-[10px] sm:text-xs font-black tracking-wider text-cyan-400 dark:text-cyan-400 light:text-cyan-700 uppercase">
                  {personal.educationInstitution}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
