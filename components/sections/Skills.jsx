'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { Reveal, EDITORIAL_EASE } from '@/components/MotionPrimitives';

export function Skills() {
  const { capabilityGroups = [] } = portfolioData;

  return (
    <section
      id="skills"
      className="py-18 sm:py-24 px-5 sm:px-8 border-t border-line bg-surface/45"
      aria-label="Core Technical Skills"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
              Core Skills
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-ink">
              Tools I ship with <span className="italic text-terracotta">every day</span>.
            </h2>
          </div>
          <p className="text-sm text-ink-secondary max-w-sm">
            From MERN ERP modules and mobile apps to cloud infrastructure and technical specifications.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
          {capabilityGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EDITORIAL_EASE }}
              whileHover={{ y: -5 }}
              className="p-5 rounded-xl border border-line bg-paper hover:border-terracotta/40 transition-colors shadow-sm hover:shadow-lg space-y-4"
            >
              <div className="flex items-center justify-between pb-2.5 border-b border-line">
                <h3 className="text-xs font-mono uppercase tracking-wider text-ink font-medium">
                  {group.title}
                </h3>
                <span className="text-[11px] font-mono text-terracotta">
                  0{idx + 1}
                </span>
              </div>

              <ul className="space-y-3.5">
                {group.items.map((item) => (
                  <li key={item.name} className="space-y-0.5">
                    <div className="text-sm font-semibold text-ink">{item.name}</div>
                    <p className="text-xs text-ink-secondary leading-relaxed">{item.note}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
