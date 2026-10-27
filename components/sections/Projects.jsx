'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Github, ArrowUpRight, Eye } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { ProjectModal } from '@/components/ProjectModal';

export function Projects() {
  const { projects } = portfolioData;
  const categories = [
    'All',
    'Mobile App',
    'MERN Stack',
    'Enterprise Web',
    'Logic Engine',
    'NLP/AI',
    'Gen AI',
  ];

  const [activeCategory, setActiveCategory] = useState('All');
  const [modalProject, setModalProject] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 sm:py-36 px-4 sm:px-8 relative bg-[#020617] dark:bg-[#020617] light:bg-white transition-colors"
      aria-label="Selected Projects"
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
              My Portfolio Works
            </motion.span>
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase text-white dark:text-white light:text-slate-900"
            >
              Selected <span className="text-emerald-400 italic">Projects</span>
              <span className="text-emerald-500">.</span>
            </motion.h2>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-md font-light leading-relaxed">
            Real-world applications spanning agricultural price tracking, mobile AI retail, university management, and algorithmic tournament engines.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-12">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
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

        {/* Projects Card Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="project-card group relative flex flex-col rounded-3xl overflow-hidden border border-white/10 dark:border-white/10 light:border-slate-200 bg-[#030617] dark:bg-[#030617] light:bg-white shadow-xl hover:border-emerald-500/40 transition-all"
                data-cursor="view"
              >
                {/* Project Image & Overlay */}
                <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 group-hover:blur-[2px] transition-all duration-700 opacity-90"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030617] dark:from-[#030617] light:from-white via-[#030617]/50 dark:via-[#030617]/50 light:via-white/30 to-transparent" />

                  {/* Top Category Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/60 dark:bg-black/60 light:bg-white/90 text-emerald-400 dark:text-emerald-400 light:text-emerald-700 border border-white/15 dark:border-white/15 light:border-slate-300 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Quick View Button on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <button
                      onClick={() => setModalProject(project)}
                      className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase tracking-wider shadow-2xl flex items-center gap-2 transform -translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                    >
                      <Eye size={14} /> Quick Preview
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight text-white dark:text-white light:text-slate-900 mb-2 group-hover:text-emerald-400 transition-colors">
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 font-light leading-relaxed mb-6 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-white/5 dark:bg-white/5 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 text-[10px] font-semibold border border-white/5 dark:border-white/5 light:border-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Action Links */}
                    <div className="pt-4 border-t border-white/10 dark:border-white/10 light:border-slate-200 flex items-center justify-between">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-emerald-400 transition-colors"
                      >
                        <Github size={15} /> Source Code
                      </a>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="w-9 h-9 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-all group-hover:rotate-45"
                        aria-label={`View full details for ${project.title}`}
                      >
                        <ArrowUpRight size={16} strokeWidth={2.5} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive In-Page Detail Modal */}
      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
}
