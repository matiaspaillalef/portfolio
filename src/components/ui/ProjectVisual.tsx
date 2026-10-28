"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Project } from "@/types";

interface ProjectVisualProps {
  project: Project;
  type?: "cover" | "preview-1" | "preview-2";
  priority?: boolean;
  className?: string;
  fill?: boolean;
}

export function ProjectVisual({
  project,
  type = "cover",
  priority = false,
  className = "",
}: ProjectVisualProps) {
  const [imageError, setImageError] = useState(false);

  // Determina la ruta según el tipo
  let imageSrc = project.coverImage;
  if (type === "preview-1" && project.gallery?.[0]?.url) {
    imageSrc = project.gallery[0].url;
  } else if (type === "preview-2" && project.gallery?.[1]?.url) {
    imageSrc = project.gallery[1].url;
  }

  // Verificamos si es un proyecto con captura real disponible
  const isRealCapture =
    !imageError &&
    (imageSrc.endsWith(".jpg") ||
      imageSrc.endsWith(".png") ||
      imageSrc.endsWith(".webp"));

  if (isRealCapture) {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-slate-100 dark:bg-[#0A0A0E] overflow-hidden group/img">
        <Image
          src={imageSrc}
          alt={`Captura verificada del proyecto ${project.title}`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
          className={`object-cover object-top transition-transform duration-700 group-hover/img:scale-105 ${className}`}
          onError={() => setImageError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none opacity-60 group-hover/img:opacity-20 transition-opacity" />
      </div>
    );
  }

  // Composición tipográfica y editorial con estética Awwwards / Swiss Dark
  const accent = project.accentColor || "#3B82F6";

  return (
    <div
      className={`relative w-full h-full min-h-[280px] flex flex-col justify-between p-6 sm:p-8 bg-slate-100 dark:bg-[#0D0D12] overflow-hidden select-none ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 85% 20%, ${accent}25 0%, transparent 60%)`,
      }}
    >
      {/* Subtle architectural grid pattern */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Tagline / Category */}
      <div className="relative z-10 flex items-center justify-between text-xs font-mono">
        <span
          className="font-semibold tracking-wider uppercase text-[11px]"
          style={{ color: accent }}
        >
          {project.client}
        </span>
        <span className="text-slate-500 dark:text-white/40 text-[11px] px-2 py-0.5 rounded bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/5">
          {project.category}
        </span>
      </div>

      {/* Center Hero Information */}
      <div className="relative z-10 my-auto py-8 text-center space-y-3">
        <h4 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          {project.title}
        </h4>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-white/60 font-mono max-w-md mx-auto line-clamp-2">
          {project.technologies.slice(0, 4).join(" • ")}
        </p>

        {/* Informative placeholder indicator */}
        <div className="pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 dark:bg-[#15151F] border border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-600 dark:text-white/50">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: accent }}
            />
            <span>Captura: public/projects/{project.slug}/cover.jpg</span>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Meta */}
      <div className="relative z-10 pt-4 border-t border-slate-200 dark:border-white/8 flex items-center justify-between text-[10px] font-mono text-slate-400 dark:text-white/40">
        <span>CASO DE ESTUDIO</span>
        <span>MATÍAS PAILLALEF</span>
      </div>
    </div>
  );
}
