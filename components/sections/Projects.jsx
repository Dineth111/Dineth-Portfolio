'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { ProjectPreview } from '@/components/ProjectPreview';
import { ProjectModal } from '@/components/ProjectModal';

export function Projects() {
  const { projects } = portfolioData;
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
              01 / Selected Work
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-tight text-ink leading-tight">
              Recent projects &amp; <span className="italic text-terracotta">systems</span>.
            </h2>
          </div>
          <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
            A selection of mobile apps, full-stack platforms, and developer tools built across personal and academic work.
          </p>
        </div>

        {/* Part A: Featured Editorial Rows */}
        <div className="divide-y divide-line border-y border-line">
          {featuredProjects.map((project, idx) => (
            <article
              key={project.slug}
              className="py-10 sm:py-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Bespoke Minimal UI Preview */}
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="block group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-lg"
                >
                  <div className="transition-transform duration-200 group-hover:-translate-y-0.5">
                    <ProjectPreview project={project} />
                  </div>
                </Link>
              </div>

              {/* Project Narrative */}
              <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-3 text-xs font-mono text-ink-muted">
                  <span className="text-terracotta">{String(idx + 1).padStart(2, '0')}</span>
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

                {/* Stack List */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded text-[11px] font-mono text-ink-secondary bg-surface border border-line"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="pt-3 flex flex-wrap items-center gap-5 text-sm font-medium">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-ink hover:text-terracotta transition-colors group"
                  >
                    Read case study
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 text-terracotta"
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
                    className="text-ink-muted hover:text-ink transition-colors text-xs font-mono"
                  >
                    Quick overview
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Part B: Complete Archive Table */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
                Archive ({projects.length} builds)
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-ink">
                All projects
              </h3>
            </div>

            {/* Category Filters */}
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
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors border ${
                      active
                        ? 'bg-ink text-paper border-ink'
                        : 'bg-transparent text-ink-secondary border-line hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    {cat}{' '}
                    <span className={`font-mono text-[11px] ${active ? 'opacity-75' : 'text-ink-muted'}`}>
                      {categoryCounts[cat] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Archive Index Rows */}
          <div className="border-t border-line divide-y divide-line">
            {filteredProjects.map((project) => (
              <div
                key={project.slug}
                className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline group"
              >
                <div className="md:col-span-2 flex items-center gap-2 text-xs font-mono text-ink-muted">
                  <span>{project.year}</span>
                  <span className="md:hidden">·</span>
                  <span className="md:hidden text-ink-secondary">{project.category}</span>
                </div>

                <div className="md:col-span-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-[15px] font-semibold text-ink group-hover:text-terracotta transition-colors inline-flex items-center gap-1.5"
                  >
                    {project.title}
                  </Link>
                  <p className="text-xs text-ink-secondary mt-1 line-clamp-1">
                    {project.description}
                  </p>
                </div>

                <div className="md:col-span-4 flex flex-wrap gap-1.5 pt-1 md:pt-0">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-ink-muted bg-surface px-2 py-0.5 rounded border border-line"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="md:col-span-2 flex items-center md:justify-end gap-4 pt-1 md:pt-0 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setModalProject(project)}
                    className="text-ink-secondary hover:text-ink transition-colors"
                  >
                    Overview
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-ink hover:text-terracotta transition-colors"
                  >
                    Code <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
}
