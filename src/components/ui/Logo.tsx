import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className = "", size = 36 }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      className={`transition-all duration-300 ${className}`}
    >
      <defs>
        <linearGradient id="mp-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3B82F6" />
          <stop offset="100%" stop-color="#1D4ED8" />
        </linearGradient>
        <linearGradient id="mp-glow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.6" />
          <stop offset="100%" stop-color="#3B82F6" stop-opacity="0" />
        </linearGradient>
      </defs>

      {/* Frame */}
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill="#0F0F16"
        stroke="currentColor"
        strokeOpacity="0.15"
        strokeWidth="1.5"
      />
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill="url(#mp-glow-grad)"
        opacity="0.12"
      />

      {/* Monogram "M" */}
      <path
        d="M13 33V15L19 25L25 15V33"
        stroke="#FFFFFF"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Monogram "P" */}
      <path
        d="M29 33V15H33.5C36 15 37.5 16.5 37.5 19C37.5 21.5 36 23 33.5 23H29"
        stroke="url(#mp-logo-grad)"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Electric blue vertex dot */}
      <circle cx="36" cy="31" r="2.5" fill="#3B82F6" />
    </svg>
  );
}
