'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, Mail, Phone } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal, EDITORIAL_EASE } from '@/components/MotionPrimitives';

export function Experience() {
  const { experiences = [], education = [], references = [], personal } = portfolioData;
  const reduce = useReducedMotion();

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t border-line"
      aria-label="Experience, Education, and References"
    >
      <div className="max-w-5xl mx-auto space-y-16 sm:space-y-20">
        {/* Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-2">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
              03 / Experience &amp; Education
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-tight text-ink leading-tight">
              Industry roles &amp; <span className="italic text-terracotta">academic path</span>.
            </h2>
          </div>

          <motion.a
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            href={personal.resumeUrl}
            download="Dineth_Sanjula_CV.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-line-strong hover:border-ink text-xs font-mono text-ink bg-surface/60 hover:bg-surface transition-colors self-start sm:self-auto"
          >
            <Download size={14} className="text-terracotta" />
            Download full CV (PDF)
          </motion.a>
        </Reveal>

        {/* Professional Experience */}
        <div className="border-t border-line divide-y divide-line">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.title + exp.company} delay={idx * 0.06}>
              <article className="py-8 sm:py-10 grid lg:grid-cols-12 gap-4 lg:gap-10 items-start">
                {/* Date & Location */}
                <div className="lg:col-span-3 space-y-1">
                  <div className="text-xs font-mono text-ink font-medium">{exp.period}</div>
                  <div className="text-[11px] font-mono text-terracotta">{exp.type}</div>
                  {exp.location && (
                    <div className="text-[11px] font-mono text-ink-muted">{exp.location}</div>
                  )}
                </div>

                {/* Role & Contributions */}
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
            </Reveal>
          ))}
        </div>

        {/* Education Grid */}
        {education.length > 0 && (
          <div className="space-y-6 pt-4">
            <Reveal>
              <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
                Education
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-ink mt-1">
                Academic qualifications
              </h3>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-5">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                  whileHover={reduce ? undefined : { y: -3 }}
                  className="p-5 rounded-xl border border-line bg-surface/40 hover:bg-elevated hover:border-line-strong transition-colors space-y-2.5"
                >
                  <div className="text-[11px] font-mono text-terracotta">{edu.period}</div>
                  <h4 className="text-[15px] font-semibold text-ink leading-snug">{edu.degree}</h4>
                  <div className="text-xs font-medium text-ink-secondary">{edu.institution}</div>
                  <p className="text-xs text-ink-muted leading-relaxed">{edu.summary}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Professional References from CV */}
        {references.length > 0 && (
          <div className="space-y-6 pt-4 border-t border-line">
            <Reveal className="pt-4">
              <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
                Referees
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-ink mt-1">
                Professional references
              </h3>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-5">
              {references.map((ref, idx) => (
                <motion.div
                  key={ref.name}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                  className="p-5 rounded-xl border border-line bg-elevated/60 space-y-3"
                >
                  <div>
                    <h4 className="text-base font-semibold text-ink">{ref.name}</h4>
                    <p className="text-xs text-terracotta font-medium mt-0.5">{ref.role}</p>
                    <p className="text-xs text-ink-secondary">{ref.organization}</p>
                  </div>

                  <div className="pt-3 border-t border-line flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-mono text-ink-muted">
                    <a
                      href={`mailto:${ref.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-terracotta transition-colors"
                    >
                      <Mail size={12} /> {ref.email}
                    </a>
                    <a
                      href={`tel:${ref.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 hover:text-terracotta transition-colors"
                    >
                      <Phone size={12} /> {ref.phone}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
