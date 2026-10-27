'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Cpu, Zap, Code2, Download, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { MagneticButton } from '@/components/MagneticButton';

function getExperienceIcon(iconType) {
  switch (iconType) {
    case 'briefcase':
      return <Briefcase className="w-5 h-5 text-emerald-400" />;
    case 'cpu':
      return <Cpu className="w-5 h-5 text-cyan-400" />;
    case 'zap':
      return <Zap className="w-5 h-5 text-emerald-400" />;
    case 'code':
    default:
      return <Code2 className="w-5 h-5 text-cyan-400" />;
  }
}

export function Experience() {
  const { experiences, personal } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="py-24 sm:py-36 px-4 sm:px-8 relative bg-[#020617] dark:bg-[#020617] light:bg-slate-50 transition-colors"
      aria-label="Experience and Education Timeline"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Resume Download CTA */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-emerald-500 text-xs font-black uppercase tracking-[0.4em] block mb-3"
            >
              Milestones
            </motion.span>
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase text-white dark:text-white light:text-slate-900 mb-6"
            >
              Career & <br />
              <span className="text-emerald-400 italic">Education</span>
              <span className="text-emerald-500">.</span>
            </motion.h2>

            <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 font-light leading-relaxed mb-8">
              Documented track record from university studies at SLIIT to managing IT initiatives at AASL IT Division and engineering real-world applications.
            </p>

            <MagneticButton
              href={personal.resumeUrl}
              download="Dineth_Sanjula_CV.pdf"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-[0.2em] rounded-full shadow-lg shadow-emerald-900/40 flex items-center gap-3 transition-all"
            >
              Download Résumé <Download size={15} />
            </MagneticButton>
          </div>

          {/* Right Column: Timeline Cards */}
          <div className="lg:col-span-8 relative space-y-6 sm:space-y-8">
            {/* Timeline Vertical Guide Line on desktop */}
            <div className="hidden sm:block absolute left-8 top-6 bottom-6 w-px bg-gradient-to-b from-emerald-500/50 via-cyan-500/30 to-transparent pointer-events-none" />

            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative glass-card p-6 sm:p-8 rounded-3xl border border-white/10 dark:border-white/10 light:border-slate-200 bg-white/[0.02] dark:bg-white/[0.02] light:bg-white/90 shadow-xl hover:border-emerald-500/30 transition-all sm:ml-6 group"
              >
                {/* Timeline node marker */}
                <div className="hidden sm:flex absolute -left-10 top-8 w-8 h-8 rounded-full bg-[#020617] dark:bg-[#020617] light:bg-white border-2 border-emerald-500 items-center justify-center shadow-[0_0_12px_rgba(16,185,129,0.5)]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 flex items-center justify-center border border-white/10 dark:border-white/10 light:border-slate-200 shrink-0">
                      {getExperienceIcon(exp.iconType)}
                    </div>
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-tight text-white dark:text-white light:text-slate-900 group-hover:text-emerald-400 transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-xs uppercase font-bold text-slate-400 dark:text-slate-400 light:text-slate-600 tracking-wider">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start">
                    <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {exp.period}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 hidden sm:inline-block">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Details summary */}
                <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 font-light leading-relaxed mb-4">
                  {exp.details}
                </p>

                {/* Achievements List */}
                <ul className="space-y-2 mb-6">
                  {exp.achievements.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs text-slate-400 dark:text-slate-400 light:text-slate-600"
                    >
                      <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 dark:border-white/5 light:border-slate-100">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-white/5 dark:border-white/5 light:border-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
