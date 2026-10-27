'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Briefcase,
  Terminal,
  Smartphone,
  Code2,
  Globe,
  GraduationCap,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export function About() {
  const { personal } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="py-24 sm:py-36 px-4 sm:px-8 relative overflow-hidden bg-[#020617] dark:bg-[#020617] light:bg-white transition-colors"
      aria-label="About Dineth Sanjula"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 sm:mb-24">
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-emerald-500 text-xs font-black uppercase tracking-[0.4em] block mb-3"
          >
            About Me
          </motion.span>
          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase text-white dark:text-white light:text-slate-900"
          >
            Engineering <span className="text-emerald-400 italic">Scalable Systems</span> & Modern Interfaces<span className="text-emerald-500">.</span>
          </motion.h2>
        </div>

        {/* Bento Grid */}
        <div className="grid lg:grid-cols-3 gap-6 auto-rows-auto">
          {/* Main Story Bento Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass-card p-8 sm:p-12 rounded-3xl flex flex-col justify-between border border-white/10 dark:border-white/10 light:border-slate-200 bg-white/[0.03] dark:bg-white/[0.03] light:bg-slate-50/80 shadow-xl"
          >
            <div>
              <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 mb-8">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white dark:text-white light:text-slate-900 mb-4 italic">
                The Journey & Leadership
              </h3>
              <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-700 font-light leading-relaxed mb-6">
                <span className="text-white dark:text-white light:text-slate-900 font-semibold">{personal.name}</span> — {personal.bio}
              </p>
            </div>

            {/* Quick Facts Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 dark:border-white/10 light:border-slate-200">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-emerald-400 shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Location</span>
                  <span className="text-xs font-semibold text-white dark:text-white light:text-slate-800">{personal.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <GraduationCap size={18} className="text-emerald-400 shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Education</span>
                  <span className="text-xs font-semibold text-white dark:text-white light:text-slate-800">{personal.educationInstitution}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Current Focus</span>
                  <span className="text-xs font-semibold text-white dark:text-white light:text-slate-800">{personal.currentRole}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* MERN Stack Highlight Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-emerald-600 dark:bg-emerald-600 light:bg-emerald-600 p-8 sm:p-12 rounded-3xl flex flex-col justify-between text-white relative overflow-hidden shadow-2xl shadow-emerald-900/30"
          >
            <Terminal className="w-24 h-24 absolute -top-4 -right-4 opacity-15 pointer-events-none" />
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80 block mb-2">
                Specialized Stack
              </span>
              <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight italic mb-4 leading-none">
                Full-Stack <br />MERN & Next.js
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100 font-light leading-relaxed">
                Architecting complete web ecosystems from high-efficiency MongoDB schemas to ultra-responsive React and Next.js interfaces.
              </p>
            </div>
            <div className="pt-8">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                Production Tested
              </span>
            </div>
          </motion.div>

          {/* Mobile Apps Bento Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="glass-card p-8 rounded-3xl flex flex-col justify-center border border-white/10 dark:border-white/10 light:border-slate-200 bg-white/[0.02] dark:bg-white/[0.02] light:bg-slate-50/80 shadow-lg"
          >
            <Smartphone className="w-10 h-10 text-emerald-400 mb-4" />
            <h4 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white dark:text-white light:text-slate-900 mb-2">
              Cross-Platform Mobile
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed font-light">
              Crafting native Android experiences in Kotlin and cross-platform apps using React Native (Expo) and Dart/Flutter.
            </p>
          </motion.div>

          {/* Stats Commitment Bento Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 glass-card p-8 sm:p-10 rounded-3xl border border-white/10 dark:border-white/10 light:border-slate-200 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 flex flex-col justify-center gap-6 shadow-lg"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
              <div>
                <h4 className="text-emerald-400 text-4xl sm:text-5xl font-black italic mb-1">
                  {personal.stats.projectsCompleted}
                </h4>
                <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                  Projects Completed
                </p>
              </div>

              <div>
                <h4 className="text-cyan-400 text-4xl sm:text-5xl font-black italic mb-1">
                  {personal.stats.commitment}
                </h4>
                <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                  Project Commitment
                </p>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h4 className="text-white dark:text-white light:text-slate-900 text-4xl sm:text-5xl font-black italic mb-1">
                  24/7
                </h4>
                <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                  Service Availability
                </p>
              </div>
            </div>

            <blockquote className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 font-light italic border-l-2 border-emerald-500 pl-4 py-1">
              &quot;Code is the tool I use to solve real-world problems, but thoughtful design is the language I use to communicate solutions.&quot;
            </blockquote>
          </motion.div>

          {/* Core Values Bento Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="glass-card p-8 rounded-3xl flex flex-col justify-center border border-white/10 dark:border-white/10 light:border-slate-200 bg-white/[0.02] dark:bg-white/[0.02] light:bg-slate-50/80 shadow-lg"
          >
            <Code2 className="w-10 h-10 text-emerald-400 mb-4" />
            <h4 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white dark:text-white light:text-slate-900 mb-2">
              Clean Architecture
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed font-light">
              Scalability-first mindset, modular organization, and strict code review standards across every layer.
            </p>
          </motion.div>

          {/* Global Collaboration Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 glass-card p-8 rounded-3xl flex flex-col justify-center border border-white/10 dark:border-white/10 light:border-slate-200 bg-white/[0.02] dark:bg-white/[0.02] light:bg-slate-50/80 shadow-lg"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
                <Globe size={20} />
              </div>
              <h4 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white dark:text-white light:text-slate-900">
                Global Standards & Remote Delivery
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed font-light">
              Collaborating across time zones and client requirements to deliver digital solutions that meet international web performance, WCAG accessibility, and SEO metrics.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
