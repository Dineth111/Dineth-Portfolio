'use client';

import React from 'react';
import { Download } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export function Experience() {
  const { experiences, personal } = portfolioData;

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t border-line"
      aria-label="Experience and Education"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-2">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
              03 / Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-tight text-ink leading-tight">
              Career &amp; <span className="italic text-terracotta">education</span>.
            </h2>
          </div>

          <a
            href={personal.resumeUrl}
            download="Dineth_Sanjula_CV.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-line-strong hover:border-ink text-xs font-mono text-ink bg-surface/50 hover:bg-surface transition-colors self-start sm:self-auto"
          >
            <Download size={14} className="text-terracotta" />
            Download full CV (PDF)
          </a>
        </div>

        {/* Hairline CV Ledger */}
        <div className="border-t border-line divide-y divide-line">
          {experiences.map((exp, idx) => (
            <article
              key={idx}
              className="py-8 sm:py-10 grid lg:grid-cols-12 gap-4 lg:gap-10 items-start"
            >
              {/* Date & Type */}
              <div className="lg:col-span-3 space-y-1">
                <div className="text-xs font-mono text-ink font-medium">{exp.period}</div>
                <div className="text-[11px] font-mono text-ink-muted">{exp.type}</div>
              </div>

              {/* Details */}
              <div className="lg:col-span-9 space-y-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-ink tracking-tight">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-terracotta font-medium mt-0.5">{exp.company}</p>
                </div>

                <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.7]">
                  {exp.details}
                </p>

                <ul className="space-y-2 text-sm text-ink-secondary leading-relaxed">
                  {exp.achievements.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-terracotta font-mono text-xs mt-1 shrink-0">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded text-[11px] font-mono text-ink-muted bg-surface border border-line"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
