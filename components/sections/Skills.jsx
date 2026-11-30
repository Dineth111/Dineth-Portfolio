'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  Play,
  Pause,
  ArrowUpRight,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal, EDITORIAL_EASE } from '@/components/MotionPrimitives';

const SKILL_ITEMS = [
  {
    name: 'React',
    category: 'Frontend & Mobile',
    level: 'Expert',
    score: 95,
    iconName: 'layout',
    orbit: 'inner',
    details: 'Scalable ERP dashboards, component systems, custom hooks, and responsive interfaces.',
    architecture: 'Component-Driven UI Architecture & State Orchestration',
    competencies: [
      'Production MERN ERP frontends at Raxwo Pvt Ltd',
      'Reusable accessible component libraries & custom hooks',
      'Complex interactive transitions with Framer Motion',
      'State management with Redux Toolkit and Context',
    ],
  },
  {
    name: 'React Native',
    category: 'Frontend & Mobile',
    level: 'Advanced',
    score: 92,
    iconName: 'smartphone',
    orbit: 'inner',
    details: 'Cross-platform iOS & Android apps with Expo, TypeScript, offline caching, and AI chat.',
    architecture: 'Cross-Platform Mobile Architecture (Expo + TypeScript)',
    competencies: [
      'Offline-first local caching for low-connectivity regions (GoviGana)',
      'Cloud-synced personal finance & budgeting workflows (FinTrack)',
      'Claude API conversational stylist & visual search integration',
      'Smooth gesture navigation and responsive mobile UX',
    ],
  },
  {
    name: 'Node.js & Express',
    category: 'Backend & Databases',
    level: 'Advanced',
    score: 90,
    iconName: 'terminal',
    orbit: 'inner',
    details: 'Scalable REST APIs, ERP backend services, JWT role-based auth, and deployment.',
    architecture: 'Modular REST API & Role-Based Authorization Layer',
    competencies: [
      'MERN ERP module APIs, integrations, and hosting at Raxwo Pvt Ltd',
      'JWT authentication and multi-role access control (RBAC)',
      'Structured middleware pipelines, validation, and error handling',
      'Production environment configuration and deployment workflows',
    ],
  },
  {
    name: 'MongoDB',
    category: 'Backend & Databases',
    level: 'Expert',
    score: 93,
    iconName: 'database',
    orbit: 'inner',
    details: 'NoSQL schema modeling, aggregation pipelines, indexing, and MERN production databases.',
    architecture: 'Document Store Modeling & Aggregation Pipelines',
    competencies: [
      'Multi-module ERP data modeling and production hosting',
      'Aggregation pipelines for analytics and reporting dashboards',
      'Mongoose schemas, indexing, and validation hooks',
      'Cloud Atlas cluster management and backups',
    ],
  },
  {
    name: 'Next.js',
    category: 'Frontend & Mobile',
    level: 'Advanced',
    score: 88,
    iconName: 'globe',
    orbit: 'inner',
    details: 'App Router, Server Components, SSR/SSG, dynamic routes, and SEO optimization.',
    architecture: 'Hybrid Server/Static Rendering (Next.js App Router)',
    competencies: [
      'Static Site Generation (SSG) & dynamic case-study routing',
      'API route handlers with Zod validation and mail delivery',
      'Dynamic OpenGraph images, metadata, and structured JSON-LD',
      'Fast asset optimization and Vercel CI/CD deployment',
    ],
  },
  {
    name: 'Python',
    category: 'Languages',
    level: 'Advanced',
    score: 86,
    iconName: 'cpu',
    orbit: 'inner',
    details: 'Voice-first AI assistants (Google GenAI SDK), tool calling, Flask APIs, and NLP.',
    architecture: 'AI Tool-Calling Pipelines & Backend Automation',
    competencies: [
      'Voice-first local developer copilot with 17 tools (J.A.R.V.I.S. DEV)',
      'Multimodal Gemini & Claude API orchestration with fallbacks',
      'Neural voice synthesis (edge-tts) and SQLite persistence',
      'Flask microservices and NLTK phonetic parsing (Singlish Translator)',
    ],
  },
  {
    name: 'TypeScript',
    category: 'Languages',
    level: 'Advanced',
    score: 89,
    iconName: 'code',
    orbit: 'outer',
    details: 'Strict type safety across React, React Native, Expo, and API contracts.',
    architecture: 'End-to-End Type Contracts & Schema Safety',
    competencies: [
      'Strict interfaces and typed hooks across mobile & web apps',
      'Zod runtime schema validation paired with forms and APIs',
      'Safer refactoring across multi-module codebases',
      'Clean separation of domain models and UI props',
    ],
  },
  {
    name: 'Kotlin',
    category: 'Languages',
    level: 'Advanced',
    score: 86,
    iconName: 'smartphone',
    orbit: 'outer',
    details: 'Native Android apps with Jetpack Compose, XML, SQLite/Room, and MVVM architecture.',
    architecture: 'Native Android MVVM & Offline SQLite Architecture',
    competencies: [
      'Privacy-first offline expense tracking (FinanceApp)',
      'Firebase real-time menu & order sync (Food Ordering App)',
      'Material UI layouts and lifecycle-aware ViewModels',
      'Android Studio profiling and build tooling',
    ],
  },
  {
    name: 'Java & Spring Boot',
    category: 'Backend & Databases',
    level: 'Advanced',
    score: 85,
    iconName: 'cpu',
    orbit: 'outer',
    details: 'Object-oriented enterprise web systems, Spring Boot APIs, Servlets/JSP, and MySQL.',
    architecture: 'Layered Enterprise Backend & Relational Persistence',
    competencies: [
      'Spring Boot REST services and DTO layering',
      'Java Servlets, JSP, and MySQL ticket management systems',
      'Clean OOP patterns, SOLID principles, and transaction safety',
      'Bracket scheduling and ranking business logic',
    ],
  },
  {
    name: 'Supabase & Firebase',
    category: 'Backend & Databases',
    level: 'Advanced',
    score: 88,
    iconName: 'cloud',
    orbit: 'outer',
    details: 'Real-time cloud databases, authentication, storage buckets, and Row-Level Security.',
    architecture: 'Real-Time Serverless Backend-as-a-Service (BaaS)',
    competencies: [
      'Real-time cloud sync in FinTrack and GoviGana mobile apps',
      'PostgreSQL Row-Level Security (RLS) and auth flows',
      'Firestore live listeners and push-ready order tracking',
      'Rapid prototyping to production mobile delivery',
    ],
  },
  {
    name: 'MySQL & PHP',
    category: 'Backend & Databases',
    level: 'Advanced',
    score: 84,
    iconName: 'database',
    orbit: 'outer',
    details: 'Normalized relational database design, ER modeling, SQL tuning, and PHP backends.',
    architecture: 'ACID-Compliant Relational Schemas & ER Design',
    competencies: [
      'Entity Relationship (ER) database modeling at AASL IT Division',
      '3NF relational schema design with foreign key integrity',
      'Complex JOIN queries and reporting views',
      'PHP server-side web integrations',
    ],
  },
  {
    name: 'Flutter & Dart',
    category: 'Frontend & Mobile',
    level: 'Intermediate',
    score: 80,
    iconName: 'smartphone',
    orbit: 'outer',
    details: 'Cross-platform mobile interfaces with declarative widget trees and state management.',
    architecture: 'Declarative Cross-Platform Widget Architecture',
    competencies: [
      'Responsive multi-platform layouts in Dart & Flutter',
      'Reactive state management patterns (Provider / Riverpod)',
      'REST API integration and local persistence',
      'Custom animations and polished mobile transitions',
    ],
  },
  {
    name: 'AWS & Azure',
    category: 'Tools & Cloud',
    level: 'Intermediate',
    score: 82,
    iconName: 'cloud',
    orbit: 'outer',
    details: 'AWS Academy Cloud Foundations, EC2, VPCs, Azure VNets, Load Balancers, and Vercel.',
    architecture: 'Cloud Infrastructure, Networking & Production Hosting',
    competencies: [
      'AWS Academy Graduate — Cloud Foundations + 7 SimuLearn labs',
      'Microsoft Azure Virtual Networks, Load Balancers, and VM disks',
      'Production web & ERP deployment, hosting, and monitoring',
      'CI/CD automated builds via GitHub and Vercel',
    ],
  },
  {
    name: 'Project Delivery',
    category: 'Tools & Cloud',
    level: 'Advanced',
    score: 90,
    iconName: 'briefcase',
    orbit: 'outer',
    details: 'SRS/FRS documentation, requirement analysis, Git workflows, Figma, and QA coordination.',
    architecture: 'Structured Engineering Delivery & Documentation',
    competencies: [
      'Project Manager Internship at AASL IT Division (2025 – 2026)',
      'SRS, FRS, ER diagrams, and end-user system manuals',
      'Git & GitHub workflows, Figma UI handoffs, and UAT coordination',
      'Cross-functional alignment between devs, QA, and stakeholders',
    ],
  },
];

function getSkillIcon(iconName, isSelected = false) {
  const cls = isSelected
    ? 'w-4 h-4 sm:w-5 sm:h-5 text-white'
    : 'w-4 h-4 sm:w-5 sm:h-5 text-terracotta';

  switch (iconName) {
    case 'smartphone':
      return <Smartphone className={cls} />;
    case 'layout':
      return <Layout className={cls} />;
    case 'terminal':
      return <Terminal className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'cloud':
      return <Cloud className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'code':
    default:
      return <Code2 className={cls} />;
  }
}

export function Skills() {
  const { projects } = portfolioData;
  const [selectedSkillName, setSelectedSkillName] = useState('React');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isRotating, setIsRotating] = useState(true);
  const [isHoveringWheel, setIsHoveringWheel] = useState(false);

  const categories = ['All', 'Frontend & Mobile', 'Backend & Databases', 'Languages', 'Tools & Cloud'];

  const { innerOrbitSkills, outerOrbitSkills, activeList } = useMemo(() => {
    if (activeCategory === 'All') {
      return {
        innerOrbitSkills: SKILL_ITEMS.filter((s) => s.orbit === 'inner'),
        outerOrbitSkills: SKILL_ITEMS.filter((s) => s.orbit === 'outer'),
        activeList: SKILL_ITEMS,
      };
    }
    const filtered = SKILL_ITEMS.filter((s) => s.category === activeCategory);
    return {
      innerOrbitSkills: filtered,
      outerOrbitSkills: [],
      activeList: filtered,
    };
  }, [activeCategory]);

  const currentSkill = useMemo(() => {
    return (
      SKILL_ITEMS.find((s) => s.name === selectedSkillName) ||
      activeList[0] ||
      SKILL_ITEMS[0]
    );
  }, [selectedSkillName, activeList]);

  const relatedProjects = useMemo(() => {
    const tokens = currentSkill.name
      .toLowerCase()
      .split(/[&\s/]+/)
      .filter((t) => t.length > 2);

    return projects.filter((p) =>
      p.tags.some((tag) => {
        const tl = tag.toLowerCase();
        return tokens.some((tok) => tl.includes(tok) || tok.includes(tl));
      })
    );
  }, [projects, currentSkill]);

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (currentSkill.score / 100) * circumference;

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t border-line bg-surface/45 overflow-hidden"
      aria-label="Interactive Skills Orbit"
    >
      <div className="max-w-5xl mx-auto space-y-10 sm:space-y-12">
        {/* Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ink-muted uppercase tracking-wider">
              <Compass
                size={14}
                className="text-terracotta animate-spin"
                style={{ animationDuration: '12s' }}
              />
              <span>Core Skills &amp; Architecture</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-tight text-ink leading-tight">
              Interactive <span className="italic text-terracotta">skill orbit</span>.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsRotating(!isRotating)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-line hover:border-line-strong bg-paper text-xs font-mono text-ink-secondary hover:text-ink transition-colors self-start sm:self-auto"
          >
            {isRotating ? (
              <>
                <Pause size={13} className="text-terracotta" /> Pause orbit
              </>
            ) : (
              <>
                <Play size={13} className="text-terracotta" /> Resume orbit
              </>
            )}
          </button>
        </Reveal>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  if (cat !== 'All') {
                    const first = SKILL_ITEMS.find((s) => s.category === cat);
                    if (first) setSelectedSkillName(first.name);
                  }
                }}
                className={`relative px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors border ${
                  isActive
                    ? 'text-paper border-ink'
                    : 'bg-paper text-ink-secondary border-line hover:border-line-strong hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[5px] bg-ink -z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Interactive Orbit + Telemetry Readout */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* LEFT: Circular Orbital Wheel */}
          <div className="lg:col-span-7 flex justify-center items-center py-4">
            <div
              className="relative w-full max-w-[360px] sm:max-w-[490px] aspect-square flex items-center justify-center select-none"
              onMouseEnter={() => setIsHoveringWheel(true)}
              onMouseLeave={() => setIsHoveringWheel(false)}
            >
              {/* Concentric Orbit Rings */}
              <div className="absolute inset-0 rounded-full border border-line-strong/80 pointer-events-none" />
              <div className="absolute inset-[16%] rounded-full border border-dashed border-line-strong pointer-events-none" />
              <div className="absolute inset-[31%] rounded-full border border-line pointer-events-none" />

              {/* Crosshairs */}
              <div className="absolute left-0 right-0 top-1/2 h-px bg-line/70 pointer-events-none" />
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-line/70 pointer-events-none" />

              {/* Degree Markers */}
              <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] font-mono text-ink-muted">
                000°
              </span>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-ink-muted">
                090°
              </span>
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-mono text-ink-muted">
                180°
              </span>
              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-ink-muted">
                270°
              </span>

              {/* Warm Terracotta Radar Sweep */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[6%] rounded-full pointer-events-none opacity-45"
                style={{
                  background:
                    'conic-gradient(from 0deg at 50% 50%, rgba(194, 65, 12, 0.22) 0deg, rgba(194, 65, 12, 0.04) 65deg, transparent 95deg, transparent 360deg)',
                }}
              />

              {/* Revolving Orbit Container */}
              <motion.div
                animate={isRotating && !isHoveringWheel ? { rotate: 360 } : undefined}
                transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 w-full h-full will-change-transform"
              >
                {/* Outer Orbit Nodes (Radius 42%) */}
                {outerOrbitSkills.map((skill, idx) => {
                  const angle = (idx / outerOrbitSkills.length) * 2 * Math.PI - Math.PI / 2;
                  const x = 50 + 42 * Math.cos(angle);
                  const y = 50 + 42 * Math.sin(angle);
                  const isSelected = skill.name === currentSkill.name;

                  return (
                    <div
                      key={skill.name}
                      style={{
                        position: 'absolute',
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className="z-20"
                    >
                      <motion.div
                        animate={isRotating && !isHoveringWheel ? { rotate: -360 } : undefined}
                        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedSkillName(skill.name)}
                          className={`group relative p-2.5 sm:p-3 rounded-xl border transition-all flex items-center justify-center shadow-sm ${
                            isSelected
                              ? 'bg-terracotta text-white border-terracotta scale-110 shadow-md ring-2 ring-terracotta/30'
                              : 'bg-paper border-line-strong text-ink hover:border-terracotta hover:scale-105'
                          }`}
                          title={`${skill.name} (${skill.level})`}
                          aria-label={`Select ${skill.name}`}
                        >
                          {getSkillIcon(skill.iconName, isSelected)}
                          <span
                            className={`hidden sm:block absolute -bottom-5 whitespace-nowrap text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded transition-colors ${
                              isSelected
                                ? 'bg-terracotta text-white'
                                : 'bg-ink text-paper opacity-85 group-hover:opacity-100'
                            }`}
                          >
                            {skill.name}
                          </span>
                        </button>
                      </motion.div>
                    </div>
                  );
                })}

                {/* Inner Orbit Nodes (Radius 27%) */}
                {innerOrbitSkills.map((skill, idx) => {
                  const angle = (idx / innerOrbitSkills.length) * 2 * Math.PI - Math.PI / 4;
                  const x = 50 + 27 * Math.cos(angle);
                  const y = 50 + 27 * Math.sin(angle);
                  const isSelected = skill.name === currentSkill.name;

                  return (
                    <div
                      key={skill.name}
                      style={{
                        position: 'absolute',
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className="z-30"
                    >
                      <motion.div
                        animate={isRotating && !isHoveringWheel ? { rotate: -360 } : undefined}
                        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedSkillName(skill.name)}
                          className={`group relative p-2.5 sm:p-3 rounded-xl border transition-all flex items-center justify-center shadow-sm ${
                            isSelected
                              ? 'bg-terracotta text-white border-terracotta scale-110 shadow-md ring-2 ring-terracotta/30'
                              : 'bg-paper border-line-strong text-ink hover:border-terracotta hover:scale-105'
                          }`}
                          title={`${skill.name} (${skill.level})`}
                          aria-label={`Select ${skill.name}`}
                        >
                          {getSkillIcon(skill.iconName, isSelected)}
                          <span
                            className={`hidden sm:block absolute -bottom-5 whitespace-nowrap text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded transition-colors ${
                              isSelected
                                ? 'bg-terracotta text-white'
                                : 'bg-ink text-paper opacity-85 group-hover:opacity-100'
                            }`}
                          >
                            {skill.name}
                          </span>
                        </button>
                      </motion.div>
                    </div>
                  );
                })}
              </motion.div>

              {/* Central Nucleus Gauge */}
              <div className="relative z-40 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-paper border-2 border-terracotta/80 shadow-xl flex flex-col items-center justify-center text-center p-2">
                <svg className="w-full h-full -rotate-90 p-1" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="5"
                    fill="transparent"
                    className="text-line"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="var(--accent)"
                    strokeWidth="5"
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                    fill="transparent"
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center p-3">
                  <div className="w-7 h-7 rounded-lg bg-terracotta-soft flex items-center justify-center mb-1">
                    {getSkillIcon(currentSkill.iconName)}
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-ink leading-tight truncate max-w-[96px]">
                    {currentSkill.name}
                  </span>
                  <span className="font-serif text-lg sm:text-xl text-terracotta leading-none mt-0.5">
                    {currentSkill.score}%
                  </span>
                  <span className="text-[8px] font-mono uppercase tracking-wider text-ink-muted mt-0.5">
                    {currentSkill.level}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Skill Detail Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSkill.name}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="p-6 sm:p-7 rounded-2xl border border-line bg-paper shadow-md space-y-5"
              >
                <div className="border-b border-line pb-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-terracotta-soft text-terracotta border border-terracotta/20">
                      {currentSkill.category}
                    </span>
                    <span className="text-[11px] font-mono text-ink-muted">
                      {currentSkill.level} · {currentSkill.score}%
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-ink">
                    {currentSkill.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed mt-1.5">
                    {currentSkill.details}
                  </p>
                </div>

                {/* Architecture & Competencies */}
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-surface border border-line">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-ink-muted mb-0.5">
                      Focus Area
                    </div>
                    <p className="text-xs font-mono font-medium text-terracotta">
                      {currentSkill.architecture}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {currentSkill.competencies.map((comp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-ink-secondary leading-relaxed"
                      >
                        <CheckCircle2 size={14} className="text-terracotta shrink-0 mt-0.5" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Related Projects */}
                {relatedProjects.length > 0 && (
                  <div className="pt-4 border-t border-line space-y-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted block">
                      Used in projects
                    </span>
                    <div className="space-y-2">
                      {relatedProjects.slice(0, 2).map((proj) => (
                        <a
                          key={proj.slug}
                          href={`/projects/${proj.slug}`}
                          className="p-2.5 rounded-lg bg-surface/70 hover:bg-surface border border-line hover:border-terracotta/40 flex items-center justify-between gap-2 transition-colors group"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-ink group-hover:text-terracotta truncate transition-colors">
                              {proj.title}
                            </div>
                            <div className="text-[10px] font-mono text-ink-muted truncate">
                              {proj.category} · {proj.year}
                            </div>
                          </div>
                          <ArrowUpRight
                            size={14}
                            className="text-ink-muted group-hover:text-terracotta shrink-0"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Quick Access Skill Strip */}
        <div className="pt-5 border-t border-line">
          <div className="flex items-center justify-between mb-3 text-[11px] font-mono text-ink-muted">
            <span>Quick select</span>
            <span>Hover orbit to pause · Click any skill</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SKILL_ITEMS.map((skill) => {
              const isSelected = skill.name === currentSkill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setSelectedSkillName(skill.name)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors border inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-terracotta text-white border-terracotta shadow-sm'
                      : 'bg-paper border-line text-ink-secondary hover:border-terracotta/50 hover:text-ink'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected ? 'bg-white' : 'bg-terracotta'
                    }`}
                  />
                  {skill.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
