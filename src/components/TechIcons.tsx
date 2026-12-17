import type { SVGProps } from 'react';

export type TechIconKey =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'react'
  | 'php'
  | 'laravel'
  | 'mysql'
  | 'git';

export function TechStackIcon({
  name,
  className = 'h-6 w-6',
  ...props
}: { name: TechIconKey } & SVGProps<SVGSVGElement>) {
  switch (name) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
            stroke="#E34F26"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 7.5H7.8l.4 4h7.6l-.4 4.2-3.4 1.1-3.4-1.1-.2-2"
            stroke="#E34F26"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
            stroke="#264DE4"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 7.5h9l-.5 4h-7.8m7.8 0-.4 4.2-3.6 1.1-3.4-1.1-.2-2"
            stroke="#264DE4"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3"
            stroke="#EAB308"
            strokeWidth="1.75"
          />
          <path
            d="M11 10v5.5a1.5 1.5 0 0 1-3 0m6.5-5.2c-.8-.4-2-.2-2 .7 0 1.4 2.8 1.2 2.8 2.8 0 1.2-1.4 1.6-2.8 1"
            stroke="#EAB308"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="1.8" fill="#0EA5E9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#0EA5E9"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#0EA5E9"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <ellipse cx="12" cy="12" rx="9.5" ry="5.5" stroke="#6366F1" strokeWidth="1.75" />
          <path
            d="M6.2 14.5V10h1.6a1.1 1.1 0 0 1 0 2.2H6.2m4.5 2.3V8.8m0 2h1.4a1.1 1.1 0 0 1 1.1 1.1v2.6m2.8 0V10h1.6a1.1 1.1 0 0 1 0 2.2H16"
            stroke="#6366F1"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M4 5.5 7.5 3.5 11 5.5v7l5.5-3.2 3.5 2v4.2l-9 5.2-7-4V5.5Z"
            stroke="#EF4444"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="m4 5.5 3.5 2 3.5-2m-3.5 2v7l5.5 3.2m3.5-8.4v4.2l-3.5 2"
            stroke="#EF4444"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#0284C7" strokeWidth="1.75" />
          <path
            d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11"
            stroke="#0284C7"
            strokeWidth="1.75"
          />
          <path
            d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"
            stroke="#0284C7"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="7" cy="6.5" r="2.2" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="7" cy="17.5" r="2.2" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="17" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M7 8.7v6.6M17 11.7c0 2.5-2 4.3-6 4.3H9.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
