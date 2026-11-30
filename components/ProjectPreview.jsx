'use client';

import React from 'react';
import Image from 'next/image';
import { ParallaxImage } from '@/components/MotionPrimitives';

export function ProjectPreview({ project, compact = false, parallax = false }) {
  if (project.screenshot) {
    const imgEl = (
      <Image
        src={project.screenshot}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        sizes="(max-width: 1024px) 100vw, 600px"
        priority={project.slug === 'jarvis-lite'}
      />
    );

    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-line bg-surface shadow-sm group-hover:shadow-xl transition-shadow duration-500 ${
          compact ? 'aspect-[16/9]' : 'aspect-[16/10]'
        }`}
      >
        {parallax ? (
          <ParallaxImage className="w-full h-full" offset={18}>
            {imgEl}
          </ParallaxImage>
        ) : (
          imgEl
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <span className="px-2.5 py-1 rounded bg-paper/90 text-ink text-[11px] font-mono backdrop-blur-sm border border-line/60">
            {project.category} · {project.year}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full rounded-xl border border-line bg-surface overflow-hidden flex flex-col justify-between ${
        compact ? 'min-h-[200px]' : 'min-h-[240px]'
      }`}
    >
      <div className="px-4 py-2.5 border-b border-line bg-elevated/60 flex items-center justify-between text-[11px] font-mono text-ink-muted">
        <span className="truncate">Dineth111/{project.repoName || project.slug}</span>
        <span>{project.year}</span>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-center space-y-2.5">
        <span className="text-xs font-mono text-terracotta">{project.category}</span>
        <div className="font-serif text-2xl sm:text-3xl text-ink leading-tight">
          {project.title}
        </div>
        <p className="text-xs text-ink-secondary leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>
      <div className="px-4 py-2 border-t border-line bg-elevated/40 text-[11px] font-mono text-ink-muted truncate">
        {project.tags.join(' · ')}
      </div>
    </div>
  );
}
