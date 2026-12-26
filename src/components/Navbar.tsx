import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { portfolioConfig } from '@/src/data/portfolio';

const ALL_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

const NAV_ITEMS = ALL_NAV_ITEMS.filter(
  (item) => item.id !== 'experience' || portfolioConfig.experience.length > 0
);

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
      setActiveSection(id);
    }
  };

  const githubHref = portfolioConfig.social.githubUrl || '#github';
  const githubExternal = Boolean(portfolioConfig.social.githubUrl);
  const linkedinHref = portfolioConfig.social.linkedinUrl || '#linkedin';
  const linkedinExternal = Boolean(portfolioConfig.social.linkedinUrl);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-[#09090b]/60 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg font-bold tracking-tight text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          {portfolioConfig.brandLogo}
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded ${
                  isActive ? 'text-zinc-50' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-blue-500"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Social Icons + Primary Contact Action + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:flex items-center gap-1">
            <a
              href={githubHref}
              target={githubExternal ? '_blank' : undefined}
              rel={githubExternal ? 'noopener noreferrer' : undefined}
              aria-label="GitHub Profile"
              onClick={
                !githubExternal
                  ? (e) => {
                      e.preventDefault();
                      handleNavClick('github');
                    }
                  : undefined
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-800/70 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={linkedinHref}
              target={linkedinExternal ? '_blank' : undefined}
              rel={linkedinExternal ? 'noopener noreferrer' : undefined}
              aria-label="LinkedIn Profile"
              onClick={
                !linkedinExternal
                  ? (e) => {
                      e.preventDefault();
                      handleNavClick('linkedin');
                    }
                  : undefined
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-800/70 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Hire Me</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-zinc-800 bg-[#0c0c0f] px-4 pb-5 pt-2 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-600/15 text-blue-400'
                        : 'text-zinc-300 hover:bg-zinc-800/70 hover:text-zinc-50'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center justify-between border-t border-zinc-800/80 pt-3">
              <div className="flex items-center gap-2">
                <a
                  href={githubHref}
                  target={githubExternal ? '_blank' : undefined}
                  rel={githubExternal ? 'noopener noreferrer' : undefined}
                  onClick={
                    !githubExternal
                      ? (e) => {
                          e.preventDefault();
                          handleNavClick('github');
                        }
                      : undefined
                  }
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-800 px-3 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={linkedinHref}
                  target={linkedinExternal ? '_blank' : undefined}
                  rel={linkedinExternal ? 'noopener noreferrer' : undefined}
                  onClick={
                    !linkedinExternal
                      ? (e) => {
                          e.preventDefault();
                          handleNavClick('linkedin');
                        }
                      : undefined
                  }
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-800 px-3 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
