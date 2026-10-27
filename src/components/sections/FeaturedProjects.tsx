"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ExternalLink, Layers, ArrowRight } from "lucide-react";
import { getFeaturedProjects, getAllProjects } from "@/data/projects";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const allProjectsCount = getAllProjects().length;

  return (
    <section id="proyectos" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-white/8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-blue-400">
              <Layers className="w-3.5 h-3.5" />
              <span>Selección de Trabajos Recientes</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Proyectos Destacados
            </h2>
            <p className="text-sm sm:text-base text-white/60 max-w-xl">
              Una muestra seleccionada de plataformas web, arquitecturas Headless y aplicaciones de alto impacto.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-xs font-mono px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all self-start md:self-auto shrink-0"
          >
            <span>Ver catálogo completo ({allProjectsCount})</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-blue-400" />
          </Link>
        </div>

        {/* Compact & Refined 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {featured.map((project, index) => {
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative rounded-2xl bg-[#111116] border border-white/8 hover:border-white/18 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Visual Preview Frame */}
                <div className="relative aspect-[16/10] w-full bg-[#08080C] border-b border-white/8 overflow-hidden">
                  <div className="h-8 px-3.5 bg-[#14141C] border-b border-white/6 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white/20"></span>
                      <span className="w-2 h-2 rounded-full bg-white/20"></span>
                      <span className="w-2 h-2 rounded-full bg-white/20"></span>
                    </div>
                    <span className="text-[10px] font-mono text-white/30 truncate max-w-[180px]">
                      {project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </span>
                    <span className="w-6"></span>
                  </div>

                  <div className="relative w-full h-[calc(100%-32px)]">
                    <ProjectVisual
                      project={project}
                      type="cover"
                      priority={index < 2}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Content Card Body */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-medium">
                        {project.category}
                      </span>
                      <span className="text-white/40 text-[11px]">
                        {project.year} • {project.client}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-white/60 line-clamp-2 leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Tech stack badges */}
                  <div className="space-y-4 pt-2 border-t border-white/6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] border border-white/5 text-white/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center justify-between pt-1">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-blue-400 transition-colors"
                      >
                        <span>Caso de estudio</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/50 hover:text-white transition-colors"
                          aria-label={`Visitar sitio de ${project.title}`}
                        >
                          <span>Sitio en vivo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Impactful Closing CTA Banner to Full Archive */}
        <div className="mt-14 p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#121218] via-[#161622] to-[#121218] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              ¿Quieres revisar la trayectoria completa?
            </h3>
            <p className="text-xs sm:text-sm text-white/60">
              Explora los 35 proyectos organizados por tecnología con filtros y paginación dedicada.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs sm:text-sm tracking-wide transition-all shadow-lg shadow-blue-600/20 shrink-0"
          >
            <span>Ver todos los proyectos ({allProjectsCount})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
