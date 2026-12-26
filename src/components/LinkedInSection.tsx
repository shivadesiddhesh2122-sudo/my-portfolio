import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Linkedin } from 'lucide-react';
import { portfolioConfig } from '@/src/data/portfolio';

export function LinkedInSection() {
  const [showNotice, setShowNotice] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const hasLinkedIn = Boolean(portfolioConfig.social.linkedinUrl.trim());

  const hasExp = portfolioConfig.experience.length > 0;

  return (
    <section
      id="linkedin"
      className={`border-b border-zinc-800/80 py-16 sm:py-20 ${
        hasExp ? '' : 'bg-[#0b0b0e]'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 rounded-2xl border border-zinc-800/90 bg-[#111115] p-6 sm:p-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-400">
              <Linkedin className="h-4 w-4" />
              <span>Professional Network</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl [text-wrap:balance]">
              Let&apos;s Connect Professionally.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Interested in discussing technology, data analytics, software development, and career opportunities? Let&apos;s connect.
            </p>
            {showNotice && !hasLinkedIn && (
              <p className="mt-3 text-xs text-zinc-400">
                LinkedIn profile link will be added soon. In the meantime, you can reach out via the{' '}
                <a
                  href="#contact"
                  className="text-blue-400 underline underline-offset-4 hover:text-blue-300"
                >
                  contact form
                </a>
                .
              </p>
            )}
          </div>

          <div className="shrink-0">
            {hasLinkedIn ? (
              <a
                href={portfolioConfig.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Linkedin className="h-4 w-4" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setShowNotice((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Linkedin className="h-4 w-4 text-blue-400" />
                <span>Connect on LinkedIn</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
