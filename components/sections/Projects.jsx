'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Eye } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { ProjectPreview } from '@/components/ProjectPreview';
import { ProjectModal } from '@/components/ProjectModal';
import { Reveal, EDITORIAL_EASE } from '@/components/MotionPrimitives';

export function Projects() {
  const { projects } = portfolioData;
  const reduce = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalProject, setModalProject] = useState(null);

  const featuredProjects = useMemo(() => projects.filter((p) => p.featured), [projects]);

  const categories = ['All', 'Mobile', 'Full-Stack', 'AI & Voice', 'Enterprise'];

  const categoryCounts = useMemo(() => {
    const map = { All: projects.length };
    for (const p of projects) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t border-line"
      aria-label="Selected Projects and Archive"
    >
      <div className="max-w-5xl mx-auto space-y-20 sm:space-y-24">
        {/* Section Heading */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
              01 / Selected Work
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-tight text-ink leading-tight">
              Recent projects &amp; <span className="italic text-terracotta">systems</span>.
            </h2>
          </div>
          <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
            Production-focused web platforms, cross-platform mobile apps, and AI developer tools.
          </p>
        </Reveal>

        {/* Part A: Featured Visual Editorial Showcases (5 projects with custom imagery) */}
        <div className="space-y-16 sm:space-y-20">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={0.05} y={26}>
              <article className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Editorial Product Photograph */}
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-xl"
                  >
                    <ProjectPreview project={project} parallax />
                  </Link>
                </div>

                {/* Narrative */}
                <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-2.5 text-xs font-mono text-ink-muted">
                    <span className="text-terracotta font-medium">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>/</span>
                    <span>{project.category}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-[34px] leading-tight text-ink">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-terracotta transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-[15px] text-ink-secondary leading-[1.7]">
                    {project.description}
                  </p>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono text-ink-secondary bg-surface border border-line"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-3 flex flex-wrap items-center gap-4 text-sm font-medium">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-ink hover:text-terracotta transition-colors group"
                    >
                      Case study
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1 text-terracotta"
                      />
                    </Link>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink transition-colors"
                    >
                      GitHub <ArrowUpRight size={14} />
                    </a>

                    <button
                      type="button"
                      onClick={() => setModalProject(project)}
                      className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors text-xs font-mono"
                    >
                      <Eye size={13} /> Quick view
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Part B: Interactive Animated Project Directory (All 15 Projects) */}
        <div className="space-y-8 pt-12 border-t border-line">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
                Complete Index ({projects.length} builds)
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl text-ink">
                All projects
              </h3>
            </div>

            {/* Sliding Animated Filter Tabs */}
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors border ${
                      active
                        ? 'text-paper border-ink'
                        : 'text-ink-secondary border-line hover:border-line-strong hover:text-ink bg-paper'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-[5px] bg-ink -z-0"
                      />
                    )}
                    <span className="relative z-10">
                      {cat}{' '}
                      <span className={`font-mono text-[11px] ${active ? 'opacity-75' : 'text-ink-muted'}`}>
                        {categoryCounts[cat] || 0}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Animated Card Grid for All Projects */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.article
                  key={project.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.2), ease: EDITORIAL_EASE }}
                  whileHover={reduce ? undefined : { y: -4 }}
                  className="group rounded-xl border border-line hover:border-line-strong bg-elevated/70 hover:bg-elevated p-5 flex flex-col justify-between gap-4 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted">
                      <span className="text-terracotta">{project.category}</span>
                      <span>{project.year}</span>
                    </div>

                    <h4 className="font-serif text-xl sm:text-2xl text-ink group-hover:text-terracotta transition-colors leading-snug">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h4>

                    <p className="text-xs text-ink-secondary leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono text-ink-muted bg-surface px-2 py-0.5 rounded border border-line"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-line flex items-center justify-between text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => setModalProject(project)}
                        className="text-ink-secondary hover:text-terracotta transition-colors inline-flex items-center gap-1"
                      >
                        <Eye size={12} /> Overview
                      </button>

                      <div className="flex items-center gap-3">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-ink hover:text-terracotta transition-colors"
                        >
                          Details
                        </Link>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-ink hover:text-terracotta transition-colors"
                        >
                          Code <ArrowUpRight size={12} />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
}
