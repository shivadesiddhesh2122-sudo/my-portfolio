import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Database,
  Github,
  Linkedin,
  LineChart,
  Mail,
  Terminal,
} from 'lucide-react';
import { portfolioConfig } from '@/src/data/portfolio';

type VisualLens = 'analytics' | 'engineering';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeLens, setActiveLens] = useState<VisualLens>('analytics');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % portfolioConfig.rotatingRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const githubHref = portfolioConfig.social.githubUrl || '#github';
  const githubExternal = Boolean(portfolioConfig.social.githubUrl);
  const linkedinHref = portfolioConfig.social.linkedinUrl || '#linkedin';
  const linkedinExternal = Boolean(portfolioConfig.social.linkedinUrl);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-800/80 bg-architectural-grid"
    >
      {/* Subtle architectural radial sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[500px] w-[500px] rounded-full bg-blue-600/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Identity & Actions */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Availability kicker (no decorative pulsing dots) */}
              <div className="mb-5 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-blue-400">
                <Briefcase className="h-3.5 w-3.5 shrink-0" />
                <span>{portfolioConfig.availabilityLabel}</span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]">
                {portfolioConfig.headline}
              </h1>

              <p className="mt-4 text-base font-medium text-zinc-200 sm:text-lg">
                {portfolioConfig.subheading}
              </p>

              {/* Animated specialty text */}
              <div className="mt-3 flex h-7 items-center gap-2 text-sm text-zinc-400">
                <span className="font-mono text-xs text-zinc-500">Focus:</span>
                <div className="relative h-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={portfolioConfig.rotatingRoles[roleIndex]}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block font-medium text-blue-400"
                    >
                      {portfolioConfig.rotatingRoles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400">
                {portfolioConfig.heroIntro}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/90 px-5 py-2.5 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <span>Contact Me</span>
                </button>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-zinc-800/80 pt-6 text-sm text-zinc-400">
              <a
                href={githubHref}
                target={githubExternal ? '_blank' : undefined}
                rel={githubExternal ? 'noopener noreferrer' : undefined}
                onClick={
                  !githubExternal
                    ? (e) => {
                        e.preventDefault();
                        scrollTo('github');
                      }
                    : undefined
                }
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
              >
                <Github className="h-4 w-4 text-zinc-500" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-zinc-700">·</span>
              <a
                href={linkedinHref}
                target={linkedinExternal ? '_blank' : undefined}
                rel={linkedinExternal ? 'noopener noreferrer' : undefined}
                onClick={
                  !linkedinExternal
                    ? (e) => {
                        e.preventDefault();
                        scrollTo('linkedin');
                      }
                    : undefined
                }
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
              >
                <Linkedin className="h-4 w-4 text-zinc-500" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-zinc-700">·</span>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
              >
                <Mail className="h-4 w-4 text-zinc-500" />
                <span>{portfolioConfig.contact.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Abstract Technology Illustration (Data Analytics + Software Engineering) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-[#111115]/95 p-5 shadow-2xl">
              {/* Interactive Lens Switcher */}
              <div className="flex items-center justify-between gap-2 border-b border-zinc-800/90 pb-3.5">
                <span className="font-mono text-xs text-zinc-400">
                  {activeLens === 'analytics' ? 'pipeline.eda()' : 'schema.relational()'}
                </span>
                <div className="flex items-center gap-1 rounded-lg bg-zinc-900 p-1">
                  <button
                    type="button"
                    onClick={() => setActiveLens('analytics')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeLens === 'analytics'
                        ? 'bg-zinc-800 text-zinc-50'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <LineChart className="h-3.5 w-3.5 text-blue-400" />
                    <span>Analytics</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveLens('engineering')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeLens === 'engineering'
                        ? 'bg-zinc-800 text-zinc-50'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Database className="h-3.5 w-3.5 text-blue-400" />
                    <span>Systems</span>
                  </button>
                </div>
              </div>

              {/* Abstract Technical Illustration Canvas */}
              <div className="my-5 flex flex-1 items-center justify-center">
                {activeLens === 'analytics' ? (
                  <svg
                    viewBox="0 0 380 240"
                    className="h-full w-full max-h-[250px]"
                    role="img"
                    aria-label="Abstract illustration representing data analytics pipeline and visualization curves"
                  >
                    <defs>
                      <linearGradient id="heroCurveFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Subtle coordinate grid */}
                    {[45, 95, 145, 195].map((y) => (
                      <line
                        key={y}
                        x1="20"
                        y1={y}
                        x2="360"
                        y2={y}
                        stroke="#27272A"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                      />
                    ))}

                    {/* Bar distribution */}
                    {[
                      { x: 42, h: 52 },
                      { x: 78, h: 78 },
                      { x: 114, h: 64 },
                      { x: 150, h: 108 },
                      { x: 186, h: 92 },
                      { x: 222, h: 126 },
                      { x: 258, h: 112 },
                      { x: 294, h: 142 },
                      { x: 330, h: 120 },
                    ].map((bar, idx) => (
                      <motion.rect
                        key={bar.x}
                        x={bar.x - 10}
                        y={200 - bar.h}
                        width="20"
                        height={bar.h}
                        rx="4"
                        fill={idx >= 5 ? '#2563EB' : '#1E293B'}
                        fillOpacity={idx >= 5 ? 0.45 : 0.75}
                        initial={shouldReduceMotion ? false : { scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.45, delay: idx * 0.04 }}
                        style={{ transformOrigin: `${bar.x}px 200px` }}
                      />
                    ))}

                    {/* Smooth analytical trend line */}
                    <path
                      d="M32 168 C 82 146, 118 158, 150 112 C 186 64, 214 96, 258 72 C 296 52, 326 42, 348 48 L348 200 L32 200 Z"
                      fill="url(#heroCurveFill)"
                    />
                    <motion.path
                      d="M32 168 C 82 146, 118 158, 150 112 C 186 64, 214 96, 258 72 C 296 52, 326 42, 348 48"
                      fill="none"
                      stroke="#60A5FA"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={shouldReduceMotion ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    />

                    {/* Key inflection nodes */}
                    {[
                      { cx: 150, cy: 112 },
                      { cx: 258, cy: 72 },
                      { cx: 348, cy: 48 },
                    ].map((pt, i) => (
                      <g key={i}>
                        <circle cx={pt.cx} cy={pt.cy} r="5" fill="#09090B" stroke="#60A5FA" strokeWidth="2" />
                      </g>
                    ))}
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 380 240"
                    className="h-full w-full max-h-[250px]"
                    role="img"
                    aria-label="Abstract illustration representing relational database architecture and software modules"
                  >
                    {/* Connection lines */}
                    <path
                      d="M110 72 L190 120 L270 72 M190 120 L190 185 M110 72 L110 175 L190 185"
                      fill="none"
                      stroke="#3B82F6"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />

                    {/* Node 1: Python / ETL */}
                    <g transform="translate(36, 36)">
                      <rect width="128" height="52" rx="8" fill="#18181B" stroke="#27272A" />
                      <text x="14" y="22" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono">
                        etl_clean.py
                      </text>
                      <text x="14" y="38" fill="#A1A1AA" fontSize="10" fontFamily="DM Sans">
                        Pandas · NumPy
                      </text>
                    </g>

                    {/* Node 2: MySQL Engine */}
                    <g transform="translate(216, 36)">
                      <rect width="128" height="52" rx="8" fill="#18181B" stroke="#27272A" />
                      <text x="14" y="22" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono">
                        mysql_schema.sql
                      </text>
                      <text x="14" y="38" fill="#A1A1AA" fontSize="10" fontFamily="DM Sans">
                        JOINs · CTEs · 3NF
                      </text>
                    </g>

                    {/* Central Hub */}
                    <g transform="translate(128, 102)">
                      <rect width="124" height="44" rx="8" fill="#1E293B" stroke="#3B82F6" strokeOpacity="0.6" />
                      <text x="62" y="27" textAnchor="middle" fill="#F4F4F5" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans">
                        Core Logic Layer
                      </text>
                    </g>

                    {/* Bottom Output */}
                    <g transform="translate(110, 170)">
                      <rect width="160" height="44" rx="8" fill="#18181B" stroke="#27272A" />
                      <text x="80" y="20" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono">
                        KPI Reports &amp; Dashboards
                      </text>
                      <text x="80" y="35" textAnchor="middle" fill="#71717A" fontSize="10" fontFamily="DM Sans">
                        Power BI · Tableau · Excel
                      </text>
                    </g>
                  </svg>
                )}
              </div>

              {/* Clean terminal-inspired code excerpt footer */}
              <div className="rounded-xl bg-[#09090b] px-4 py-3 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-2 text-zinc-500">
                  <Terminal className="h-3.5 w-3.5 text-blue-400" />
                  <span>workflow_summary</span>
                </div>
                <p className="mt-1.5 text-zinc-300 leading-relaxed">
                  {activeLens === 'analytics'
                    ? 'raw_data → clean_and_validate() → eda_visuals → actionable_insights'
                    : 'normalize_tables() → sql_joins_ctes() → structured_reporting'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Capability Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-800/80 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'Primary Discipline',
              value: 'Computer Engineering',
              detail: 'B.E. (2021 – 2026) & Diploma',
            },
            {
              label: 'Core Languages',
              value: 'Python & SQL',
              detail: 'Scripting, EDA & Relational Queries',
            },
            {
              label: 'BI & Visualization',
              value: 'Power BI · Tableau · Excel',
              detail: 'Dashboards & KPI Reporting',
            },
            {
              label: 'Career Availability',
              value: 'Internships & Entry-Level',
              detail: 'Data Analytics & Software Dev',
            },
          ].map((item) => (
            <div key={item.label} className="bg-[#0d0d10] px-5 py-4">
              <div className="text-xs text-zinc-500">{item.label}</div>
              <div className="mt-1 font-display text-sm font-semibold text-zinc-100">
                {item.value}
              </div>
              <div className="mt-0.5 text-xs text-zinc-400">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
