'use client';

import React from 'react';
import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';
import { Reveal, ParallaxImage } from '@/components/MotionPrimitives';

export function About() {
  const { personal } = portfolioData;

  const facts = [
    { label: 'Current Role', value: `${personal.currentRole} · ${personal.currentCompany}` },
    { label: 'Previous Role', value: personal.previousRole },
    { label: 'Education', value: `${personal.educationDegree} · ${personal.educationInstitution}` },
    { label: 'Location', value: personal.location },
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-5 sm:px-8 border-t border-line"
      aria-label="About Dineth Sanjula"
    >
      <div className="max-w-5xl mx-auto space-y-14">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <Reveal className="lg:col-span-4 space-y-2">
            <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
              02 / About
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-ink leading-tight">
              Engineering with <span className="italic text-terracotta">structure</span> and care.
            </h2>
          </Reveal>

          {/* Right Column */}
          <Reveal delay={0.08} className="lg:col-span-8 space-y-8">
            <div className="space-y-4 text-[15px] sm:text-base text-ink-secondary leading-[1.75]">
              <p>{personal.bio}</p>
              <p>{personal.bioSecondary}</p>
            </div>

            {/* Facts Grid */}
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
          </Reveal>
        </div>

        {/* Wide Editorial Workspace Photograph with Scroll Parallax */}
        {personal.workspacePhoto && (
          <Reveal delay={0.1} y={24}>
            <figure className="group">
              <div className="p-2 bg-surface border border-line rounded-2xl shadow-sm">
                <ParallaxImage className="aspect-[16/9] sm:aspect-[21/9] w-full rounded-xl bg-surface" offset={24}>
                  <Image
                    src={personal.workspacePhoto}
                    alt="Software engineering workspace and architecture notes"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 1024px"
                  />
                </ParallaxImage>
              </div>
              <figcaption className="mt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
                <span>Focus: MERN ERP Systems · Cross-Platform Mobile · AI Developer Tools</span>
                <span>Sri Lanka (IST · UTC+5:30)</span>
              </figcaption>
            </figure>
          </Reveal>
        )}
      </div>
    </section>
  );
}
