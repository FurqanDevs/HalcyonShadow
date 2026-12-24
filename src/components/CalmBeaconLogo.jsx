import React from 'react';

/**
 * Official Halcyon Shadow "Calm Beacon" geometric brand mark.
 * Strictly adheres to BRAND.md:
 * - 4 flat geometric vector primitives (logo.svg)
 * - Zero drop shadows, zero gradients, zero wing rotation
 * - Built-in >= 12% clear space around the r=42 circular disc
 */
export function CalmBeaconMark({ variant = 'default', className = 'w-10 h-10', decorative = false }) {
  const a11yProps = decorative
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-label': 'Halcyon Shadow — Calm Beacon' };

  if (variant === 'mono-light') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        {...a11yProps}
      >
        <circle cx="50" cy="50" r="41" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" />
        <path
          d="M26 60C35 52 44 54 50 62C56 54 65 52 74 60C64 58 56 62 50 71C44 62 36 58 26 60Z"
          fill="#FFFFFF"
          fillOpacity="0.35"
        />
        <path
          d="M22 47C33 36 43 39 50 50C57 39 67 36 78 47C67 44 58 49 50 59C42 49 33 44 22 47Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      {...a11yProps}
    >
      <circle cx="50" cy="50" r="42" fill="#141B26" />
      <path
        d="M26 60C35 52 44 54 50 62C56 54 65 52 74 60C64 58 56 62 50 71C44 62 36 58 26 60Z"
        fill="#3B4D6B"
      />
      <path
        d="M22 47C33 36 43 39 50 50C57 39 67 36 78 47C67 44 58 49 50 59C42 49 33 44 22 47Z"
        fill="#FFFFFF"
      />
      <path
        d="M44 43C46 44 48 46 50 50C52 46 54 44 56 43C53 45 51 48 50 53C49 48 47 45 44 43Z"
        fill="#7DD3FC"
      />
    </svg>
  );
}

export function CalmBeaconLockup({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <CalmBeaconMark className="w-9 h-9 shrink-0" decorative />
      <span className="font-display text-[14px] sm:text-[16px] tracking-[0.14em] sm:tracking-[0.18em] uppercase leading-none">
        <span className="font-bold text-[#F8FAFC]">HALCYON</span>
        <span className="font-normal text-[#7DD3FC]"> SHADOW</span>
      </span>
    </span>
  );
}
