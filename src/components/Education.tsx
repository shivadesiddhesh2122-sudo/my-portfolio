import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { portfolioConfig } from '@/src/data/portfolio';
import { SectionHeader } from '@/src/components/SectionHeader';

export function Education() {
  const shouldReduceMotion = useReducedMotion();

  const hasExp = portfolioConfig.experience.length > 0;

  return (
    <section
      id="education"
      className={`border-b border-zinc-800/80 py-20 sm:py-24 ${
        hasExp ? '' : 'bg-[#0b0b0e]'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={hasExp ? '05' : '04'}
          eyebrow="Academics"
          title="Education"
          description="Academic foundation in Computer Engineering covering software design, database management, algorithms, and systems engineering."
        />

        <div className="relative space-y-6 before:absolute before:left-6 before:top-4 before:hidden before:h-[calc(100%-2rem)] before:w-px before:bg-zinc-800 sm:before:block">
          {portfolioConfig.education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col gap-4 sm:pl-16"
            >
              {/* Timeline marker */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute left-0 top-6 h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-[#111115] text-blue-400"
              >
                <GraduationCap className="h-5 w-5" />
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-[#111115] p-6 transition-colors hover:border-zinc-700">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-blue-400">
                      <GraduationCap className="h-3.5 w-3.5 sm:hidden" />
                      <span>{edu.level}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-zinc-50 sm:text-xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">{edu.institution}</p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 tabular-nums shrink-0">
                    <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                    <span>{edu.duration}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
