import { motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  Briefcase,
  Code2,
  Cpu,
  GraduationCap,
  Lightbulb,
} from 'lucide-react';
import { portfolioConfig } from '@/src/data/portfolio';
import { SectionHeader } from '@/src/components/SectionHeader';

const HIGHLIGHT_ICONS = [
  GraduationCap,
  Briefcase,
  Code2,
  BarChart3,
  Cpu,
  Lightbulb,
];

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Background"
          title="About Me"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Narrative Bio */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 lg:col-span-5"
          >
            {portfolioConfig.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`leading-relaxed ${
                  index === 0 ? 'text-lg font-medium text-zinc-100' : 'text-base text-zinc-400'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Structured Highlights Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {portfolioConfig.about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-xl border border-zinc-800/90 bg-[#111115] p-5 transition-colors hover:border-zinc-700"
                >
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
