'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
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

const CATEGORY_META = {
  'AWS Cloud': {
    icon: Cloud,
    badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    accent: 'text-amber-500',
  },
  'Microsoft Azure': {
    icon: Cloud,
    badge: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    accent: 'text-cyan-500',
  },
  'AI & Security': {
    icon: ShieldCheck,
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    accent: 'text-emerald-500',
  },
  'Academic & Training': {
    icon: GraduationCap,
    badge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    accent: 'text-indigo-500',
  },
};

export function Certifications() {
  const { certifications = [] } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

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
      className="py-24 sm:py-36 px-4 sm:px-8 relative bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors border-t border-slate-200/70 dark:border-white/5"
      aria-label="Certifications, Diplomas, and Verified Credentials"
    >
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-[0.3em] mb-3"
            >
              <Award size={14} className="text-emerald-500" />
              <span>Verified Credentials &amp; Diplomas</span>
            </motion.div>

            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase text-slate-950 dark:text-white"
            >
              Certifications &amp; <span className="text-emerald-500 italic">Documents</span>
              <span className="text-emerald-500">.</span>
            </motion.h2>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md font-light leading-relaxed">
            {certifications.length} documented credentials spanning AWS Cloud, Microsoft Azure, AI &amp; Cybersecurity, SLIIT Higher Diploma, and AASL Industrial Training.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border flex items-center gap-2 ${
                  isActive
                    ? 'bg-emerald-600 text-white border-transparent shadow-md'
                    : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-emerald-500/40'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {counts[cat] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert, idx) => {
            const meta = CATEGORY_META[cert.category] || {
              icon: FileText,
              badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
              accent: 'text-emerald-500',
            };
            const IconComp = meta.icon;
            const encodedUrl = encodeURI(cert.fileUrl);

            return (
              <motion.article
                key={cert.id}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx * 0.04, 0.3) }}
                className="group glass-card rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-white/[0.03] p-6 shadow-lg hover:border-emerald-500/40 transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  {/* Top Row: Icon + Category Badge + Date */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <IconComp size={20} className={meta.accent} />
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${meta.badge}`}
                      >
                        {cert.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                        <Calendar size={11} />
                        {cert.date}
                      </span>
                    </div>
                  </div>

                  {/* Title & Issuer */}
                  <div>
                    <h3 className="text-base sm:text-lg font-black tracking-tight text-slate-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug mb-1.5">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>

                  {/* Credential ID pill if available */}
                  {cert.credentialId && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[10px] font-mono text-slate-600 dark:text-slate-300">
                      <BadgeCheck size={12} className="text-emerald-500" />
                      <span>ID / Credit: {cert.credentialId}</span>
                    </div>
                  )}

                  {/* Summary */}
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                    {cert.summary}
                  </p>
                </div>

                {/* Actions Footer */}
                <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950 text-white dark:bg-emerald-600 dark:text-white hover:bg-emerald-600 dark:hover:bg-emerald-500 text-[11px] font-black uppercase tracking-wider transition-colors shadow-sm"
                  >
                    <Eye size={13} /> View PDF
                  </button>

                  <div className="flex items-center gap-2">
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/20 text-[10px] font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1"
                        title="Verify Online Credential"
                      >
                        Verify <ExternalLink size={11} />
                      </a>
                    )}

                    <a
                      href={encodedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 transition-all"
                      title="Open PDF in New Tab"
                      aria-label={`Open ${cert.title} PDF`}
                    >
                      <ExternalLink size={15} />
                    </a>

                    <a
                      href={encodedUrl}
                      download
                      className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 transition-all"
                      title="Download Certificate PDF"
                      aria-label={`Download ${cert.title} PDF`}
                    >
                      <Download size={15} />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* PDF Document Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6"
            onClick={() => setPreviewCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl h-[88vh] rounded-3xl overflow-hidden bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-white/10 shadow-2xl flex flex-col"
            >
              {/* Modal Header */}
              <div className="px-5 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block">
                    {previewCert.issuer} &bull; {previewCert.date}
                  </span>
                  <h3 className="text-sm sm:text-lg font-black text-slate-950 dark:text-white truncate">
                    {previewCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={encodeURI(previewCert.fileUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white hover:border-emerald-500/40 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <ExternalLink size={14} />
                    <span className="hidden sm:inline">Open Tab</span>
                  </a>

                  <a
                    href={encodeURI(previewCert.fileUrl)}
                    download
                    className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Download size={14} />
                    <span className="hidden sm:inline">Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-rose-500 transition-colors"
                    aria-label="Close Preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Embedded PDF Viewer */}
              <div className="flex-1 bg-slate-100 dark:bg-slate-950 relative">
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
