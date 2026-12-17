import {
  EDUCATION_AND_PROFILE,
  PROFILE_DATA,
  TECHNICAL_STACK,
  TECH_TOOLKIT,
  type Language,
} from '../data/portfolioData';
import { TechStackIcon } from './TechIcons';

interface CapabilitiesAndAboutProps {
  lang: Language;
}

export function CapabilitiesAndAbout({ lang }: CapabilitiesAndAboutProps) {
  const stack = TECHNICAL_STACK[lang];
  const profileInfo = EDUCATION_AND_PROFILE[lang];

  return (
    <>
      <section
        id="capabilities"
        className="border-t border-zinc-200/60 py-24 dark:border-zinc-800/70 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'fr' ? '02. Compétences & Outils' : '02. Tech Stack & Tools'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
              {lang === 'fr'
                ? 'Langages de programmation, frameworks et outils utilisés au quotidien pour concevoir et déployer des applications web complètes.'
                : 'Programming languages, frameworks, and tools used daily to build and ship complete web applications.'}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4 lg:gap-6">
            {TECH_TOOLKIT.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center gap-4 rounded-xl border border-zinc-200/80 bg-white/80 p-5 backdrop-blur-md transition-colors hover:border-zinc-400 dark:border-zinc-800/90 dark:bg-zinc-950/70 dark:hover:border-zinc-600"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                  <TechStackIcon name={tool.icon} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                    {tool.name}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    {tool.role[lang]}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {stack.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white/75 p-7 backdrop-blur-md dark:border-zinc-800/85 dark:bg-zinc-950/65"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-medium text-blue-700 dark:text-blue-400">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-7 space-y-2.5 border-t border-zinc-200/80 pt-5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-center justify-between">
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="border-t border-zinc-200/60 py-24 dark:border-zinc-800/70 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h2
                className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {lang === 'fr' ? '03. Formation & Parcours' : '03. Education & Background'}
              </h2>

              <div className="mt-10 space-y-6">
                {profileInfo.education.map((entry) => (
                  <div
                    key={entry.title}
                    className="grid grid-cols-1 gap-3 rounded-2xl border border-zinc-200/80 bg-white/75 p-7 backdrop-blur-md dark:border-zinc-800/85 dark:bg-zinc-950/65 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-4">
                      <span className="font-mono-tabular text-xs font-medium text-blue-700 dark:text-blue-400">
                        {entry.period}
                      </span>
                      <p className="mt-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        {entry.institution}
                      </p>
                    </div>
                    <div className="sm:col-span-8">
                      <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                        {entry.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {entry.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-2xl border border-zinc-200/80 bg-white/80 p-7 backdrop-blur-md dark:border-zinc-800/90 dark:bg-zinc-950/70">
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {lang === 'fr' ? 'Langues & Savoir-être' : 'Languages & Soft Skills'}
                </h3>

                <div className="mt-5 space-y-2.5 border-b border-zinc-200/70 pb-5 text-sm dark:border-zinc-800">
                  {profileInfo.languages.map((l) => (
                    <div key={l.name} className="flex items-center justify-between">
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">{l.name}</span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">{l.level}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {lang === 'fr' ? 'Qualités professionnelles' : 'Core Strengths'}
                  </span>
                  <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">
                    {profileInfo.softSkills.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-5 border-t border-zinc-200/70 dark:border-zinc-800">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {lang === 'fr' ? 'Centres d’intérêt' : 'Interests'}
                  </span>
                  <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">
                    {profileInfo.interests.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200/80 bg-white/80 p-7 backdrop-blur-md dark:border-zinc-800/90 dark:bg-zinc-950/70">
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {lang === 'fr' ? 'Coordonnées Directes' : 'Direct Contact'}
                </h3>
                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-zinc-500 dark:text-zinc-400">Email</span>
                    <a
                      href={`mailto:${PROFILE_DATA.email}`}
                      className="font-medium text-blue-700 hover:underline dark:text-blue-400 truncate"
                    >
                      {PROFILE_DATA.email}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {lang === 'fr' ? 'Téléphone' : 'Phone'}
                    </span>
                    <a
                      href="tel:+212695283335"
                      className="font-mono-tabular font-medium text-zinc-900 hover:underline dark:text-zinc-100"
                    >
                      {PROFILE_DATA.phone}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-zinc-500 dark:text-zinc-400">GitHub</span>
                    <a
                      href={PROFILE_DATA.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-tabular font-medium text-zinc-900 hover:text-blue-700 hover:underline dark:text-zinc-100 dark:hover:text-blue-400"
                    >
                      {PROFILE_DATA.githubHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
