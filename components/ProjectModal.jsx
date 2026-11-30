'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ArrowRight } from 'lucide-react';
import { ProjectPreview } from '@/components/ProjectPreview';
import { EDITORIAL_EASE } from '@/components/MotionPrimitives';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-xl bg-paper border border-line shadow-2xl overflow-hidden my-8"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-line flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-ink-muted">
                  {project.category} · {project.year}
                </div>
                <h2
                  id="project-modal-title"
                  className="font-serif text-2xl sm:text-3xl text-ink truncate"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-md border border-line hover:border-line-strong bg-surface/70 flex items-center justify-center text-ink-secondary hover:text-ink transition-colors shrink-0"
                aria-label="Close project overview"
              >
                <X size={17} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              <div className="group">
                <ProjectPreview project={project} compact />
              </div>

              <div className="space-y-2">
                <h3 className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                  Overview
                </h3>
                <p className="text-sm text-ink-secondary leading-[1.7]">
                  {project.longDescription || project.description}
                </p>
              </div>

              {project.highlights?.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                    Key Details
                  </h3>
                  <ul className="space-y-2 text-sm text-ink-secondary">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-terracotta font-mono text-xs mt-1">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded text-[11px] font-mono text-ink-secondary bg-surface border border-line"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-line bg-surface/50 flex flex-wrap items-center justify-between gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-ink text-paper hover:bg-terracotta hover:text-white text-xs font-medium transition-colors"
              >
                View on GitHub <ArrowUpRight size={14} />
              </a>

              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-terracotta transition-colors"
              >
                Open full case study <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
