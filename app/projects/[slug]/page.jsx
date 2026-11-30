import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { ProjectPreview } from '@/components/ProjectPreview';

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }) {
  const project = portfolioData.projects.find((p) => p.slug === params.slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} — Dineth Sanjula`,
      description: project.description,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: project.title }],
    },
  };
}

export default function ProjectDetailPage({ params }) {
  const index = portfolioData.projects.findIndex((p) => p.slug === params.slug);

  if (index === -1) {
    notFound();
  }

  const project = portfolioData.projects[index];
  const nextProject = portfolioData.projects[(index + 1) % portfolioData.projects.length];

  return (
    <main className="min-h-screen bg-paper text-ink py-14 sm:py-20 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Back Nav */}
        <div className="flex items-center justify-between border-b border-line pb-5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-ink-secondary hover:text-terracotta transition-colors"
          >
            <ArrowLeft size={14} /> Back to work
          </Link>
          <span className="text-xs font-mono text-ink-muted">
            {project.category} · {project.year}
          </span>
        </div>

        {/* Article Header */}
        <header className="space-y-5">
          <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06] tracking-tight text-ink">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-ink-secondary leading-[1.7]">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-ink text-paper hover:bg-terracotta hover:text-white text-sm font-medium transition-colors"
            >
              View repository <ArrowUpRight size={15} />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-line-strong hover:border-ink text-ink text-sm font-medium transition-colors"
              >
                Live demo <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </header>

        {/* Metadata Strip */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-5 border-y border-line">
          <div>
            <dt className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">Year</dt>
            <dd className="text-sm font-medium text-ink mt-1">{project.year}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">Role</dt>
            <dd className="text-sm font-medium text-ink mt-1">{project.role || 'Developer'}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">Category</dt>
            <dd className="text-sm font-medium text-ink mt-1">{project.category}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">Author</dt>
            <dd className="text-sm font-medium text-ink mt-1">{portfolioData.personal.name}</dd>
          </div>
        </dl>

        {/* Bespoke Preview */}
        <ProjectPreview project={project} />

        {/* Overview Prose */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl text-ink">Overview &amp; architecture</h2>
          <p className="text-[15px] sm:text-base text-ink-secondary leading-[1.8]">
            {project.longDescription || project.description}
          </p>
        </section>

        {/* Key Capabilities */}
        {project.highlights?.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-line">
            <h2 className="font-serif text-2xl sm:text-3xl text-ink">What was built</h2>
            <ul className="space-y-3 text-[15px] text-ink-secondary leading-relaxed">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-terracotta mt-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Tech Stack */}
        <section className="space-y-3 pt-4 border-t border-line">
          <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted">
            Technologies used
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded text-xs font-mono text-ink-secondary bg-surface border border-line"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Next Project Link */}
        <footer className="pt-8 border-t border-line flex items-center justify-between gap-4">
          <Link
            href="/#contact"
            className="text-xs font-mono text-ink-secondary hover:text-terracotta transition-colors"
          >
            Discuss a project →
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-terracotta transition-colors"
          >
            Next: {nextProject.title} <ArrowRight size={15} />
          </Link>
        </footer>
      </div>
    </main>
  );
}
