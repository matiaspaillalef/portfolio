import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className = "", size = 36 }: LogoProps) {
  return (
    <Image
      src="/logo.svg"
      alt="Matías Paillalef"
      width={size}
      height={size}
      priority
      unoptimized
      className={`shrink-0 transition-transform duration-300 ${className}`}
    />
  );
}
