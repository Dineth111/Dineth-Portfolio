'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ReadingBar, EDITORIAL_EASE } from '@/components/MotionPrimitives';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = ['home', 'about', 'projects', 'experience', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const { navigation, personal } = portfolioData;

  return (
    <>
      <ReadingBar />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-paper/92 backdrop-blur-md border-b border-line shadow-[0_2px_16px_rgba(0,0,0,0.04)]'
            : 'bg-paper/75 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <a
            href="#home"
            className="font-serif text-xl sm:text-[22px] tracking-tight text-ink hover:text-terracotta transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded"
            aria-label="Dineth Sanjula — Back to top"
          >
            Dineth Sanjula
          </a>

          {/* Desktop Nav (Home · About · Work · Experience · Certifications · Contact) */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Main Navigation">
            {navigation.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-[13px] font-medium transition-colors relative py-1.5 ${
                    isActive ? 'text-terracotta' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-terracotta"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-line hover:border-line-strong text-[13px] font-medium text-ink-secondary hover:text-ink bg-surface/60 hover:bg-surface transition-colors"
            >
              Résumé
              <ArrowUpRight size={14} className="text-terracotta" />
            </a>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-9 h-9 rounded-md border border-line bg-surface/60 flex items-center justify-center text-ink-secondary hover:text-ink transition-colors"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="md:hidden fixed inset-0 top-16 z-40 bg-paper px-6 py-8 flex flex-col justify-between border-t border-line overflow-y-auto"
            >
              <nav className="flex flex-col divide-y divide-line" aria-label="Mobile Navigation">
                {navigation.map((link, idx) => {
                  const sectionId = link.href.replace('#', '');
                  const isActive = activeSection === sectionId;

                  return (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05, ease: EDITORIAL_EASE }}
                      className={`py-4 font-serif text-3xl flex items-center justify-between transition-colors ${
                        isActive ? 'text-terracotta' : 'text-ink hover:text-terracotta'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight size={18} className="text-ink-muted" />
                    </motion.a>
                  );
                })}
              </nav>

              <div className="pt-8 border-t border-line space-y-4">
                <div className="flex items-center gap-2.5">
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-surface hover:bg-terracotta border border-line hover:border-terracotta flex items-center justify-center text-ink-secondary hover:text-white transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={17} />
                  </a>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-surface hover:bg-terracotta border border-line hover:border-terracotta flex items-center justify-center text-ink-secondary hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={17} />
                  </a>
                  <a
                    href={personal.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-surface hover:bg-terracotta border border-line hover:border-terracotta flex items-center justify-center text-ink-secondary hover:text-white transition-colors"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle size={17} />
                  </a>
                  <a
                    href={`mailto:${personal.email}`}
                    className="w-10 h-10 rounded-xl bg-surface hover:bg-terracotta border border-line hover:border-terracotta flex items-center justify-center text-ink-secondary hover:text-white transition-colors"
                    aria-label="Email"
                  >
                    <Mail size={17} />
                  </a>
                </div>
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:underline"
                >
                  Download Résumé (PDF) <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
