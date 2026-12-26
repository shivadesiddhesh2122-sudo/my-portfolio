import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { portfolioConfig } from '@/src/data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="bg-[#09090b] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-zinc-200">
            Designed &amp; Developed by Siddhesh Shivade.
          </p>
          <p className="mt-1 text-xs text-zinc-500 tabular-nums">
            &copy; {currentYear} {portfolioConfig.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={portfolioConfig.social.githubUrl || '#github'}
            target={portfolioConfig.social.githubUrl ? '_blank' : undefined}
            rel={portfolioConfig.social.githubUrl ? 'noopener noreferrer' : undefined}
            aria-label="GitHub"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <span aria-hidden="true" className="text-zinc-700">·</span>
          <a
            href={portfolioConfig.social.linkedinUrl || '#linkedin'}
            target={portfolioConfig.social.linkedinUrl ? '_blank' : undefined}
            rel={portfolioConfig.social.linkedinUrl ? 'noopener noreferrer' : undefined}
            aria-label="LinkedIn"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <span aria-hidden="true" className="text-zinc-700">·</span>
          <a
            href="#contact"
            aria-label="Contact"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="ml-2 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white whitespace-nowrap shrink-0"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
