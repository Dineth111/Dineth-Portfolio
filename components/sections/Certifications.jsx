'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Download, ExternalLink, X, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal, EDITORIAL_EASE } from '@/components/MotionPrimitives';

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
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Heading */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
              04 / Certifications
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-tight text-ink leading-tight">
              Verified credentials &amp; <span className="italic text-terracotta">diplomas</span>.
            </h2>
          </div>

          <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
            {certifications.length} documented credentials across AWS Cloud, Microsoft Azure, AI &amp; Cybersecurity, and academic diplomas.
          </p>
        </Reveal>

        {/* Animated Category Filters */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter certifications">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors border ${
                  isActive
                    ? 'text-paper border-ink'
                    : 'bg-paper text-ink-secondary border-line hover:border-line-strong hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cert-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[5px] bg-ink -z-0"
                  />
                )}
                <span className="relative z-10">
                  {cat}{' '}
                  <span className={`font-mono text-[11px] ${isActive ? 'opacity-75' : 'text-ink-muted'}`}>
                    {counts[cat] || 0}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Credential Ledger */}
        <div className="border-t border-line divide-y divide-line">
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, idx) => {
              const encodedUrl = encodeURI(cert.fileUrl);

              return (
                <motion.article
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25), ease: EDITORIAL_EASE }}
                  className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start md:items-center group hover:bg-surface/40 px-2 -mx-2 rounded-lg transition-colors"
                >
                  {/* Date & Category */}
                  <div className="md:col-span-3 space-y-0.5">
                    <div className="text-xs font-mono text-ink-muted">{cert.date}</div>
                    <div className="text-[11px] font-mono text-terracotta">{cert.category}</div>
                  </div>

                  {/* Title, Issuer & Summary */}
                  <div className="md:col-span-6 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h3 className="text-[15px] font-semibold text-ink group-hover:text-terracotta transition-colors">
                        {cert.title}
                      </h3>
                      {cert.credentialId && (
                        <span className="text-[11px] font-mono text-ink-muted">
                          ({cert.credentialId})
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-medium text-ink-secondary">{cert.issuer}</div>
                    <p className="text-xs text-ink-muted leading-relaxed">{cert.summary}</p>
                  </div>

                  {/* Actions */}
                  <div className="md:col-span-3 flex flex-wrap items-center md:justify-end gap-2 pt-1 md:pt-0">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-line-strong hover:border-ink bg-paper text-xs font-medium text-ink transition-colors"
                    >
                      <Eye size={13} className="text-terracotta" />
                      Preview
                    </button>

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-mono text-terracotta hover:bg-terracotta-soft transition-colors"
                        title="Verify online credential"
                      >
                        Verify <ArrowUpRight size={12} />
                      </a>
                    )}

                    <a
                      href={encodedUrl}
                      download
                      className="w-8 h-8 rounded-md border border-line hover:border-line-strong bg-paper flex items-center justify-center text-ink-secondary hover:text-ink transition-colors"
                      title="Download PDF"
                      aria-label={`Download ${cert.title}`}
                    >
                      <Download size={14} />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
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
              {/* Modal Header */}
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

              {/* Embedded PDF */}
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
