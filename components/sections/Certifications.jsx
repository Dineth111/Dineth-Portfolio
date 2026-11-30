'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Cloud,
  ShieldCheck,
  GraduationCap,
  FileText,
  ExternalLink,
  Download,
  Eye,
  X,
  Calendar,
  BadgeCheck,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal, EDITORIAL_EASE } from '@/components/MotionPrimitives';

const CATEGORY_META = {
  'AWS Cloud': {
    icon: Cloud,
    badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25',
    accent: 'text-amber-600 dark:text-amber-400',
  },
  'Microsoft Azure': {
    icon: Cloud,
    badge: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/25',
    accent: 'text-sky-600 dark:text-sky-400',
  },
  'AI & Security': {
    icon: ShieldCheck,
    badge: 'bg-terracotta-soft text-terracotta border-terracotta/25',
    accent: 'text-terracotta',
  },
  'Academic & Training': {
    icon: GraduationCap,
    badge: 'bg-stone-500/10 text-ink-secondary border-line-strong',
    accent: 'text-ink',
  },
};

export function Certifications() {
  const { certifications = [] } = portfolioData;

  const categories = [
    'All',
    'AWS Cloud',
    'Microsoft Azure',
    'AI & Security',
    'Academic & Training',
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewCert, setPreviewCert] = useState(null);

  const filteredCerts = useMemo(() => {
    if (selectedCategory === 'All') return certifications;
    return certifications.filter((c) => c.category === selectedCategory);
  }, [certifications, selectedCategory]);

  const counts = useMemo(() => {
    const map = { All: certifications.length };
    for (const c of certifications) {
      map[c.category] = (map[c.category] || 0) + 1;
    }
    return map;
  }, [certifications]);

  useEffect(() => {
    if (!previewCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewCert]);

  return (
    <section
      id="certifications"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t border-line"
      aria-label="Certifications and Verified Credentials"
    >
      <div className="max-w-5xl mx-auto space-y-10 sm:space-y-12">
        {/* Heading */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ink-muted uppercase tracking-wider">
              <Award size={14} className="text-terracotta" />
              <span>04 / Certifications</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-tight text-ink leading-tight">
              Verified credentials &amp; <span className="italic text-terracotta">diplomas</span>.
            </h2>
          </div>

          <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
            {certifications.length} documented credentials across AWS Cloud, Microsoft Azure, AI &amp; Cybersecurity, and academic diplomas.
          </p>
        </Reveal>

        {/* Animated Category Filters */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter certifications">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-3.5 py-2 rounded-lg text-xs font-medium transition-colors border ${
                  isActive
                    ? 'text-paper border-ink'
                    : 'bg-paper text-ink-secondary border-line hover:border-line-strong hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cert-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[7px] bg-ink -z-0"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                      isActive ? 'bg-white/20 text-paper' : 'bg-surface text-ink-muted'
                    }`}
                  >
                    {counts[cat] || 0}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Card Grid (Previous Portfolio Style in Warm Editorial Palette) */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, idx) => {
              const meta = CATEGORY_META[cert.category] || {
                icon: FileText,
                badge: 'bg-terracotta-soft text-terracotta border-terracotta/25',
                accent: 'text-terracotta',
              };
              const IconComp = meta.icon;
              const encodedUrl = encodeURI(cert.fileUrl);

              return (
                <motion.article
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.035, 0.25),
                    ease: EDITORIAL_EASE,
                  }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-line hover:border-terracotta/45 bg-elevated/80 hover:bg-elevated p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Top Row: Icon + Category Badge + Date */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-surface border border-line flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <IconComp size={20} className={meta.accent} />
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium border ${meta.badge}`}
                        >
                          {cert.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-ink-muted">
                          <Calendar size={11} />
                          {cert.date}
                        </span>
                      </div>
                    </div>

                    {/* Title & Issuer */}
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-ink group-hover:text-terracotta transition-colors leading-snug mb-1">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-medium text-ink-secondary">{cert.issuer}</p>
                    </div>

                    {/* Credential ID Pill */}
                    {cert.credentialId && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-line text-[10px] font-mono text-ink-secondary">
                        <BadgeCheck size={12} className="text-terracotta" />
                        <span>ID / Credit: {cert.credentialId}</span>
                      </div>
                    )}

                    {/* Summary */}
                    <p className="text-xs text-ink-muted leading-relaxed">{cert.summary}</p>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="pt-4 border-t border-line flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-ink text-paper hover:bg-terracotta hover:text-white text-xs font-medium transition-colors shadow-sm"
                    >
                      <Eye size={13} /> View PDF
                    </button>

                    <div className="flex items-center gap-1.5">
                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-2 rounded-lg bg-terracotta-soft border border-terracotta/25 text-terracotta hover:bg-terracotta hover:text-white text-[10px] font-mono font-medium transition-colors inline-flex items-center gap-1"
                          title="Verify Online Credential"
                        >
                          Verify <ExternalLink size={11} />
                        </a>
                      )}

                      <a
                        href={encodedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg bg-surface border border-line hover:border-terracotta hover:text-terracotta flex items-center justify-center text-ink-secondary transition-colors"
                        title="Open PDF in New Tab"
                        aria-label={`Open ${cert.title} PDF`}
                      >
                        <ExternalLink size={14} />
                      </a>

                      <a
                        href={encodedUrl}
                        download
                        className="w-8 h-8 rounded-lg bg-surface border border-line hover:border-terracotta hover:text-terracotta flex items-center justify-center text-ink-secondary transition-colors"
                        title="Download PDF"
                        aria-label={`Download ${cert.title} PDF`}
                      >
                        <Download size={14} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated PDF Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-6"
            onClick={() => setPreviewCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl h-[88vh] rounded-xl overflow-hidden bg-paper border border-line shadow-2xl flex flex-col"
            >
              <div className="px-5 py-3.5 border-b border-line flex items-center justify-between gap-4 bg-paper">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-ink-muted truncate">
                    {previewCert.issuer} · {previewCert.date}
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-ink truncate">
                    {previewCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={encodeURI(previewCert.fileUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-md border border-line hover:border-line-strong text-ink text-xs font-medium inline-flex items-center gap-1.5 bg-surface/60"
                  >
                    <ExternalLink size={13} />
                    <span className="hidden sm:inline">Open tab</span>
                  </a>

                  <a
                    href={encodeURI(previewCert.fileUrl)}
                    download
                    className="px-3 py-1.5 rounded-md bg-ink text-paper hover:bg-terracotta hover:text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Download size={13} />
                    <span className="hidden sm:inline">Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    className="w-8 h-8 rounded-md border border-line hover:border-line-strong flex items-center justify-center text-ink-secondary hover:text-ink transition-colors"
                    aria-label="Close preview"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-surface">
                <iframe
                  src={encodeURI(previewCert.fileUrl)}
                  title={previewCert.title}
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
