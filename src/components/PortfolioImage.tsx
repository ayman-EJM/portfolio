import { useState } from 'react';
import { Layers } from 'lucide-react';

interface PortfolioImageProps {
  src?: string;
  alt: string;
  title: string;
  className?: string;
}

export function PortfolioImage({ src, alt, title, className = '' }: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 mb-3 stroke-[1.5] text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
        <span className="font-display text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function SpecimenVisual({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden bg-zinc-950 text-zinc-100 p-6 flex flex-col justify-between select-none ${className}`}
      aria-label="Helvetia Token System architectural grid and typography specimen"
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="swiss-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#swiss-grid)" />
      </svg>

      <div className="relative z-10 flex items-center justify-between border-b border-zinc-800 pb-3">
        <span className="font-mono-tabular text-[11px] tracking-tight text-zinc-400">
          Grid 12 · 8px Baseline
        </span>
        <span className="font-mono-tabular text-[11px] text-blue-400">
          AA 7.4:1
        </span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <div className="font-display text-5xl sm:text-6xl font-bold tracking-tight leading-none text-white">
          Aa
        </div>
        <div className="mt-3 flex items-baseline gap-4 font-mono-tabular text-xs text-zinc-400">
          <span>Display 56 / 1.05</span>
          <span aria-hidden="true">·</span>
          <span>Body 16 / 1.6</span>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-4 gap-2 pt-3 border-t border-zinc-800">
        <div className="h-5 rounded bg-white" title="Canvas #FAFAFA" />
        <div className="h-5 rounded bg-zinc-800" title="Surface #27272A" />
        <div className="h-5 rounded bg-blue-600" title="Cobalt #2563EB" />
        <div className="h-5 rounded bg-zinc-500" title="Muted #71717A" />
      </div>
    </div>
  );
}
