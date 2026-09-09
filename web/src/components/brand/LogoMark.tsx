"use client";

import { useId } from "react";

type LogoMarkProps = {
  /** Render size in pixels — omit when sizing via CSS class */
  size?: number;
  className?: string;
  /** Accessible label — set false for decorative use beside visible text */
  title?: string | false;
};

/**
 * Digital Guardian brand mark — shield + verified check + digital pulse.
 * Works from favicon (32px) through header (56px+).
 */
export function LogoMark({ size, className = "", title = "Digital Guardian" }: LogoMarkProps) {
  const uid = useId().replace(/:/g, "");
  const bg = `dg-bg-${uid}`;
  const shield = `dg-shield-${uid}`;
  const inner = `dg-inner-${uid}`;
  const glow = `dg-glow-${uid}`;
  const ring = `dg-ring-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      {...(size != null ? { width: size, height: size } : {})}
      className={className}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={bg} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="45%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={shield} x1="32" y1="13" x2="32" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E0E7FF" />
        </linearGradient>
        <linearGradient id={inner} x1="32" y1="19" x2="32" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <radialGradient id={glow} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 20) rotate(90) scale(28)">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ring} x1="32" y1="8" x2="32" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#818CF8" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* App icon base */}
      <rect width="64" height="64" rx="18" fill={`url(#${bg})`} />
      <rect width="64" height="64" rx="18" fill={`url(#${glow})`} />

      {/* Digital orbit ring */}
      <circle cx="32" cy="32" r="27" fill="none" stroke={`url(#${ring})`} strokeWidth="0.75" opacity="0.55" />
      <circle cx="32" cy="7" r="2" fill="#22D3EE" />
      <circle cx="53.5" cy="42" r="1.5" fill="#A5B4FC" opacity="0.85" />
      <circle cx="10.5" cy="42" r="1.5" fill="#A5B4FC" opacity="0.85" />

      {/* Shield body */}
      <path
        d="M32 13.5 44.5 19.5v10.2c0 7.6-5.2 14.2-12.5 16.3-7.3-2.1-12.5-8.7-12.5-16.3V19.5L32 13.5Z"
        fill={`url(#${shield})`}
      />
      <path
        d="M32 13.5 44.5 19.5v10.2c0 7.6-5.2 14.2-12.5 16.3-7.3-2.1-12.5-8.7-12.5-16.3V19.5L32 13.5Z"
        fill="none"
        stroke="white"
        strokeOpacity="0.25"
        strokeWidth="0.5"
      />

      {/* Inner shield */}
      <path
        d="M32 18.5 40.5 22.8v7.4c0 5.2-3.6 9.7-8.5 11.2-4.9-1.5-8.5-6-8.5-11.2v-7.4L32 18.5Z"
        fill={`url(#${inner})`}
      />

      {/* Circuit accent lines */}
      <path
        d="M26 24.5h3M35 24.5h3M29 28h6"
        stroke="#BFDBFE"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Verified check — bold & clear at small sizes */}
      <path
        d="M27.5 31.5 30.5 34.5 37 27.5"
        fill="none"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle bottom highlight */}
      <path
        d="M20 48.5c3.5 2.2 7.5 3.5 12 3.5s8.5-1.3 12-3.5"
        stroke="white"
        strokeOpacity="0.12"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}
