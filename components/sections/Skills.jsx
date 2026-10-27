'use client';

import React, { useState, useMemo } from 'react';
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
  Layers,
  Radio,
  ExternalLink,
  Search,
  CheckCircle2,
  Sparkles,
  Sliders,
  Maximize2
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

function getSkillIcon(iconName) {
  switch (iconName) {
    case 'smartphone':
      return <Smartphone className="w-5 h-5 text-emerald-500" />;
    case 'layout':
      return <Layout className="w-5 h-5 text-cyan-500" />;
    case 'terminal':
      return <Terminal className="w-5 h-5 text-emerald-500" />;
    case 'database':
      return <Database className="w-5 h-5 text-emerald-500" />;
    case 'cloud':
      return <Cloud className="w-5 h-5 text-cyan-500" />;
    case 'cpu':
      return <Cpu className="w-5 h-5 text-cyan-500" />;
    case 'globe':
      return <Globe className="w-5 h-5 text-emerald-500" />;
    case 'briefcase':
      return <Briefcase className="w-5 h-5 text-emerald-500" />;
    case 'code':
    default:
      return <Code2 className="w-5 h-5 text-cyan-500" />;
  }
}

export function Skills() {
  const { skills, projects } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  // Navigation stations
  const categories = ['All Stations', 'Mobile', 'Frontend', 'Backend', 'Database & Cloud', 'Tools & Methods'];
  const [activeCategory, setActiveCategory] = useState('All Stations');
  const [selectedSkillName, setSelectedSkillName] = useState(skills[1]?.name || 'React Native');
  const [viewMode, setViewMode] = useState('hud'); // 'hud' or 'matrix'
  const [searchQuery, setSearchQuery] = useState('');

  // Filter skills by category and search
  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesCategory =
        activeCategory === 'All Stations' || skill.category === activeCategory;
      const matchesSearch =
        searchQuery === '' ||
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.details.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [skills, activeCategory, searchQuery]);

  // Active selected skill object
  const activeSkill = useMemo(() => {
    return (
      skills.find((s) => s.name === selectedSkillName) ||
      filteredSkills[0] ||
      skills[0]
    );
  }, [skills, selectedSkillName, filteredSkills]);

  // Architecture telemetry details for the active skill
  const telemetry = useMemo(() => {
    return (
      ARCHITECTURE_METRICS[activeSkill.name] || {
        architecture: `${activeSkill.name} Technical Architecture & System Integration`,
        competencies: [
          `${activeSkill.level} proficiency and design pattern compliance`,
          'Structured modular organization and testing protocols',
          'Production debugging, performance audits, and optimization',
          'Seamless integration across modern web & mobile applications'
        ],
        status: `${activeSkill.level.toUpperCase()} ARCHITECTURE COMPATIBLE`,
        proof: []
      }
    );
  }, [activeSkill]);

  // Calculate circular dial attributes
  const proficiencyScore = PROFICIENCY_MAP[activeSkill.level] || 85;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (proficiencyScore / 100) * circumference;

  // Real projects associated with this skill
  const relatedProjects = useMemo(() => {
    return projects.filter((p) =>
      p.tags.some(
        (t) =>
          t.toLowerCase().includes(activeSkill.name.toLowerCase()) ||
          activeSkill.name.toLowerCase().includes(t.toLowerCase())
      )
    );
  }, [projects, activeSkill]);

  return (
    <section
      id="skills"
      className="py-24 sm:py-36 px-4 sm:px-8 relative overflow-hidden bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors"
      aria-label="Technical Skills and Architecture Matrix"
    >
      {/* Background Decorative Grid Traces */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.04]">
        <div className="absolute inset-0 animate-grid" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-[0.3em] mb-3"
            >
              <Radio size={14} className="animate-pulse text-emerald-500" />
              <span>Engineering Telemetry</span>
            </motion.div>

            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase text-slate-950 dark:text-white"
            >
              Technical <span className="text-emerald-500 italic">Arsenal</span> & Systems<span className="text-emerald-500">.</span>
            </motion.h2>
          </div>

          {/* Mode Switcher: HUD Cockpit vs Matrix Grid */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-200/80 dark:bg-white/5 p-1 rounded-2xl border border-slate-300 dark:border-white/10 shadow-inner">
              <button
                type="button"
                onClick={() => setViewMode('hud')}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                  viewMode === 'hud'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <Sliders size={14} /> HUD Cockpit
              </button>
              <button
                type="button"
                onClick={() => setViewMode('matrix')}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                  viewMode === 'matrix'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <Maximize2 size={14} /> All Matrix
              </button>
            </div>
          </div>
        </div>

        {/* Station Navigation Controller */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap border ${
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

        {/* VIEW MODE 1: INTERACTIVE HUD COCKPIT */}
        {viewMode === 'hud' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Interactive Technical Modules Array */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 px-1 mb-2">
                <span>Select Architecture Node</span>
                <span>{filteredSkills.length} Technologies Indexed</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {filteredSkills.map((skill) => {
                  const isSelected = skill.name === activeSkill.name;
                  const score = PROFICIENCY_MAP[skill.level] || 85;

                  return (
                    <motion.div
                      key={skill.name}
                      layout
                      onClick={() => setSelectedSkillName(skill.name)}
                      className={`cursor-pointer p-4 sm:p-5 rounded-2xl border transition-all relative overflow-hidden group flex flex-col justify-between ${
                        isSelected
                          ? 'glass-card bg-emerald-500/10 dark:bg-emerald-500/15 border-emerald-500 shadow-xl shadow-emerald-900/10 ring-1 ring-emerald-500'
                          : 'glass-card bg-white/90 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 hover:border-emerald-500/40 hover:bg-slate-100 dark:hover:bg-white/[0.06] shadow-sm'
                      }`}
                    >
                      {/* Active indicator bar */}
                      {isSelected && (
                        <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-emerald-500" />
                      )}

                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                            isSelected
                              ? 'bg-emerald-500 text-white border-emerald-400 shadow-md'
                              : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 group-hover:scale-105'
                          }`}>
                            {getSkillIcon(skill.iconName)}
                          </div>
                          <div>
                            <h3 className={`text-base font-black uppercase tracking-tight transition-colors ${
                              isSelected
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                            }`}>
                              {skill.name}
                            </h3>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              {skill.category}
                            </span>
                          </div>
                        </div>

                        <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                          skill.level === 'Expert'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                            : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30'
                        }`}>
                          {skill.level}
                        </span>
                      </div>

                      {/* Mini proficiency bar */}
                      <div className="space-y-1 pt-2 border-t border-slate-200/80 dark:border-white/5">
                        <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 dark:text-slate-400">
                          <span>CALIBRATION</span>
                          <span className="font-bold text-slate-700 dark:text-slate-300">{score}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${score}%` }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className={`h-full rounded-full ${
                              isSelected
                                ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]'
                                : 'bg-slate-400 dark:bg-slate-500'
                            }`}
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Live Telemetry Inspector HUD */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.name}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#030617]/90 shadow-2xl relative overflow-hidden"
                >
                  {/* Glowing ambient halo behind the telemetry dial */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                  {/* Top HUD Banner */}
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                        TELEMETRY {'//'} {activeSkill.name.toUpperCase()}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500">
                      ID: SKL-{activeSkill.name.slice(0, 3).toUpperCase()}
                    </span>
                  </div>

                  {/* Center Radar Dial & Main Summary */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
                    {/* SVG Radial Gauge */}
                    <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 128 128">
                        {/* Background track circle */}
                        <circle
                          cx="64"
                          cy="64"
                          r={radius}
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="transparent"
                          className="text-slate-200 dark:text-white/10"
                        />
                        {/* Animated progress circle */}
                        <motion.circle
                          cx="64"
                          cy="64"
                          r={radius}
                          stroke="#10b981"
                          strokeWidth="8"
                          strokeDasharray={circumference}
                          strokeLinecap="round"
                          fill="transparent"
                          initial={{ strokeDashoffset: circumference }}
                          animate={{ strokeDashoffset }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                      </svg>
                      {/* Inner Score Label */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-2xl font-black italic text-slate-900 dark:text-white">
                          {proficiencyScore}%
                        </span>
                        <span className="text-[9px] font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400">
                          {activeSkill.level}
                        </span>
                      </div>
                    </div>

                    {/* Skill Meta & Description */}
                    <div className="space-y-2 text-center sm:text-left">
                      <div className="inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                        {telemetry.status}
                      </div>
                      <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
                        {activeSkill.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                        {activeSkill.details}
                      </p>
                    </div>
                  </div>

                  {/* Architecture & Engineering Competencies */}
                  <div className="space-y-3 pt-6 border-t border-slate-200 dark:border-white/10 mb-6">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 block">
                      Architectural Competencies & Capabilities
                    </span>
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

                  {/* Production Proof-of-Work: Real Applications Built */}
                  <div className="pt-6 border-t border-slate-200 dark:border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
                        Production Proof-of-Work
                      </span>
                      <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                        VERIFIED IN PRODUCTION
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
                              href={`#projects`}
                              className="shrink-0 p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-all"
                              aria-label={`View ${proj.title}`}
                            >
                              <ExternalLink size={14} />
                            </a>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-slate-400 font-light flex items-center gap-2">
                        <Sparkles size={14} className="text-emerald-500 shrink-0" />
                        <span>Core foundational framework integrated into Dineth&apos;s active technical workflow.</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* VIEW MODE 2: ALL ARSENAL MATRIX GRID (Alternative Layout) */}
        {viewMode === 'matrix' && (
          <div className="space-y-6">
            {/* Search filter in matrix view */}
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter technical stack (e.g. Next.js, Kotlin, MongoDB)..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-colors shadow-sm"
              />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSkills.map((skill, idx) => {
                const score = PROFICIENCY_MAP[skill.level] || 85;
                const specificTelemetry = ARCHITECTURE_METRICS[skill.name];

                return (
                  <motion.div
                    key={skill.name}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.04 }}
                    className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-white/[0.03] shadow-lg flex flex-col justify-between group hover:border-emerald-500/40 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                          {getSkillIcon(skill.iconName)}
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                          skill.level === 'Expert'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                            : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30'
                        }`}>
                          {skill.level} ({score}%)
                        </span>
                      </div>

                      <h3 className="text-xl font-black uppercase tracking-tight text-slate-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-2">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-light leading-relaxed mb-4">
                        {skill.details}
                      </p>

                      {specificTelemetry && (
                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/5 mb-4">
                          <p className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                            {specificTelemetry.architecture}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-white/5 space-y-2">
                      <div className="flex justify-between text-[10px] font-mono text-slate-500">
                        <span>PROFICIENCY SCORE</span>
                        <span className="font-bold text-slate-900 dark:text-white">{score}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${score}%` }}
                          className="h-full bg-emerald-500 rounded-full"
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
