"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { getAllProjects } from "@/data/projects";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

export function FeaturedProjects() {
  const allProjects = useMemo(() => getAllProjects(), []);
  const [activeFilter, setActiveFilter] = useState<string>("Todos");

  const categories: string[] = useMemo(() => {
    const list = Array.from(new Set(allProjects.map((p) => p.category)));
    return ["Todos", ...list];
  }, [allProjects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "Todos") return allProjects;
    return allProjects.filter((p) => p.category === activeFilter);
  }, [allProjects, activeFilter]);

  return (
    <section id="proyectos" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-blue-400">
              <Layers className="w-3.5 h-3.5" />
              <span>Portafolio Seleccionado</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Proyectos Destacados
            </h2>
            <p className="text-sm sm:text-base text-white/60 max-w-xl">
              Selección editorial de plataformas web, arquitecturas Headless y aplicaciones interactivas construidas con estándares de alta exigencia técnica.
            </p>
          </div>

          <div className="text-xs font-mono text-white/40">
            Mostrando {filteredProjects.length} de {allProjects.length} proyectos
          </div>
        </div>

        {/* Categories Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((category) => {
            const count =
              category === "Todos"
                ? allProjects.length
                : allProjects.filter((p) => p.category === category).length;
            const isActive = activeFilter === category;

            return (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? "bg-white text-black shadow-lg shadow-white/10"
                    : "bg-[#14141B] text-white/60 hover:text-white hover:bg-[#1B1B24] border border-white/6"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isActive
                      ? "bg-black/10 text-black font-semibold"
                      : "bg-white/5 text-white/40"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Editorial Gallery */}
        <div className="space-y-20 lg:space-y-28">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="group relative rounded-2xl bg-[#111116] border border-white/8 hover:border-white/16 transition-all duration-500 overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-8 lg:p-12">
                    {/* Visual Preview Column */}
                    <div
                      className={`lg:col-span-7 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <Link
                        href={`/projects/${project.slug}`}
                        className="block relative rounded-xl overflow-hidden bg-[#0A0A0E] border border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]"
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        {/* Browser mockup top chrome */}
                        <div className="h-9 px-4 bg-[#14141C] border-b border-white/6 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
                            <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
                            <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
                          </div>
                          <span className="text-[11px] font-mono text-white/30 truncate max-w-[200px]">
                            {project.liveUrl || `matiaspaillalef.dev/${project.slug}`}
                          </span>
                          <span className="w-8"></span>
                        </div>

                        {/* Project Cover Image / Visual */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090C]">
                          <ProjectVisual
                            project={project}
                            type="cover"
                            priority={index < 2}
                            className="transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>
                      </Link>
                    </div>

                    {/* Content Column */}
                    <div
                      className={`lg:col-span-5 space-y-6 ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      {/* Meta Tags */}
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/50">
                        <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/8 text-white/80">
                          {project.category}
                        </span>
                        {project.year && (
                          <span className="px-2 py-1 rounded-md bg-white/5 border border-white/8">
                            {project.year}
                          </span>
                        )}
                        <span className="text-white/30">•</span>
                        <span className="text-white/60 font-medium">
                          {project.client}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <div className="space-y-2">
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="focus:outline-none focus-visible:underline"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="text-sm font-medium text-white/80 leading-snug">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Brief Description */}
                      <p className="text-sm text-white/60 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Key Responsibilities */}
                      <div className="space-y-2 pt-1 border-t border-white/6">
                        <span className="text-xs font-mono text-white/40 uppercase tracking-wider block">
                          Mi Rol & Responsabilidades:
                        </span>
                        <p className="text-xs font-medium text-blue-400">
                          {project.role}
                        </p>
                        <ul className="space-y-1.5 text-xs text-white/60">
                          {project.responsibilities.slice(0, 3).map((resp, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-blue-400 mt-0.5">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#161620] border border-white/6 text-white/70"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-4 pt-4">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg bg-white text-black hover:bg-blue-400 hover:text-black transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                        >
                          <span>Ver caso de estudio</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/70 hover:text-white transition-colors p-2"
                            aria-label={`Visitar sitio web oficial de ${project.title}`}
                          >
                            <span>Visitar sitio</span>
                            <ExternalLink className="w-3.5 h-3.5 text-white/50" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
