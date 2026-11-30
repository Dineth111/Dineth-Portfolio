'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10 px-5 sm:px-8 border-t border-line bg-paper text-ink-muted">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono">
        <div>
          © {new Date().getFullYear()} {personal.fullName}. Built with Next.js.
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-terracotta transition-colors"
          >
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-terracotta transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="hover:text-terracotta transition-colors"
          >
            Email
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-ink hover:text-terracotta transition-colors"
          >
            Top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
