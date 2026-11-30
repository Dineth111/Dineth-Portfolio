'use client';

import React from 'react';
import Image from 'next/image';

export function ProjectPreview({ project, compact = false }) {
  if (project.screenshot) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-surface">
        <Image
          src={project.screenshot}
          alt={project.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 560px"
        />
      </div>
    );
  }

  const preview = project.preview;

  return (
    <div
      className={`w-full rounded-lg border border-line bg-surface overflow-hidden flex flex-col justify-between ${
        compact ? 'min-h-[210px]' : 'min-h-[250px] sm:min-h-[270px]'
      }`}
    >
      {/* Window / Spec Header Bar */}
      <div className="px-4 py-2.5 border-b border-line bg-elevated/60 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-line-strong" />
          <span className="w-2 h-2 rounded-full bg-line-strong" />
          <span className="w-2 h-2 rounded-full bg-line-strong" />
        </div>
        <span className="text-[11px] font-mono text-ink-muted truncate">
          {preview?.label || `Dineth111/${project.repoName || project.slug}`}
        </span>
        <span className="text-[10px] font-mono text-ink-muted">{project.year}</span>
      </div>

      {/* Body based on project type */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-center">
        {preview?.kind === 'terminal' && (
          <div className="rounded-md bg-[#161614] text-[#E6E3DC] p-3.5 sm:p-4 font-mono text-[11px] sm:text-xs space-y-1.5 leading-relaxed border border-line/40">
            {preview.lines.map((line, i) => (
              <div
                key={i}
                className={
                  line.startsWith('$')
                    ? 'text-[#EA580C]'
                    : line.startsWith('voice>')
                    ? 'text-[#FAF9F6] font-medium'
                    : 'text-[#A8A29E]'
                }
              >
                {line}
              </div>
            ))}
          </div>
        )}

        {preview?.kind === 'mobile-prices' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-ink-muted pb-1 border-b border-line">
              <span>Commodity</span>
              <span>Wholesale / 7d</span>
            </div>
            {preview.rows.map((row) => (
              <div
                key={row.item}
                className="flex items-center justify-between py-2 px-3 rounded bg-elevated border border-line text-xs"
              >
                <span className="font-medium text-ink">{row.item}</span>
                <div className="flex items-center gap-2.5 font-mono">
                  <span className="text-ink-secondary">{row.price}</span>
                  <span
                    className={`text-[11px] font-medium ${
                      row.delta.startsWith('+') ? 'text-terracotta' : 'text-ink-muted'
                    }`}
                  >
                    {row.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {preview?.kind === 'chat-commerce' && (
          <div className="space-y-3 text-xs">
            <div className="ml-6 p-3 rounded-md bg-elevated border border-line text-ink">
              <span className="block text-[10px] font-mono text-ink-muted mb-1">Shopper</span>
              {preview.prompt}
            </div>
            <div className="mr-4 p-3 rounded-md bg-terracotta-soft border border-terracotta/25 text-ink">
              <span className="block text-[10px] font-mono text-terracotta mb-1">
                Claude Stylist
              </span>
              {preview.reply}
            </div>
          </div>
        )}

        {preview?.kind === 'modules' && (
          <div className="grid grid-cols-2 gap-2.5">
            {preview.modules.map((mod) => (
              <div
                key={mod.name}
                className="p-3 rounded bg-elevated border border-line space-y-0.5"
              >
                <div className="text-xs font-semibold text-ink">{mod.name}</div>
                <div className="text-[11px] text-ink-secondary leading-snug">{mod.detail}</div>
              </div>
            ))}
          </div>
        )}

        {!preview && (
          <div className="space-y-3">
            <div className="text-xs font-mono text-terracotta">{project.category}</div>
            <div className="font-serif text-2xl sm:text-3xl text-ink leading-tight">
              {project.title}
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed line-clamp-3">
              {project.description}
            </p>
          </div>
        )}
      </div>

      {/* Footer Meta Bar */}
      <div className="px-4 py-2 border-t border-line bg-elevated/40 flex items-center justify-between text-[11px] font-mono text-ink-muted">
        <span className="truncate">{preview?.meta || project.tags.join(' · ')}</span>
        <span className="shrink-0 ml-2">{project.category}</span>
      </div>
    </div>
  );
}
