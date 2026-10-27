'use client';

import React, { useState, useMemo, useEffect } from 'react';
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
  Play,
  Pause,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  RotateCw,
  Compass,
  Zap,
  Layers
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

// Proficiency score mapping for precision radar dials
const PROFICIENCY_MAP = {
  Expert: 95,
  Advanced: 88,
  Intermediate: 78,
  Foundational: 65,
};

// Architecture competencies mapped to specific core technologies
const ARCHITECTURE_METRICS = {
  'React Native': {
    architecture: 'Clean MVVM Architecture & Native Bridge Synchronization',
    competencies: [
      'Offline-first caching with SQLite & Async Storage',
      'Native camera, biometric, and geolocation device APIs',
      'Cross-platform iOS & Android responsive design layouts',
      'Smooth gesture physics & 60fps reanimated transitions'
    ],
    status: 'ACTIVE CORE SPECIALIZATION',
    proof: ['GoviGana Mobile App', 'AI Fashion App']
  },
  'Kotlin': {
    architecture: 'Native Android Modern Architecture (Jetpack Compose)',
    competencies: [
      'Coroutines & Flow for asynchronous reactive streaming',
      'Room Database ORM with local SQLite persistence',
      'Material 3 design system with dynamic theming',
      'MVVM pattern with ViewModel & LiveData lifecycle binding'
    ],
    status: 'ACTIVE PRODUCTION CAPABILITY',
    proof: ['Customer Care Management System']
  },
  'Dart / Flutter': {
    architecture: 'Declarative Reactive State Tree (Riverpod & Provider)',
    competencies: [
      'High-performance multi-platform UI rendering',
      'Custom canvas rendering & vector path animations',
      'REST API serialization and error boundary handling',
      'Platform channel integrations for native hardware'
    ],
    status: 'CROSS-PLATFORM CAPABILITY',
    proof: []
  },
  'React': {
    architecture: 'Component-Driven Architecture & Custom Hook Ecosystem',
    competencies: [
      'Atomic component design with headless accessible primitives',
      'Global state management (Redux Toolkit, Zustand, Context)',
      'Optimistic UI mutations and query caching pipelines',
      'Complex SVG animations with Framer Motion physics'
    ],
    status: 'PRIMARY PRODUCTION SPECIALIZATION',
    proof: ['MERN Campus Hub', 'Dineth Sanjula Portfolio']
  },
  'Next.js': {
    architecture: 'Server-Driven Hybrid Rendering (Next.js App Router)',
    competencies: [
      'Server Components (RSC) & Server Actions data mutations',
      'Dynamic OpenGraph generation & dynamic sitemap SEO',
      'Static Site Generation (SSG) & Incremental Static Regeneration',
      'Edge routing, middleware security, and caching revalidation'
    ],
    status: 'FLAGSHIP WEB ARCHITECTURE',
    proof: ['Dineth Sanjula Portfolio']
  },
  'TypeScript': {
    architecture: 'Type-Safe Distributed Contracts & Generics',
    competencies: [
      'Strict null checking and type inference modeling',
      'Discriminated unions for complex state machine models',
      'Zod schema validation synchronization with frontend forms',
      'Zero-runtime overhead enterprise-scale maintainability'
    ],
    status: 'CORE LANGUAGE STANDARD',
    proof: ['GoviGana Mobile App', 'AI Fashion App']
  },
  'Tailwind CSS': {
    architecture: 'Design Token System & Glassmorphism Engineering',
    competencies: [
      'Custom design systems with CSS variables & dark/light palettes',
      'Accessible focus-visible states & WCAG AA contrast ratios',
      'Micro-animations & GPU-accelerated hardware transforms',
      'Fluid responsive typography from 360px mobile to 4K displays'
    ],
    status: 'PRIMARY STYLING ENGINE',
    proof: ['Dineth Sanjula Portfolio']
  },
  'Node.js': {
    architecture: 'Event-Driven Non-Blocking Asynchronous Microservices',
    competencies: [
      'RESTful API architecture with Express middleware pipelines',
      'JWT role-based authorization & cookie session management',
      'WebSocket real-time bi-directional telemetry feeds',
      'Asynchronous task scheduling & rate limiting defenses'
    ],
    status: 'BACKEND ARCHITECTURE CORE',
    proof: ['MERN Campus Hub']
  },
  'Java & Spring Boot': {
    architecture: 'Enterprise Dependency Injection & Hexagonal Architecture',
    competencies: [
      'Spring Boot RESTful microservices with Spring Data JPA',
      'Hibernate ORM relational modeling with connection pooling',
      'Robust OOP design patterns, SOLID principles, & DTO isolation',
      'Spring Security with OAuth2 & stateless JWT tokens'
    ],
    status: 'ENTERPRISE PRODUCTION STACK',
    proof: ['Hospital Management System', 'Customer Care Management System']
  },
  'MongoDB (MERN)': {
    architecture: 'NoSQL Document Store & High-Throughput Aggregations',
    competencies: [
      'Multi-stage aggregation pipelines for analytics dashboards',
      'Compound index optimization and query execution explain plans',
      'Mongoose schema validation, middleware hooks, & virtuals',
      'Atlas cloud clustering, replica sets, and automated backups'
    ],
    status: 'PRIMARY DATABASE SOLUTION',
    proof: ['MERN Campus Hub']
  },
  'MySQL / SQL': {
    architecture: 'ACID-Compliant Relational Schemas & Transaction Integrity',
    competencies: [
      'Normalized schema design (3NF) with foreign key constraints',
      'Complex JOIN optimization and index performance tuning',
      'Stored procedures, transactional rollback safety, and triggers',
      'Integration with Spring Boot JPA and Node.js ORMs'
    ],
    status: 'ENTERPRISE RELATIONAL CORE',
    proof: ['Hospital Management System', 'Customer Care Management System']
  },
  'Supabase & Firebase': {
    architecture: 'Serverless Real-Time Backend-as-a-Service (BaaS)',
    competencies: [
      'PostgreSQL Row-Level Security (RLS) policy enforcement',
      'Real-time Firestore and Postgres pub/sub event listeners',
      'Secure file storage buckets with signed URL delivery',
      'Authentication flows (Email, OAuth, Anonymous sessions)'
    ],
    status: 'RAPID CLOUD DELIVERY',
    proof: ['GoviGana Mobile App']
  },
  'Git & GitHub': {
    architecture: 'Collaborative Engineering, Semantic Versioning & CI/CD',
    competencies: [
      'Trunk-based development & feature branching workflows',
      'Multi-stage CI/CD automated build and deploy pipelines',
      'Strict pull request peer reviews and merge conflict mastery',
      'Open-source governance and release tag management'
    ],
    status: 'ENGINEERING WORKFLOW STANDARD',
    proof: ['12+ Open-Source & Enterprise Repositories']
  },
  'Agile & Project Leadership': {
    architecture: 'Cross-Functional Team Delivery & Sprint Management',
    competencies: [
      'Managing IT initiatives at AASL (Airport & Aviation Services)',
      'Scrum sprint planning, backlog grooming, and milestone delivery',
      'Stakeholder alignment, technical documentation, & architecture specs',
      'Risk mitigation and team mentorship in university and industry'
    ],
    status: 'LEADERSHIP TRACK RECORD',
    proof: ['AASL IT Division Projects']
  }
};

function getSkillIcon(iconName, isSelected = false) {
  const iconClass = isSelected
    ? 'w-5 h-5 text-white'
    : 'w-5 h-5 text-emerald-500 dark:text-emerald-400 group-hover:text-emerald-400';

  switch (iconName) {
    case 'smartphone':
      return <Smartphone className={iconClass} />;
    case 'layout':
      return <Layout className={iconClass} />;
    case 'terminal':
      return <Terminal className={iconClass} />;
    case 'database':
      return <Database className={iconClass} />;
    case 'cloud':
      return <Cloud className={iconClass} />;
    case 'cpu':
      return <Cpu className={iconClass} />;
    case 'globe':
      return <Globe className={iconClass} />;
    case 'briefcase':
      return <Briefcase className={iconClass} />;
    case 'code':
    default:
      return <Code2 className={iconClass} />;
  }
}

export function Skills() {
  const { skills, projects } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  // Selected skill in the circular radar
  const [selectedSkillName, setSelectedSkillName] = useState('React Native');
  const [activeCategory, setActiveCategory] = useState('All Circles');
  const [isRotating, setIsRotating] = useState(true);
  const [isHoveringWheel, setIsHoveringWheel] = useState(false);

  const categories = ['All Circles', 'Mobile', 'Frontend', 'Backend', 'Database & Cloud', 'Tools & Methods'];

  // Partition skills for circular orbital tracks
  const { innerOrbitSkills, outerOrbitSkills, activeOrbitList } = useMemo(() => {
    if (activeCategory === 'All Circles') {
      // Core 6 flagship skills on the inner orbit
      const inner = skills.filter((s) =>
        ['React Native', 'Kotlin', 'React', 'Next.js', 'Java & Spring Boot', 'Node.js'].includes(s.name)
      );
      // Ecosystem 8 skills on the outer orbit
      const outer = skills.filter((s) =>
        ['TypeScript', 'Tailwind CSS', 'Dart / Flutter', 'MongoDB (MERN)', 'MySQL / SQL', 'Supabase & Firebase', 'Python', 'Git & GitHub'].includes(s.name)
      );
      return { innerOrbitSkills: inner, outerOrbitSkills: outer, activeOrbitList: skills };
    } else {
      const filtered = skills.filter((s) => s.category === activeCategory);
      return { innerOrbitSkills: filtered, outerOrbitSkills: [], activeOrbitList: filtered };
    }
  }, [skills, activeCategory]);

  // Selected skill data
  const currentSkill = useMemo(() => {
    return (
      skills.find((s) => s.name === selectedSkillName) ||
      activeOrbitList[0] ||
      skills[0]
    );
  }, [skills, selectedSkillName, activeOrbitList]);

  // Telemetry details
  const telemetry = useMemo(() => {
    return (
      ARCHITECTURE_METRICS[currentSkill.name] || {
        architecture: `${currentSkill.name} Technical Architecture & System Integration`,
        competencies: [
          `${currentSkill.level} proficiency and design pattern compliance`,
          'Structured modular organization and testing protocols',
          'Production debugging, performance audits, and optimization',
          'Seamless integration across modern web & mobile applications'
        ],
        status: `${currentSkill.level.toUpperCase()} ARCHITECTURE COMPATIBLE`,
        proof: []
      }
    );
  }, [currentSkill]);

  // Related projects built with this technology
  const relatedProjects = useMemo(() => {
    return projects.filter((p) =>
      p.tags.some(
        (t) =>
          t.toLowerCase().includes(currentSkill.name.toLowerCase()) ||
          currentSkill.name.toLowerCase().includes(t.toLowerCase())
      )
    );
  }, [projects, currentSkill]);

  const score = PROFICIENCY_MAP[currentSkill.level] || 85;
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <section
      id="skills"
      className="py-24 sm:py-36 px-4 sm:px-8 relative overflow-hidden bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors"
      aria-label="Interactive Circular Skills Radar"
    >
      {/* Background Subtle Radar Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
        <div className="absolute inset-0 animate-grid" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-[0.3em] mb-3"
            >
              <Compass size={14} className="text-emerald-500 animate-spin" style={{ animationDuration: '10s' }} />
              <span>360° Circular Orbital Radar</span>
            </motion.div>

            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase text-slate-950 dark:text-white"
            >
              Interactive <span className="text-emerald-500 italic">Skill Circle</span> & Orbit<span className="text-emerald-500">.</span>
            </motion.h2>
          </div>

          {/* Radar Rotation Toggle & Help text */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsRotating(!isRotating)}
              className="px-4 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-2 shadow-sm transition-all"
            >
              {isRotating ? (
                <>
                  <Pause size={14} className="text-emerald-500" />
                  <span>Pause Orbit</span>
                </>
              ) : (
                <>
                  <Play size={14} className="text-emerald-500" />
                  <span>Orbit Constellation</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Orbit Filter Strip */}
        <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 sm:px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap border ${
                  isActive
                    ? 'bg-slate-950 text-white dark:bg-emerald-600 dark:text-white border-transparent shadow-lg shadow-black/10 dark:shadow-emerald-900/30'
                    : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40 hover:text-slate-950 dark:hover:text-white shadow-sm'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Layout: Left Circular Radar Wheel / Right Live Telemetry Card */}
        <div className="grid lg:grid-cols-12 gap-10 sm:gap-14 items-center">
          {/* ========================================================== */}
          {/* LEFT: THE INTERACTIVE CIRCULAR ORBITAL RADAR (7 COLS)     */}
          {/* ========================================================== */}
          <div className="lg:col-span-7 flex justify-center items-center relative py-6">
            <div
              className="relative w-full max-w-[440px] sm:max-w-[560px] aspect-square flex items-center justify-center select-none"
              onMouseEnter={() => setIsHoveringWheel(true)}
              onMouseLeave={() => setIsHoveringWheel(false)}
            >
              {/* Radar Grid Circles (Background Tracks) */}
              <div className="absolute inset-0 rounded-full border border-slate-300/80 dark:border-white/10 pointer-events-none" />
              <div className="absolute inset-[15%] rounded-full border border-dashed border-slate-300 dark:border-white/15 pointer-events-none" />
              <div className="absolute inset-[30%] rounded-full border border-slate-300/80 dark:border-white/10 pointer-events-none" />

              {/* Radar Crosshairs */}
              <div className="absolute left-0 right-0 top-1/2 h-px bg-slate-200 dark:bg-white/5 pointer-events-none" />
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-slate-200 dark:bg-white/5 pointer-events-none" />

              {/* Radar Angle Markings */}
              <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] font-mono text-slate-400">000°</span>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-slate-400">090°</span>
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-mono text-slate-400">180°</span>
              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-slate-400">270°</span>

              {/* Sweeping Radar Sonar Beam */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[6%] rounded-full pointer-events-none opacity-40 dark:opacity-60"
                style={{
                  background: 'conic-gradient(from 0deg at 50% 50%, rgba(16, 185, 129, 0.25) 0deg, rgba(16, 185, 129, 0.05) 60deg, transparent 90deg, transparent 360deg)'
                }}
              />

              {/* REVOLVING ORBITAL CONTAINER */}
              <motion.div
                animate={
                  isRotating && !isHoveringWheel && !shouldReduceMotion
                    ? { rotate: 360 }
                    : undefined
                }
                transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 w-full h-full pointer-events-auto will-change-transform"
              >
                {/* 1. OUTER ORBIT NODES (Radius 42%) */}
                {outerOrbitSkills.map((skill, idx) => {
                  const count = outerOrbitSkills.length;
                  const angle = (idx / count) * 2 * Math.PI - Math.PI / 2;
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
                      {/* Counter-rotate child node to keep icon & text upright */}
                      <motion.div
                        animate={
                          isRotating && !isHoveringWheel && !shouldReduceMotion
                            ? { rotate: -360 }
                            : undefined
                        }
                        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedSkillName(skill.name)}
                          className={`group relative p-2.5 sm:p-3 rounded-2xl border transition-all flex items-center justify-center ${
                            isSelected
                              ? 'bg-emerald-600 text-white border-emerald-400 shadow-xl shadow-emerald-900/40 scale-110 ring-2 ring-emerald-400'
                              : 'bg-white/95 dark:bg-[#020617]/95 border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-200 hover:border-emerald-500 hover:scale-105 shadow-md'
                          }`}
                          title={`${skill.name} (${skill.level})`}
                          aria-label={`Select ${skill.name}`}
                        >
                          {getSkillIcon(skill.iconName, isSelected)}

                          {/* Skill Name Floating Tag */}
                          <span
                            className={`hidden sm:block absolute -bottom-5 whitespace-nowrap text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md transition-colors ${
                              isSelected
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-900 text-white dark:bg-white dark:text-black opacity-80 group-hover:opacity-100'
                            }`}
                          >
                            {skill.name}
                          </span>
                        </button>
                      </motion.div>
                    </div>
                  );
                })}

                {/* 2. INNER ORBIT NODES (Radius 27%) */}
                {innerOrbitSkills.map((skill, idx) => {
                  const count = innerOrbitSkills.length;
                  const angle = (idx / count) * 2 * Math.PI - Math.PI / 4;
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
                      {/* Counter-rotate child node to keep icon & text upright */}
                      <motion.div
                        animate={
                          isRotating && !isHoveringWheel && !shouldReduceMotion
                            ? { rotate: -360 }
                            : undefined
                        }
                        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedSkillName(skill.name)}
                          className={`group relative p-2.5 sm:p-3.5 rounded-2xl border transition-all flex items-center justify-center ${
                            isSelected
                              ? 'bg-emerald-600 text-white border-emerald-400 shadow-xl shadow-emerald-900/40 scale-115 ring-2 ring-emerald-400'
                              : 'bg-white/95 dark:bg-[#020617]/95 border-slate-300 dark:border-white/20 text-slate-800 dark:text-slate-200 hover:border-emerald-500 hover:scale-105 shadow-md'
                          }`}
                          title={`${skill.name} (${skill.level})`}
                          aria-label={`Select ${skill.name}`}
                        >
                          {getSkillIcon(skill.iconName, isSelected)}

                          {/* Skill Name Floating Tag */}
                          <span
                            className={`hidden sm:block absolute -bottom-5 whitespace-nowrap text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md transition-colors ${
                              isSelected
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-900 text-white dark:bg-white dark:text-black opacity-80 group-hover:opacity-100'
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

              {/* ========================================================== */}
              {/* THE CENTRAL NUCLEUS: CURRENT FOCAL LOCK DISPLAY            */}
              {/* ========================================================== */}
              <div className="relative z-40 w-36 h-36 sm:w-44 sm:h-44 rounded-full glass-card bg-white/95 dark:bg-[#020617]/95 border-2 border-emerald-500 shadow-2xl flex flex-col items-center justify-center text-center p-3 select-none">
                {/* Glowing radial halo */}
                <div className="absolute inset-0 rounded-full bg-emerald-500/15 blur-xl pointer-events-none" />

                {/* SVG Progress Gauge */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90 p-1.5" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="transparent"
                      className="text-slate-200 dark:text-white/10"
                    />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r={radius}
                      stroke="#10b981"
                      strokeWidth="6"
                      strokeDasharray={circumference}
                      strokeLinecap="round"
                      fill="transparent"
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                    />
                  </svg>

                  {/* Nucleus Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-2">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-1">
                      {getSkillIcon(currentSkill.iconName)}
                    </div>
                    <span className="text-xs sm:text-sm font-black uppercase tracking-tight text-slate-950 dark:text-white leading-tight truncate max-w-[110px]">
                      {currentSkill.name}
                    </span>
                    <span className="text-lg sm:text-xl font-black italic text-emerald-600 dark:text-emerald-400">
                      {score}%
                    </span>
                    <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-slate-500">
                      {currentSkill.level}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================== */}
          {/* RIGHT: SATELLITE TELEMETRY & PROOF-OF-WORK READOUT (5 COLS)*/}
          {/* ========================================================== */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSkill.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#030617]/90 shadow-2xl space-y-6"
              >
                {/* Card Header */}
                <div className="border-b border-slate-200 dark:border-white/10 pb-4">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                      ORBIT LOCK // {currentSkill.category}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      SCORE: {score}/100
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-950 dark:text-white">
                    {currentSkill.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed mt-2">
                    {currentSkill.details}
                  </p>
                </div>

                {/* Architecture & Engineering Competencies */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 block">
                    Core Architectural Competencies
                  </span>
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 mb-3">
                    <p className="text-xs font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400">
                      ⚡ {telemetry.architecture}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {telemetry.competencies.map((comp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Verified Production Proof-of-Work */}
                <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                      Production Proof-of-Work
                    </span>
                    <span className="text-[9px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      REAL APPS
                    </span>
                  </div>

                  {relatedProjects.length > 0 ? (
                    <div className="space-y-2">
                      {relatedProjects.slice(0, 2).map((proj) => (
                        <div
                          key={proj.slug}
                          className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between group hover:border-emerald-500/40 transition-colors"
                        >
                          <div className="min-w-0 pr-3">
                            <p className="text-xs font-black uppercase tracking-tight text-slate-900 dark:text-white truncate">
                              {proj.title}
                            </p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                              {proj.category} • {proj.tags.slice(0, 3).join(', ')}
                            </p>
                          </div>
                          <a
                            href="#projects"
                            className="shrink-0 p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-all"
                            aria-label={`View ${proj.title}`}
                          >
                            <ExternalLink size={14} />
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-slate-400 font-light flex items-center gap-2">
                      <Sparkles size={14} className="text-emerald-500 shrink-0" />
                      <span>Foundational technical competency leveraged across full-stack production environments.</span>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Quick Selection Satellite Strip for Mobile/Touch users */}
        <div className="pt-6 border-t border-slate-200 dark:border-white/10">
          <div className="flex items-center justify-between mb-3 text-xs font-mono text-slate-500 px-1">
            <span>DIRECT RADAR ACCESS</span>
            <span>CLICK TO FOCUS</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => {
              const isSelected = skill.name === currentSkill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setSelectedSkillName(skill.name)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all border flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-transparent shadow-md'
                      : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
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
