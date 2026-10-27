import React from "react";
import Image from "next/image";

interface ProjectImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  sizes?: string;
}

export function ProjectImage({
  src,
  alt,
  fill = false,
  width,
  height,
  priority = false,
  className = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px",
}: ProjectImageProps) {
  const isSvg = src.endsWith(".svg");

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        unoptimized={isSvg}
        sizes={sizes}
        className={`object-cover object-top ${className}`}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 1200}
      height={height || 800}
      priority={priority}
      unoptimized={isSvg}
      sizes={sizes}
      className={`w-full h-auto object-cover ${className}`}
    />
  );
}
