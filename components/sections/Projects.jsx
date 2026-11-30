'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Github,
  ArrowUpRight,
  Eye,
  Layers,
  Sparkles,
  Zap,
  CheckCircle2,
  ExternalLink,
  Cpu,
  Smartphone,
  ChevronRight,
  Terminal,
  Compass,
  Database
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { ProjectModal } from '@/components/ProjectModal';

// Flagship projects for top cinematic stage
const FLAGSHIP_SLUGS = [
  'govigana-mobileapp',
  'ai-fashion-ecommerce-app',
  'mern-campus-hub',
  'customer-care-management-system',
];

// Architecture blueprint diagrams for the top flagships
const FLAGSHIP_BLUEPRINTS = {
  'govigana-mobileapp': {
    client: 'React Native + Expo (Mobile Client with Offline SQLite Cache)',
    api: 'Supabase BaaS + Realtime Subscription API',
    data: 'PostgreSQL Relational Storage + Cloud Image Buckets',
    keyMetric: 'Sub-second offline retrieval for rural Sri Lankan farmers',
  },
  'ai-fashion-ecommerce-app': {
    client: 'React Native + Expo (Gesture Navigation & Custom Canvas)',
    api: 'Anthropic Claude API + Node.js Context Orchestrator',
    data: 'Vector Styling Database + Local Async Storage Cart',
    keyMetric: 'Conversational styling recommendations & smart size advisor',
  },
  'mern-campus-hub': {
    client: 'React 18 SPA + Tailwind CSS + Framer Motion',
    api: 'Node.js + Express REST API (Role-Based JWT Authorization)',
    data: 'MongoDB Atlas Distributed Database + Aggregation Pipelines',
    keyMetric: 'Unified 4 campus services (Library, Hostel, Clubs, Resources)',
  },
  'customer-care-management-system': {
    client: 'Java Server Pages (JSP) + Dynamic Responsive CSS',
    api: 'Java Servlets + Business Logic Routing Engine',
    data: 'MySQL Relational Database with Transactional Rollbacks',
    keyMetric: 'Full CRUD audit logging with multi-tier role escalation',
  },
};

export function Projects() {
  const { projects } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  // Flagships for cinematic spotlight stage
  const flagshipProjects = useMemo(() => {
    return FLAGSHIP_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);
  }, [projects]);

  const [activeFlagshipIndex, setActiveFlagshipIndex] = useState(0);
  const [activeLens, setActiveLens] = useState('preview'); // 'preview', 'blueprint', 'highlights'
  const [modalProject, setModalProject] = useState(null);

  // Category filter for the full catalog below
  const categories = ['All Projects', 'Mobile App', 'MERN Stack', 'Enterprise Web', 'AI & Logic'];
  const [selectedCategory, setSelectedCategory] = useState('All Projects');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') return projects;
    if (selectedCategory === 'AI & Logic') {
      return projects.filter(
        (p) =>
          p.category.includes('AI') ||
          p.category.includes('Logic') ||
          p.category.includes('NLP')
      );
    }
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const currentFlagship = flagshipProjects[activeFlagshipIndex] || flagshipProjects[0];
  const currentBlueprint = FLAGSHIP_BLUEPRINTS[currentFlagship?.slug] || {
    client: 'Modern Client Layer',
    api: 'Robust API Routing Engine',
    data: 'Persistent Database Storage',
    keyMetric: 'Production-ready architecture',
  };

  return (
    <section
      id="projects"
      className="py-24 sm:py-36 px-4 sm:px-8 relative bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors"
      aria-label="Selected Projects and Architecture Blueprint"
    >
      <div className="max-w-7xl mx-auto space-y-24 sm:space-y-32">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-[0.3em] mb-3"
            >
              <Compass size={14} className="text-emerald-500" />
              <span>Production Systems & Works</span>
            </motion.div>

            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase text-slate-950 dark:text-white"
            >
              Featured <span className="text-emerald-500 italic">Spotlight</span> & Blueprints<span className="text-emerald-500">.</span>
            </motion.h2>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md font-light leading-relaxed">
            Real systems engineered with rigorous architecture, production-ready codebases, and intuitive digital interfaces.
          </p>
        </div>

        {/* ======================================================== */}
        {/* TIER 1: CINEMATIC SPOTLIGHT THEATER                      */}
        {/* ======================================================== */}
        <div className="space-y-8">
          {/* Spotlight Header Rail (Numbered flagship selector) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {flagshipProjects.map((flagship, idx) => {
              const isSelected = idx === activeFlagshipIndex;
              return (
                <button
                  key={flagship.slug}
                  type="button"
                  onClick={() => setActiveFlagshipIndex(idx)}
                  className={`p-4 sm:p-5 rounded-2xl sm:rounded-3xl border text-left transition-all relative overflow-hidden group ${
                    isSelected
                      ? 'glass-card bg-emerald-500/10 dark:bg-emerald-500/15 border-emerald-500 shadow-xl ring-1 ring-emerald-500'
                      : 'glass-card bg-white/90 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 hover:border-emerald-500/40 hover:bg-slate-100 dark:hover:bg-white/[0.06] shadow-sm'
                  }`}
                >
                  {/* Top indicator bar */}
                  {isSelected && (
                    <motion.div
                      layoutId="spotlight-active-indicator"
                      className="absolute top-0 left-0 right-0 h-1 bg-emerald-500"
                    />
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs sm:text-sm font-mono font-black text-emerald-600 dark:text-emerald-400">
                      0{idx + 1} {'//'}
                    </span>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400">
                      FLAGSHIP
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-slate-900 dark:text-white truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {flagship.title}
                  </h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                    {flagship.category}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Flagship Spotlight Stage */}
          <AnimatePresence mode="wait">
            {currentFlagship && (
              <motion.div
                key={currentFlagship.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
                className="glass-card rounded-[32px] sm:rounded-[40px] border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#030617]/90 shadow-2xl overflow-hidden"
              >
                {/* Stage Header Lens Controller */}
                <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 block">
                        FLAGSHIP SYSTEM SHOWCASE
                      </span>
                      <h3 className="text-xl sm:text-3xl font-black uppercase tracking-tight text-slate-950 dark:text-white">
                        {currentFlagship.title}
                      </h3>
                    </div>
                  </div>

                  {/* Lens Tabs: [Visual Preview] [Architecture Blueprint] [Highlights] */}
                  <div className="flex items-center bg-slate-100 dark:bg-white/5 p-1 rounded-2xl border border-slate-200 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveLens('preview')}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                        activeLens === 'preview'
                          ? 'bg-slate-950 text-white dark:bg-emerald-600 dark:text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      <Eye size={13} /> Visual Lens
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveLens('blueprint')}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                        activeLens === 'blueprint'
                          ? 'bg-slate-950 text-white dark:bg-emerald-600 dark:text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      <Cpu size={13} /> Architecture
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveLens('highlights')}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                        activeLens === 'highlights'
                          ? 'bg-slate-950 text-white dark:bg-emerald-600 dark:text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      <Sparkles size={13} /> Highlights
                    </button>
                  </div>
                </div>

                {/* Stage Main Body: Changes based on activeLens */}
                <div className="grid lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
                  {/* Left Column: Visual Screen or Architecture Node Map */}
                  <div className="lg:col-span-7">
                    {activeLens === 'preview' && (
                      <div className="relative aspect-[16/10] w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl bg-slate-900 group">
                        <Image
                          src={currentFlagship.image}
                          alt={currentFlagship.title}
                          fill
                          priority
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 1024px) 100vw, 700px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-70" />

                        {/* Floating Status Tag on Image */}
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-black/70 backdrop-blur-md text-emerald-400 border border-white/10">
                            {currentFlagship.category}
                          </span>
                          <button
                            type="button"
                            onClick={() => setModalProject(currentFlagship)}
                            className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-white text-black hover:bg-emerald-400 transition-colors shadow-lg flex items-center gap-1.5"
                          >
                            <Eye size={12} /> Inspect Details
                          </button>
                        </div>
                      </div>
                    )}

                    {activeLens === 'blueprint' && (
                      <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-100/90 dark:bg-black/40 space-y-5">
                        <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                            SYSTEM TOPOLOGY BLUEPRINT
                          </span>
                          <span className="text-[9px] font-mono text-slate-500">
                            3-TIER ARCHITECTURE
                          </span>
                        </div>

                        {/* Node 1: Client Frontline */}
                        <div className="p-4 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400 font-bold">
                              [TIER 1] CLIENT EXPERIENCE LAYER
                            </span>
                            <Smartphone size={14} className="text-emerald-500" />
                          </div>
                          <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                            {currentBlueprint.client}
                          </p>
                        </div>

                        {/* Connection arrow */}
                        <div className="flex justify-center -my-2">
                          <span className="text-emerald-500 text-xs font-mono">↓ REST / GRAPHQL TELEMETRY ↓</span>
                        </div>

                        {/* Node 2: Logic & API Gateway */}
                        <div className="p-4 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase text-cyan-600 dark:text-cyan-400 font-bold">
                              [TIER 2] API & BUSINESS LOGIC GATEWAY
                            </span>
                            <Terminal size={14} className="text-cyan-500" />
                          </div>
                          <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                            {currentBlueprint.api}
                          </p>
                        </div>

                        {/* Connection arrow */}
                        <div className="flex justify-center -my-2">
                          <span className="text-cyan-500 text-xs font-mono">↓ PERSISTENCE & DATA PIPELINES ↓</span>
                        </div>

                        {/* Node 3: Database & Cloud */}
                        <div className="p-4 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase text-indigo-600 dark:text-indigo-400 font-bold">
                              [TIER 3] DATA STORE & EXTERNAL SERVICES
                            </span>
                            <Database size={14} className="text-indigo-500" />
                          </div>
                          <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                            {currentBlueprint.data}
                          </p>
                        </div>

                        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
                          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                            ★ KEY ARCHITECTURAL IMPACT: {currentBlueprint.keyMetric}
                          </p>
                        </div>
                      </div>
                    )}

                    {activeLens === 'highlights' && (
                      <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-100/90 dark:bg-black/40 space-y-4">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block mb-2">
                          VERIFIED TECHNICAL DELIVERABLES
                        </span>

                        <div className="grid gap-3">
                          {currentFlagship.highlights?.map((highlight, idx) => (
                            <div
                              key={idx}
                              className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-start gap-3 shadow-sm"
                            >
                              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0 mt-0.5">
                                <CheckCircle2 size={16} />
                              </div>
                              <div>
                                <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                                  DELIVERABLE 0{idx + 1}
                                </span>
                                <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                                  {highlight}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Project Context, Tech Matrix & Direct Action Buttons */}
                  <div className="lg:col-span-5 space-y-6">
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block mb-2">
                        EXECUTIVE SUMMARY
                      </span>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                        {currentFlagship.longDescription || currentFlagship.description}
                      </p>
                    </div>

                    {/* Tech Pills */}
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-2.5">
                        ENGINEERING STACK
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {currentFlagship.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action CTAs */}
                    <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/projects/${currentFlagship.slug}`}
                        className="px-6 py-3.5 rounded-full bg-slate-950 text-white dark:bg-white dark:text-black hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-400 dark:hover:text-black font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
                      >
                        Explore Case Study <ArrowUpRight size={15} />
                      </Link>

                      <a
                        href={currentFlagship.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-3.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 font-black text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
                      >
                        <Github size={16} /> Source Code
                      </a>

                      <button
                        type="button"
                        onClick={() => setModalProject(currentFlagship)}
                        className="p-3.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                        title="Quick View Modal"
                        aria-label="Quick View Modal"
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ======================================================== */}
        {/* TIER 2: ARCHITECTURAL BLUEPRINT MATRIX (ALL 12 PROJECTS) */}
        {/* ======================================================== */}
        <div className="space-y-8 pt-12 border-t border-slate-200 dark:border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block mb-2">
                CATALOG ARCHIVE {'//'} {projects.length} SYSTEMS BUILT
              </span>
              <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-slate-950 dark:text-white">
                Comprehensive <span className="text-emerald-500 italic">Project Deck</span>
              </h3>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                      isActive
                        ? 'bg-emerald-600 text-white border-transparent shadow-md'
                        : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Blueprint Matrix Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const projectNumber = String(idx + 1).padStart(2, '0');

              return (
                <motion.div
                  key={project.slug}
                  layout
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="project-card group glass-card rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-white/[0.03] shadow-lg hover:border-emerald-500/40 transition-all flex flex-col justify-between overflow-hidden"
                >
                  {/* Top Image Banner */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-70" />

                    {/* Top Serial & Category Pill */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-lg text-[9px] font-mono font-black uppercase bg-black/70 backdrop-blur-md text-emerald-400 border border-white/10">
                        PRJ-{projectNumber}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg text-[9px] font-mono uppercase bg-black/70 backdrop-blur-md text-slate-300 border border-white/10">
                        {project.category}
                      </span>
                    </div>

                    {/* Hover Quick Inspect Trigger */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-xs">
                      <button
                        type="button"
                        onClick={() => setModalProject(project)}
                        className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase tracking-wider shadow-2xl flex items-center gap-1.5 transform scale-90 group-hover:scale-100 transition-transform"
                      >
                        <Eye size={14} /> Quick Inspect
                      </button>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                    <div>
                      <h4 className="text-lg font-black uppercase tracking-tight text-slate-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-2">
                        {project.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-light leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 text-[10px] font-semibold border border-slate-200 dark:border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-2 py-1 rounded-lg text-[10px] text-slate-400">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Bottom Actions Bar */}
                    <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                      >
                        Case Study <ArrowUpRight size={14} />
                      </Link>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 transition-all"
                        aria-label="View Source Code"
                      >
                        <Github size={16} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
}
