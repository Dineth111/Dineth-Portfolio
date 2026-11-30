'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolio';

export function About() {
  const { personal } = portfolioData;

  const facts = [
    { label: 'Recent Role', value: `${personal.currentRole}, AASL IT Division` },
    { label: 'Education', value: `${personal.educationDegree} · ${personal.educationInstitution}` },
    { label: 'Location', value: personal.location },
    { label: 'Focus', value: 'Web, Cross-Platform Mobile & AI Tools' },
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t border-line"
      aria-label="About Dineth Sanjula"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-2">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
              02 / About
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-ink leading-tight">
              Engineering with <span className="italic text-terracotta">structure</span> and care.
            </h2>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4 text-[15px] sm:text-base text-ink-secondary leading-[1.75]">
              <p>{personal.bio}</p>
              <p>{personal.bioSecondary}</p>
            </div>

            {/* Clean Hairline Facts Grid */}
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-line">
              {facts.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-ink leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
