
import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import { useState } from 'react';
import { COVER_IMAGES, UI_COPY } from '../data/defaults';
import { Language, ProjectCategory, ProjectItem } from '../types/portfolio';
import { isSafeDisplayUrl } from '../utils/storage';
import { PortfolioModal } from './PortfolioModal';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  lang: Language;
  projects: ProjectItem[];
}

function ProjectCover({
  project,
  className = '',
}: {
  project: ProjectItem;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  const src =
    project.coverImage && isSafeDisplayUrl(project.coverImage)
      ? project.coverImage
      : project.coverPreset && project.coverPreset !== 'obsidian'
      ? COVER_IMAGES[project.coverPreset]
      : '';

  if (!src || failed) {
    return (
      <div
        className={`flex items-end justify-between bg-gradient-to-br from-[#0d111a] via-[#131926] to-[#0a1929] p-6 ${className}`}
      >
        <span className="font-display text-lg font-semibold text-slate-100/90">
          {project.title}
        </span>
        <span className="font-mono-tabular text-xs text-sky-300/80">
          {project.year}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={project.title}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${className}`}
    />
  );
}

export function ProjectsSection({ lang, projects }: ProjectsSectionProps) {
  const copy = UI_COPY[lang].projects;
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [detailProject, setDetailProject] = useState<ProjectItem | null>(null);

  const tabs: { id: 'all' | ProjectCategory; label: string }[] = [
    { id: 'all', label: copy.tabs.all },
    { id: 'web', label: copy.tabs.web },
    { id: 'security', label: copy.tabs.security },
    { id: 'ai', label: copy.tabs.ai },
    { id: 'mobile', label: copy.tabs.mobile },
    { id: 'hardware', label: copy.tabs.hardware },
    { id: 'writing', label: copy.tabs.writing },
  ];

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="border-t py-20 sm:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p
                className="font-mono-tabular text-xs font-medium"
                style={{ color: 'var(--accent-primary)' }}
              >
                {copy.index}
              </p>
              <h2
                className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {copy.title}
              </h2>
              <p
                className="mt-4 text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                {copy.lead}
              </p>
            </div>
          </div>

          <div
            className="mt-8 flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border p-1"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className="rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                    color: active ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {visibleProjects.length === 0 ? (
          <div
            className="mt-10 rounded-2xl border p-12 text-center theme-surface"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {copy.empty}
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleProjects.map((project, idx) => {
              const displayTitle =
                lang === 'ar' && project.titleAr ? project.titleAr : project.title;
              const displaySummary =
                lang === 'ar' && project.summaryAr ? project.summaryAr : project.summary;
              const hasLive = Boolean(project.liveUrl && isSafeDisplayUrl(project.liveUrl));
              const hasRepo = Boolean(project.repoUrl && isSafeDisplayUrl(project.repoUrl));

              return (
                <Reveal key={project.id} delayMs={Math.min(idx * 60, 220)}>
                  <article
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border theme-surface"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <button
                      type="button"
                      onClick={() => setDetailProject(project)}
                      className="relative block aspect-[16/9] w-full overflow-hidden bg-[#0a0c12] text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ outlineColor: 'var(--accent-primary)' }}
                    >
                      <ProjectCover project={project} className="h-full w-full" />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 font-mono-tabular text-xs font-medium text-slate-200/90">
                        {copy.tabs[project.category]} · {project.year}
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3
                          className="font-display text-xl font-semibold tracking-tight"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {displayTitle}
                        </h3>
                        <p
                          className="mt-2.5 text-sm leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {displaySummary}
                        </p>
                        <p
                          className="mt-4 text-xs font-medium"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {project.stack.join(' · ')}
                        </p>
                      </div>

                      <div
                        className="mt-6 flex flex-wrap items-center gap-4 border-t pt-4 text-xs font-semibold"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        {hasLive ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 transition-opacity hover:opacity-75"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            <span>{copy.liveLink}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span
                            className="inline-flex items-center gap-1"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{copy.linkPending}</span>
                          </span>
                        )}

                        {hasRepo && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 transition-opacity hover:opacity-75"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            <FolderGit2 className="h-3.5 w-3.5" />
                            <span>{copy.repoLink}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      <PortfolioModal
        open={Boolean(detailProject)}
        onClose={() => setDetailProject(null)}
        title={
          detailProject
            ? lang === 'ar' && detailProject.titleAr
              ? detailProject.titleAr
              : detailProject.title
            : ''
        }
        subtitle={
          detailProject
            ? `${copy.tabs[detailProject.category]} · ${detailProject.year}`
            : undefined
        }
        size="xl"
      >
        {detailProject && (
          <div className="space-y-5">
            <div
              className="aspect-[16/9] overflow-hidden rounded-xl border"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <ProjectCover project={detailProject} className="h-full w-full" />
            </div>

            <p
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              {lang === 'ar' && detailProject.summaryAr
                ? detailProject.summaryAr
                : detailProject.summary}
            </p>

            <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              {detailProject.stack.join(' · ')}
            </p>

            <div
              className="flex flex-wrap items-center gap-3 border-t pt-4"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {detailProject.liveUrl && isSafeDisplayUrl(detailProject.liveUrl) && (
                <a
                  href={detailProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <span>{copy.liveLink}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {detailProject.repoUrl && isSafeDisplayUrl(detailProject.repoUrl) && (
                <a
                  href={detailProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>{copy.repoLink}</span>
                </a>
              )}
            </div>
          </div>
        )}
      </PortfolioModal>
    </section>
  );
}
