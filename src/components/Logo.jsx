'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: dark "A" on a flat sky-blue disc with a warm-white swoosh (same drawing as public/brand/aeroiptvs-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <circle cx="32" cy="32" r="32" fill="#4aa9e6" />
      <text x="32" y="44" textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontSize="36" fontWeight="800" fill="#0a1a1c">A</text>
      <path d="M10 50 Q32 38 54 50" fill="none" stroke="#f1e7d3" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** AeroIPTVs logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="AeroIPTVs, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Aero</span>
        <span className="mi-logo__sub">IPTVs</span>
      </span>
    </Link>
  );
}
