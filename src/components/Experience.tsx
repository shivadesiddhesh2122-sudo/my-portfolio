import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, Check, Globe } from 'lucide-react';
import { portfolioConfig } from '@/src/data/portfolio';
import { SectionHeader } from '@/src/components/SectionHeader';

export function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="border-b border-zinc-800/80 bg-[#0b0b0e] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Career"
          title="Professional Experience"
        />

        <div className="space-y-6">
          {portfolioConfig.experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl border border-zinc-800/90 bg-[#111115] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 md:flex-row md:items-start">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-blue-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-zinc-50 sm:text-2xl">
                      {exp.position}
                    </h3>
                    <div className="mt-1 text-base font-medium text-blue-400">
                      {exp.company}
                    </div>
                  </div>
                </div>

                {/* Clean unboxed metadata */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Calendar className="h-4 w-4 text-zinc-500" />
                    <span>{exp.date}</span>
                  </span>
                  <span aria-hidden="true" className="text-zinc-700">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="h-4 w-4 text-zinc-500" />
                    <span>{exp.workMode}</span>
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="text-xs font-medium text-zinc-500">Summary</div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {exp.description}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <div className="text-xs font-medium text-zinc-500">
                    Key Responsibilities
                  </div>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                      >
                        <Check className="mt-1 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
