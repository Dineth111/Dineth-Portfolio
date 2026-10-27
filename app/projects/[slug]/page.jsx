import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Github, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }) {
  const project = portfolioData.projects.find((p) => p.slug === params.slug);

  if (!project) {
    return {
      title: 'Project Not Found | Dineth Sanjula',
    };
  }

  return {
    title: `${project.title} | Dineth Sanjula Portfolio`,
    description: project.description,
    openGraph: {
      title: `${project.title} - Built by Dineth Sanjula`,
      description: project.description,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Dineth Sanjula`,
      description: project.description,
      images: [project.image],
    },
  };
}

export default function ProjectDetailPage({ params }) {
  const project = portfolioData.projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 py-16 px-4 sm:px-8 transition-colors">
      <div className="max-w-5xl mx-auto">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors bg-white dark:bg-white/5 px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 shadow-sm"
          >
            <ArrowLeft size={16} /> Back to All Projects
          </Link>
        </div>

        {/* Hero Section */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
              {project.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-slate-950 dark:text-white mb-6">
            {project.title}
          </h1>

          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 font-light leading-relaxed max-w-3xl">
            {project.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-6">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white dark:bg-white dark:text-black hover:bg-emerald-600 dark:hover:bg-emerald-400 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg"
            >
              <Github size={16} /> View GitHub Repository
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg"
              >
                <ExternalLink size={16} /> Live Application
              </a>
            )}
          </div>
        </header>

        {/* Main Media Showcase */}
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl mb-12 bg-slate-200 dark:bg-slate-900">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1000px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60" />
        </div>

        {/* Technical Deep Dive Grid */}
        <div className="grid md:grid-cols-12 gap-8 items-start mb-16">
          <div className="md:col-span-8 space-y-8">
            {/* Detailed Description */}
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-white/[0.02]">
              <h2 className="text-sm font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-4 flex items-center gap-2">
                <Layers size={16} /> Technical Architecture & Overview
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-light leading-relaxed whitespace-pre-line">
                {project.longDescription || project.description}
              </p>
            </div>

            {/* Key Engineering Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-white/[0.02]">
                <h2 className="text-sm font-black uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-4">
                  Key Features & Capabilities
                </h2>
                <div className="space-y-3">
                  {project.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Meta & Tech Specs */}
          <div className="md:col-span-4 space-y-6">
            <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-white/[0.02] space-y-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">
                  Category
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{project.category}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">
                  Developer
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{portfolioData.personal.name}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-2">
                  Technologies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Inquire about similar project CTA */}
            <div className="glass-card p-6 rounded-3xl border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/20 text-center space-y-3">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">
                Interested in a similar build?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-light">
                Let&apos;s discuss architecture, scope, and technical implementation.
              </p>
              <Link
                href="/#contact"
                className="inline-block w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                Reach Out &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
