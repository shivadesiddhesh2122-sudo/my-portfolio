import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BarChart2,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  Terminal,
} from 'lucide-react';
import { portfolioConfig } from '@/src/data/portfolio';
import type { SkillGroupId } from '@/src/types/portfolio';
import { SectionHeader } from '@/src/components/SectionHeader';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  'data-science-libraries': Layers,
  'data-visualization': BarChart2,
  databases: Database,
  'data-handling': FileSpreadsheet,
  'development-tools': Terminal,
  'version-control': GitBranch,
};

export function Skills() {
  const [selectedGroup, setSelectedGroup] = useState<'all' | SkillGroupId>('all');
  const shouldReduceMotion = useReducedMotion();

  const visibleGroups =
    selectedGroup === 'all'
      ? portfolioConfig.skillGroups
      : portfolioConfig.skillGroups.filter((g) => g.id === selectedGroup);

  return (
    <section id="skills" className="border-b border-zinc-800/80 bg-[#0b0b0e] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            eyebrow="Capabilities"
            title="Technical Skills"
            description="Practical toolkit spanning data analysis, business intelligence reporting, relational databases, and software development workflows."
          />

          {/* Interactive Group Filter Controls */}
          <div className="mb-12 inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-zinc-800 bg-[#111115] p-1">
            <button
              type="button"
              onClick={() => setSelectedGroup('all')}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedGroup === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              All Skills
            </button>
            {portfolioConfig.skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroup(group.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedGroup === group.id
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        {/* Two Visual Skill Groups */}
        <div className="space-y-12">
          {visibleGroups.map((group) => {
            const categories = portfolioConfig.skillCategories.filter(
              (cat) => cat.group === group.id
            );

            return (
              <div key={group.id} className="space-y-5">
                <div className="flex flex-col justify-between gap-2 border-b border-zinc-800/80 pb-3 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-xl font-semibold text-zinc-100">
                    {group.label}
                  </h3>
                  <p className="text-sm text-zinc-400">{group.summary}</p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {categories.map((category, idx) => {
                    const Icon = CATEGORY_ICONS[category.id] || Code2;
                    return (
                      <motion.div
                        key={category.id}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                          duration: 0.35,
                          delay: idx * 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#111115] p-6 transition-colors hover:border-zinc-700"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-blue-400">
                                <Icon className="h-4 w-4" />
                              </div>
                              <h4 className="font-display text-base font-semibold text-zinc-100">
                                {category.name}
                              </h4>
                            </div>
                            <span className="font-mono text-xs text-zinc-500 tabular-nums">
                              {category.skills.length}
                            </span>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                            {category.description}
                          </p>
                        </div>

                        {/* Clean Architectural Skill Matrix (No arbitrary percentages or pill clutter) */}
                        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-zinc-800/80 pt-4 sm:grid-cols-2">
                          {category.skills.map((skill) => (
                            <div
                              key={`${category.id}-${skill}`}
                              className="flex items-center gap-2 rounded-md bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-800/80"
                            >
                              <span
                                aria-hidden="true"
                                className="h-1 w-1 shrink-0 bg-blue-400"
                              />
                              <span className="truncate" title={skill}>
                                {skill}
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
