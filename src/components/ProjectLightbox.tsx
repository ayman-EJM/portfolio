import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type Language, type ProjectItem } from '../data/portfolioData';
import { PortfolioImage } from './PortfolioImage';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectLightbox({
  project,
  lang,
  onClose,
  onSelectProject,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        const next = PROJECTS[(idx + 1) % PROJECTS.length];
        onSelectProject(next);
      } else if (event.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
        onSelectProject(prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#0D0D10]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-medium text-blue-700 dark:text-blue-400">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.stack.join(' · ')}</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
            >
              <span>{lang === 'fr' ? 'Ouvrir le Site' : 'Launch Site'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'fr' ? 'Fermer l’aperçu du projet' : 'Close project preview'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800">
            <PortfolioImage
              src={project.image}
              alt={project.imageAlt}
              title={project.title}
              className="aspect-[16/9] w-full object-cover object-top"
            />
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2
                id="lightbox-project-title"
                className="font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
                {project.summary[lang]}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 border-y border-zinc-200 py-5 dark:border-zinc-800 sm:grid-cols-3">
            {project.highlights[lang].map((item) => (
              <div key={item.label}>
                <div className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold text-zinc-950 dark:text-zinc-200">
                {lang === 'fr' ? 'Objectif & Contexte' : 'Goal & Context'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.challenge[lang]}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-zinc-950 dark:text-zinc-200">
                {lang === 'fr' ? 'Architecture Technique' : 'Technical Architecture'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.solution[lang]}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 rounded-xl bg-zinc-50 p-5 dark:bg-zinc-900/60 sm:grid-cols-3">
            <div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                {lang === 'fr' ? 'Rôle' : 'Role'}
              </span>
              <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {project.role[lang]}
              </p>
            </div>
            <div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">Technologies</span>
              <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {project.stack.join(' / ')}
              </p>
            </div>
            <div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                {lang === 'fr' ? 'Livrables' : 'Deliverables'}
              </span>
              <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {project.deliverables[lang].join(' / ')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 px-6 py-3.5 text-xs font-medium dark:border-zinc-800">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-2 py-1.5 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="truncate max-w-[180px]">{prevProject.title}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 py-1.5 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer"
          >
            <span className="truncate max-w-[180px]">{nextProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
