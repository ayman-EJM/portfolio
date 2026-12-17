import { useEffect, useRef } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  Github,
  Mail,
  Moon,
  Phone,
  Sun,
} from 'lucide-react';
import {
  PORTFOLIO_METRICS,
  TECH_TOOLKIT,
  type Language,
  type ProfileConfig,
} from '../data/portfolioData';
import { PORTRAIT_CUTOUT_IMAGE } from './DynamicVideoBackdrop';
import { TechStackIcon } from './TechIcons';

interface HeroSectionProps {
  profile: ProfileConfig;
  lang: Language;
  isDark: boolean;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
  onOpenContact: () => void;
}

export function HeroSection({
  profile,
  lang,
  isDark,
  onToggleLanguage,
  onToggleTheme,
  onOpenContact,
}: HeroSectionProps) {
  const titleLayerRef = useRef<HTMLHeadingElement | null>(null);
  const portraitLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    let currentY = 0;
    let targetY = window.scrollY;

    const onScroll = () => {
      targetY = window.scrollY;
    };

    const tick = () => {
      currentY += (targetY - currentY) * 0.12;
      const clamped = Math.min(currentY, 500);

      if (titleLayerRef.current) {
        titleLayerRef.current.style.transform = `translate3d(0, ${(-clamped * 0.05).toFixed(1)}px, 0)`;
      }
      if (portraitLayerRef.current) {
        portraitLayerRef.current.style.transform = `translate3d(0, ${(clamped * 0.03).toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const metrics = PORTFOLIO_METRICS[lang];

  return (
    <section id="top" className="relative overflow-x-clip pb-14 lg:pb-20">
      {/* Poster-Style Editorial Hero */}
      <div className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-between pt-6 pb-8 sm:pt-8 sm:pb-10">
        {/* Top Poster Corner Header (Name / Role left · Year right) */}
        <div className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          <div className="text-xs sm:text-sm font-medium tracking-wide text-zinc-700 dark:text-zinc-300">
            <span className="font-semibold text-zinc-950 dark:text-white">
              {profile.fullName}
            </span>
            <span className="hidden sm:inline">
              <span aria-hidden="true" className="mx-2 opacity-50">
                ·
              </span>
              {profile.roleTitle[lang]}
            </span>
          </div>

          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white font-mono-tabular shrink-0">
            2026
          </span>
        </div>

        {/* Full-Width Centerpiece Stage: Subtle Purple Glow + Enormous PORTFOLIO Type + Large Transparent Cutout Portrait */}
        <div className="relative my-2 flex w-full flex-1 min-h-[360px] sm:min-h-[470px] lg:min-h-[550px] xl:min-h-[600px] items-center justify-center overflow-hidden px-3 sm:px-6 lg:px-10">
          {/* Layer 1 (z-0): Subtle Purple Radial Glow Strictly Behind Portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-[44%] h-[280px] w-[280px] sm:h-[400px] sm:w-[460px] lg:h-[480px] lg:w-[580px] rounded-full blur-[90px]"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 50% 52%, rgba(139, 92, 246, 0.34) 0%, rgba(109, 40, 217, 0.16) 46%, transparent 76%)'
                : 'radial-gradient(circle at 50% 52%, rgba(124, 58, 237, 0.16) 0%, transparent 74%)',
            }}
          />

          {/* Layer 2 (z-10): Enormous Condensed PORTFOLIO Typography Spanning Screen Width */}
          <h1
            ref={titleLayerRef}
            className="relative z-10 w-full select-none text-center font-display text-[clamp(3.5rem,18.2vw,17.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.025em] bg-gradient-to-b from-zinc-950 via-violet-700 to-[#7C3AED] bg-clip-text text-transparent dark:from-white dark:via-violet-200 dark:to-[#7C3AED] will-change-transform"
          >
            PORTFOLIO
          </h1>

          {/* Layer 3 (z-20): Large Transparent Cutout Portrait Centered In Front of PORTFOLIO */}
          <div
            ref={portraitLayerRef}
            className="pointer-events-none absolute inset-x-0 bottom-20 z-40 mx-auto flex justify-center will-change-transform"
          >
            <div className="relative w-[350px] sm:w-[440px] md:w-[520px] lg:w-[600px] xl:w-[640px] aspect-[1309/1201]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[12%] bottom-[4%] h-[58%] rounded-full blur-3xl"
                style={{
                  background: isDark
                    ? 'radial-gradient(ellipse, rgba(167, 139, 250, 0.62) 0%, rgba(124, 58, 237, 0.34) 52%, transparent 78%)'
                    : 'radial-gradient(ellipse, rgba(124, 58, 237, 0.17) 0%, transparent 76%)',
                }}
              />
              <img
                src={PORTRAIT_CUTOUT_IMAGE}
                alt={profile.fullName}
                referrerPolicy="no-referrer"
                className="relative h-full w-full object-contain object-bottom [filter:brightness(1.18)_drop-shadow(0_0_28px_rgba(196,181,253,0.75))]"
              />
              <img
                src={PORTRAIT_CUTOUT_IMAGE}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom"
                style={{ clipPath: 'inset(74% 0 0)', filter: 'brightness(5)' }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Poster Dock: Quick Actions, Social Links & Language/Theme Controls */}
        <div className="relative z-30 mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-t border-zinc-300/60 pt-5 dark:border-white/15 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Tag + Quick Social Icons */}
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {profile.location} · {profile.availability[lang]}
            </span>
          </div>

          {/* Center Poster Social / Action Cluster */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300/80 bg-white/80 text-zinc-900 transition-colors hover:border-violet-500 hover:text-violet-600 dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white dark:hover:text-zinc-950"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300/80 bg-white/80 text-zinc-900 transition-colors hover:border-violet-500 hover:text-violet-600 dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white dark:hover:text-zinc-950"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="tel:+212695283335"
              aria-label="Phone"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300/80 bg-white/80 text-zinc-900 transition-colors hover:border-violet-500 hover:text-violet-600 dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white dark:hover:text-zinc-950"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profile.cvPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300/80 bg-white/80 px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:bg-white dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 whitespace-nowrap shrink-0"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'fr' ? 'CV (PDF)' : 'CV (PDF)'}</span>
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{lang === 'fr' ? 'Me Contacter' : 'Contact Me'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <a
              href="#work"
              className="inline-flex items-center gap-1 px-2 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:text-violet-600 dark:text-zinc-200 dark:hover:text-violet-300 whitespace-nowrap shrink-0"
            >
              <span>{lang === 'fr' ? 'Projets' : 'Projects'}</span>
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Right Language & Theme Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="relative inline-flex items-center rounded-lg border border-zinc-300/70 bg-white/75 p-1 text-xs font-medium backdrop-blur-md dark:border-white/20 dark:bg-zinc-950/65 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              aria-label="Toggle language between French and English"
            >
              <span
                aria-hidden="true"
                className={`absolute top-1 bottom-1 left-1 w-8 rounded-md bg-zinc-950 transition-transform duration-200 ease-out dark:bg-white ${
                  lang === 'en' ? 'translate-x-8' : 'translate-x-0'
                }`}
              />
              <span
                className={`relative z-10 w-8 py-1 text-center font-semibold transition-colors duration-200 ${
                  lang === 'fr' ? 'text-white dark:text-zinc-950' : 'text-zinc-600 dark:text-zinc-300'
                }`}
              >
                FR
              </span>
              <span
                className={`relative z-10 w-8 py-1 text-center font-semibold transition-colors duration-200 ${
                  lang === 'en' ? 'text-white dark:text-zinc-950' : 'text-zinc-600 dark:text-zinc-300'
                }`}
              >
                EN
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300/70 bg-white/75 px-3 py-2 text-xs font-medium text-zinc-900 backdrop-blur-md transition-colors hover:bg-white dark:border-white/20 dark:bg-zinc-950/65 dark:text-white dark:hover:bg-white/15 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'fr' ? 'Clair' : 'Light'}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'fr' ? 'Sombre' : 'Dark'}</span>
                </>
              )}
            </button>
          </div>
          </div>
        </div>
      </div>

      {/* Editorial CV Profile Intro Paragraph */}
      {profile.intro[lang] && (
        <div className="mx-auto mt-6 max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-zinc-200/70 bg-white/75 px-6 py-6 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/65 lg:px-8">
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
              {profile.intro[lang]}
            </p>
          </div>
        </div>
      )}

      {/* Full-Width 4-Column Metrics Row */}
      <div className="mx-auto mt-6 max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 rounded-2xl border border-zinc-200/70 bg-white/75 px-6 py-10 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/65 lg:grid-cols-4 lg:gap-10 lg:px-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 font-mono-tabular">
                {metric.value}
              </span>
              <span className="mt-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {metric.label}
              </span>
              <span className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {metric.context}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Continuous Moving Programming Languages & Tools Bar */}
      <div className="mt-16 overflow-hidden border-y border-zinc-200/70 bg-white/65 py-5 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/60">
        <div className="animate-marquee">
          {[0, 1, 2, 3].map((loopIndex) => (
            <div key={loopIndex} className="flex items-center gap-10 pr-10">
              {TECH_TOOLKIT.map((tool) => (
                <div
                  key={`${loopIndex}-${tool.name}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-100 whitespace-nowrap shrink-0"
                >
                  <TechStackIcon name={tool.icon} className="h-4 w-4 shrink-0" />
                  <span>{tool.name}</span>
                  <span aria-hidden="true" className="ml-6 text-zinc-400 dark:text-zinc-600">
                    ·
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

