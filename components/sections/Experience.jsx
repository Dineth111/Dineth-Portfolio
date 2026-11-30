'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Mail,
  Phone,
  Briefcase,
  Layers,
  GraduationCap,
  MapPin,
  CheckCircle2,
  UserCheck,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal, EDITORIAL_EASE } from '@/components/MotionPrimitives';
import { MagneticButton } from '@/components/MagneticButton';

export function Experience() {
  const { experiences = [], education = [], references = [], personal } = portfolioData;

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t border-line bg-surface/35"
      aria-label="Experience, Education, and References"
    >
      <div className="max-w-5xl mx-auto space-y-20">
        {/* Top Section: Sticky Left Intro + Animated Vertical Career Timeline */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Column */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider block">
              03 / Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-tight text-ink leading-[1.08]">
              Industry roles &amp; <span className="italic text-terracotta">track record</span>.
            </h2>
            <p className="text-sm text-ink-secondary leading-[1.7]">
              Hands-on software engineering on production MERN ERP systems at Raxwo Pvt Ltd, paired with IT project coordination at Airport &amp; Aviation Services (Sri Lanka).
            </p>
            <div className="pt-2">
              <MagneticButton
                href={personal.resumeUrl}
                download="Dineth_Sanjula_CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-ink text-paper hover:bg-terracotta hover:text-white text-xs font-mono transition-colors shadow-sm"
              >
                <Download size={14} />
                Download full CV (PDF)
              </MagneticButton>
            </div>
          </Reveal>

          {/* Right Column: Animated Vertical Timeline Cards */}
          <div className="lg:col-span-8 relative space-y-6">
            {/* Animated Vertical Rail */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
              style={{ originY: 0 }}
              className="hidden sm:block absolute left-[19px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-terracotta via-line-strong to-transparent"
            />

            {experiences.map((exp, idx) => {
              const isCurrent = idx === 0;
              return (
                <motion.article
                  key={exp.title + exp.company}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.12, ease: EDITORIAL_EASE }}
                  whileHover={{ y: -4 }}
                  className="relative sm:pl-14"
                >
                  {/* Timeline Node Marker */}
                  <div className="hidden sm:flex absolute left-0 top-6 w-10 h-10 rounded-full bg-paper border-2 border-terracotta items-center justify-center shadow-sm z-10">
                    {isCurrent && (
                      <span className="absolute inset-0 rounded-full bg-terracotta/25 animate-ping" />
                    )}
                    {isCurrent ? (
                      <Briefcase size={16} className="text-terracotta relative z-10" />
                    ) : (
                      <Layers size={16} className="text-terracotta relative z-10" />
                    )}
                  </div>

                  {/* Role Card */}
                  <div className="p-6 sm:p-7 rounded-2xl border border-line hover:border-terracotta/40 bg-paper shadow-sm hover:shadow-lg transition-all space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-terracotta-soft text-terracotta border border-terracotta/20 font-medium">
                            {exp.period}
                          </span>
                          <span className="text-[11px] font-mono text-ink-muted uppercase">
                            {exp.type}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-semibold text-ink tracking-tight">
                          {exp.title}
                        </h3>
                        <p className="text-sm text-terracotta font-medium mt-0.5">
                          {exp.company}
                        </p>
                      </div>

                      {exp.location && (
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-ink-muted bg-surface px-2.5 py-1 rounded-md border border-line">
                          <MapPin size={12} className="text-terracotta" />
                          {exp.location}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-ink-secondary leading-[1.7]">{exp.details}</p>

                    <ul className="space-y-2 text-sm text-ink-secondary leading-relaxed">
                      {exp.achievements.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={15}
                            className="text-terracotta shrink-0 mt-1"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-line">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono text-ink-secondary bg-surface border border-line"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Education Section */}
        {education.length > 0 && (
          <div className="space-y-8 pt-12 border-t border-line">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
                  Education
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl text-ink mt-1">
                  Academic qualifications
                </h3>
              </div>
              <span className="text-xs font-mono text-ink-muted">SLIIT · ESOFT Metro Campus</span>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-5">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-2xl border border-line hover:border-terracotta/40 bg-paper shadow-sm hover:shadow-lg transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-lg bg-terracotta-soft border border-terracotta/20 flex items-center justify-center text-terracotta">
                        <GraduationCap size={18} />
                      </div>
                      <span className="text-[11px] font-mono text-terracotta font-medium">
                        {edu.period}
                      </span>
                    </div>

                    <h4 className="text-base font-semibold text-ink leading-snug">
                      {edu.degree}
                    </h4>
                    <div className="text-xs font-medium text-ink-secondary">
                      {edu.institution}
                    </div>
                    <p className="text-xs text-ink-muted leading-relaxed">{edu.summary}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Professional References */}
        {references.length > 0 && (
          <div className="space-y-8 pt-12 border-t border-line">
            <Reveal>
              <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
                Referees
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl text-ink mt-1">
                Professional references
              </h3>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-5">
              {references.map((ref, idx) => (
                <motion.div
                  key={ref.name}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl border border-line hover:border-terracotta/40 bg-paper shadow-sm hover:shadow-lg transition-all space-y-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-surface border border-line flex items-center justify-center text-terracotta shrink-0">
                      <UserCheck size={18} />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-ink">{ref.name}</h4>
                      <p className="text-xs text-terracotta font-medium mt-0.5">{ref.role}</p>
                      <p className="text-xs text-ink-secondary">{ref.organization}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-line flex flex-wrap gap-2 text-xs font-mono">
                    <a
                      href={`mailto:${ref.email}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-surface hover:bg-terracotta-soft text-ink-secondary hover:text-terracotta transition-colors"
                    >
                      <Mail size={12} /> {ref.email}
                    </a>
                    <a
                      href={`tel:${ref.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-surface hover:bg-terracotta-soft text-ink-secondary hover:text-terracotta transition-colors"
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
