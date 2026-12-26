import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock, ExternalLink, Github } from 'lucide-react';
import { portfolioConfig } from '@/src/data/portfolio';
import type { ProjectItem } from '@/src/types/portfolio';
import { SectionHeader } from '@/src/components/SectionHeader';
import { AirlineAnalyticsPreview } from '@/src/components/AirlineAnalyticsPreview';
import { AirlineDatabasePreview } from '@/src/components/AirlineDatabasePreview';
import { ProjectModal } from '@/src/components/ProjectModal';

type ProjectFilter = 'all' | 'analytics' | 'database';

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    filter === 'all'
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((p) => p.filterKey === filter);

  return (
    <section id="projects" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="03"
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Applied data analytics and relational database systems designed with clean architecture and verifiable technical execution."
          />

          {/* Interactive Category Filter */}
          <div className="mb-12 inline-flex w-fit items-center gap-1 rounded-xl border border-zinc-800 bg-[#111115] p-1">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'analytics', label: 'Data Analytics / Python' },
              { id: 'database', label: 'Databases & SQL' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as ProjectFilter)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111115] p-6 transition-colors hover:border-zinc-700"
            >
              <div>
                {/* Clean unboxed category kicker + technology list */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-blue-400">{project.category}</span>
                  <span className="font-mono text-zinc-500 tabular-nums">
                    Project 0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-50">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                {/* Interactive Visual Preview */}
                <div className="mt-5">
                  {project.visualType === 'airline-analytics' ? (
                    <AirlineAnalyticsPreview compact />
                  ) : (
                    <AirlineDatabasePreview compact />
                  )}
                </div>

                {/* Key Highlights */}
                <div className="mt-5 border-t border-zinc-800/80 pt-4">
                  <div className="text-xs font-medium text-zinc-400">
                    Project Highlights
                  </div>
                  <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {project.contributions.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 bg-blue-400"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Unboxed Technology Stack */}
                <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-zinc-800/80 pt-4 font-mono text-xs text-zinc-400">
                  {project.technologies.map((tech, tIdx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      <span className="text-zinc-200">{tech}</span>
                      {tIdx < project.technologies.length - 1 && (
                        <span aria-hidden="true" className="text-zinc-700">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Action Bar */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>View on GitHub</span>
                      <ExternalLink className="h-3 w-3 text-zinc-600" />
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-800/90 bg-zinc-900/50 px-3.5 py-2 text-xs font-medium text-zinc-500 whitespace-nowrap shrink-0">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Repo Coming Soon</span>
                    </span>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-800 whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
