import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  PROJECTS,
  type Language,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { PortfolioImage } from './PortfolioImage';

interface WorkShowcaseProps {
  lang: Language;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: Array<{ id: ProjectCategory; label: Record<Language, string> }> = [
  { id: 'All', label: { fr: 'Tous les Projets', en: 'All Projects' } },
  { id: 'Full Stack', label: { fr: 'Full Stack', en: 'Full Stack' } },
  { id: 'Web App', label: { fr: 'Web App', en: 'Web App' } },
  { id: 'Front-End UI', label: { fr: 'Front-End UI', en: 'Front-End UI' } },
];

export function WorkShowcase({ lang, onSelectProject }: WorkShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'fr' ? '01. Projets Réalisés' : '01. Selected Projects'}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
              {lang === 'fr'
                ? 'Trois applications web déployées en ligne. Inspectez les détails techniques ou ouvrez directement chaque site en production.'
                : 'Three live deployed web applications. Inspect technical details or launch each production site directly.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'fr' ? 'Filtrer les projets' : 'Filter projects'}
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200/70 bg-white/70 p-1 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/70"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-zinc-950 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
                  }`}
                >
                  {category.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {filteredProjects.map((project, idx) => {
            const isFeaturedBento = activeCategory === 'All' && project.featured && idx === 0;

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/80 backdrop-blur-md transition-colors duration-200 hover:border-zinc-400 dark:border-zinc-800/90 dark:bg-zinc-950/70 dark:hover:border-zinc-600 ${
                  isFeaturedBento ? 'md:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-zinc-950 ${
                      isFeaturedBento ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[16/10]'
                    }`}
                  >
                    <PortfolioImage
                      src={project.image}
                      alt={project.imageAlt}
                      title={project.title}
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7 pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="font-medium text-blue-700 dark:text-blue-400">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.stack.join(' · ')}</span>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-4">
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-150">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700 dark:group-hover:text-blue-400"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {project.subtitle[lang]}
                      </p>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.summary[lang]}
                    </p>
                  </div>
                </button>

                <div className="flex items-center justify-between gap-4 border-t border-zinc-200/70 px-7 py-4 dark:border-zinc-800/80">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-semibold text-zinc-700 transition-colors hover:text-blue-700 dark:text-zinc-300 dark:hover:text-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {lang === 'fr' ? 'Architecture & Détails' : 'Architecture & Details'}
                  </button>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span>{lang === 'fr' ? 'Visiter le site' : 'Visit Live Site'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
