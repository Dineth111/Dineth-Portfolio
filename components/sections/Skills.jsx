'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Smartphone,
  Layout,
  Terminal,
  Database,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Briefcase,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

function getSkillIcon(iconName) {
  switch (iconName) {
    case 'smartphone':
      return <Smartphone className="w-5 h-5 text-emerald-400" />;
    case 'layout':
      return <Layout className="w-5 h-5 text-cyan-400" />;
    case 'terminal':
      return <Terminal className="w-5 h-5 text-emerald-400" />;
    case 'database':
      return <Database className="w-5 h-5 text-emerald-400" />;
    case 'cloud':
      return <Cloud className="w-5 h-5 text-cyan-400" />;
    case 'cpu':
      return <Cpu className="w-5 h-5 text-cyan-400" />;
    case 'globe':
      return <Globe className="w-5 h-5 text-emerald-400" />;
    case 'briefcase':
      return <Briefcase className="w-5 h-5 text-emerald-400" />;
    case 'code':
    default:
      return <Code2 className="w-5 h-5 text-cyan-400" />;
  }
}

export function Skills() {
  const { skills } = portfolioData;
  const categories = ['All', 'Frontend', 'Mobile', 'Backend', 'Database & Cloud', 'Tools & Methods'];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="skills"
      className="py-24 sm:py-36 px-4 sm:px-8 relative overflow-hidden bg-[#020617] dark:bg-[#020617] light:bg-slate-50 transition-colors"
      aria-label="Technical Skills"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-emerald-500 text-xs font-black uppercase tracking-[0.4em] block mb-3"
            >
              Expertise & Tools
            </motion.span>
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase text-white dark:text-white light:text-slate-900"
            >
              Technical <span className="text-emerald-400 italic">Capabilities</span>
              <span className="text-emerald-500">.</span>
            </motion.h2>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-md font-light leading-relaxed">
            Grouped across modern mobile, frontend, backend microservices, and persistent cloud databases.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-12" role="tablist">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isSelected
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/30'
                    : 'bg-white/5 dark:bg-white/5 light:bg-white border border-white/10 dark:border-white/10 light:border-slate-300 text-slate-400 dark:text-slate-400 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-black hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="group glass-card p-6 rounded-2xl border border-white/10 dark:border-white/10 light:border-slate-200 bg-white/[0.02] dark:bg-white/[0.02] light:bg-white/90 hover:border-emerald-500/40 hover:bg-white/[0.05] transition-all flex flex-col justify-between shadow-lg"
              >
                <div>
                  {/* Top Bar with Icon and Level */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 flex items-center justify-center border border-white/10 dark:border-white/10 light:border-slate-200 group-hover:scale-110 transition-transform">
                      {getSkillIcon(skill.iconName)}
                    </div>
                    <span
                      className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                        skill.level === 'Expert'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : skill.level === 'Advanced'
                          ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                          : 'bg-slate-500/10 text-slate-400 border-slate-500/30'
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  {/* Skill Name */}
                  <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-white dark:text-white light:text-slate-900 mb-1 group-hover:text-emerald-400 transition-colors">
                    {skill.name}
                  </h3>

                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-3">
                    {skill.category}
                  </span>

                  {/* Details description */}
                  <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 font-light leading-relaxed">
                    {skill.details}
                  </p>
                </div>

                {/* Micro Progress Bar representing proficiency */}
                <div className="pt-4 mt-4 border-t border-white/5 dark:border-white/5 light:border-slate-100">
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        skill.level === 'Expert'
                          ? 'w-[95%] bg-gradient-to-r from-emerald-500 to-emerald-400'
                          : skill.level === 'Advanced'
                          ? 'w-[80%] bg-gradient-to-r from-cyan-500 to-emerald-400'
                          : 'w-[65%] bg-gradient-to-r from-slate-400 to-cyan-400'
                      }`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
