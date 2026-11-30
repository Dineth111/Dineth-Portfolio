'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolio';

export function Skills() {
  const { capabilityGroups = [] } = portfolioData;

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 px-5 sm:px-8 border-t border-line bg-surface/40"
      aria-label="Technical Capabilities"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
              Technical Stack
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-ink">
              Tools I reach for <span className="italic text-terracotta">daily</span>.
            </h2>
          </div>
          <p className="text-sm text-ink-secondary max-w-sm">
            Technologies used across shipped mobile apps, full-stack web systems, and university / enterprise work.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
          {capabilityGroups.map((group) => (
            <div key={group.title} className="space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-ink pb-2.5 border-b border-line-strong">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.items.map((item) => (
                  <li key={item.name} className="space-y-1">
                    <div className="text-sm font-semibold text-ink">{item.name}</div>
                    <p className="text-xs text-ink-secondary leading-relaxed">{item.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
