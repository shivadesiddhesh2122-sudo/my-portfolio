import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { portfolioConfig } from '@/src/data/portfolio';
import { SectionHeader } from '@/src/components/SectionHeader';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

export function GitHubSection() {
  const configuredUsername = portfolioConfig.social.githubUsername.trim();
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [apiUnavailable, setApiUnavailable] = useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  const fetchRepositories = useCallback(async (username: string) => {
    const clean = username.trim();
    if (!clean) {
      setRepos([]);
      setApiUnavailable(false);
      return;
    }

    setLoading(true);
    setApiUnavailable(false);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(clean)}/repos?sort=updated&per_page=6`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
          },
        }
      );

      if (!response.ok) {
        throw new Error('GitHub API unavailable');
      }

      const data = (await response.json()) as GitHubRepo[];
      const ownRepos = data.filter((repo) => !repo.fork).slice(0, 6);
      setRepos(ownRepos);
    } catch {
      setRepos([]);
      setApiUnavailable(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (configuredUsername) {
      fetchRepositories(configuredUsername);
    }
  }, [configuredUsername, fetchRepositories]);

  const profileUrl =
    portfolioConfig.social.githubUrl ||
    (configuredUsername ? `https://github.com/${configuredUsername}` : '');

  const manualRepositories = portfolioConfig.social.manualRepositories;
  const showLiveRepos = Boolean(configuredUsername) && !apiUnavailable && repos.length > 0;

  const hasExp = portfolioConfig.experience.length > 0;

  return (
    <section
      id="github"
      className={`border-b border-zinc-800/80 py-20 sm:py-24 ${
        hasExp ? 'bg-[#0b0b0e]' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index={hasExp ? '06' : '05'}
            eyebrow="Open Source & Code"
            title="Code. Build. Improve."
            description={
              showLiveRepos
                ? 'Public repositories synced via the GitHub API.'
                : 'Technical codebases and project implementations across Python, Data Analytics, and SQL.'
            }
          />

          {profileUrl && (
            <div className="mb-12">
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800 whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" />
                <span>View GitHub Profile</span>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>
          )}
        </div>

        {/* Loading State when GitHub username is configured */}
        {configuredUsername && loading && (
          <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-zinc-800/80 bg-[#111115] py-14 text-sm text-zinc-400">
            <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
            <span>Loading repositories from GitHub...</span>
          </div>
        )}

        {/* Live GitHub API Repositories */}
        {!loading && showLiveRepos && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800/80 bg-[#111115] px-5 py-3.5">
              <div className="flex items-center gap-2.5 text-sm">
                <Github className="h-4 w-4 text-blue-400" />
                <span className="text-zinc-400">Public repositories for</span>
                <span className="font-mono font-semibold text-zinc-100">
                  @{configuredUsername}
                </span>
              </div>

              <button
                type="button"
                onClick={() => fetchRepositories(configuredUsername)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Refresh</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#111115] p-5 transition-colors hover:border-zinc-700"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <FolderGit2 className="h-4 w-4 shrink-0 text-blue-400" />
                        <h3 className="font-display text-base font-semibold text-zinc-100 truncate group-hover:text-blue-400 transition-colors">
                          {repo.name}
                        </h3>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-zinc-200" />
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      {repo.description || 'No repository description provided.'}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-3 text-xs text-zinc-500">
                    <span className="inline-flex items-center gap-1.5 font-mono text-zinc-300">
                      <Code2 className="h-3.5 w-3.5 text-zinc-500" />
                      <span>{repo.language || 'Repository'}</span>
                    </span>
                    <span className="font-mono text-[11px] tabular-nums">
                      Updated {new Date(repo.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Fallback / Manual Mode: Display manual repositories if configured, or verified portfolio projects */}
        {!loading && !showLiveRepos && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {manualRepositories.length > 0
              ? manualRepositories.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111115] p-6 transition-colors hover:border-zinc-700"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FolderGit2 className="h-4 w-4 shrink-0 text-blue-400" />
                          <h3 className="font-display text-lg font-bold text-zinc-100 truncate group-hover:text-blue-400 transition-colors">
                            {repo.name}
                          </h3>
                        </div>
                        <ExternalLink className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-zinc-200" />
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {repo.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-4 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-mono text-zinc-300">
                        <Code2 className="h-3.5 w-3.5 text-zinc-500" />
                        <span>{repo.language}</span>
                      </span>
                      <span className="text-blue-400 font-medium">Open Repository</span>
                    </div>
                  </a>
                ))
              : portfolioConfig.projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111115] p-6 transition-colors hover:border-zinc-700"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FolderGit2 className="h-4 w-4 shrink-0 text-blue-400" />
                          <h3 className="font-display text-lg font-bold text-zinc-100 truncate">
                            {project.title}
                          </h3>
                        </div>
                        <span className="text-xs font-medium text-blue-400 shrink-0">
                          {project.category}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-mono text-zinc-300">
                        <Code2 className="h-3.5 w-3.5 text-zinc-500" />
                        <span>{project.technologies.slice(0, 3).join(' · ')}</span>
                      </span>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-blue-400 hover:text-blue-300"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>View Repository</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-zinc-500">
                          <Clock className="h-3.5 w-3.5" />
                          <span>Repository link coming soon</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
