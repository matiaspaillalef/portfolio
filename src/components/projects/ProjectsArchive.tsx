"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  ExternalLink,
  ArrowRight,
  LayoutGrid,
  List,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";
import { Project } from "@/types";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

interface ProjectsArchiveProps {
  initialProjects: Project[];
}

const ITEMS_PER_PAGE = 9;

export function ProjectsArchive({ initialProjects }: ProjectsArchiveProps) {
  const [activeCategory, setActiveCategory] = useState<string>("Todos");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Categories list
  const categories: { label: string; count: number }[] = useMemo(() => {
    const counts: Record<string, number> = {};
    initialProjects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    const list = [
      { label: "Todos", count: initialProjects.length },
      { label: "React & Next.js", count: counts["React & Next.js"] || 0 },
      {
        label: "WordPress + React / Next.js",
        count: counts["WordPress + React / Next.js"] || 0,
      },
      { label: "WordPress", count: counts["WordPress"] || 0 },
      { label: "Shopify", count: counts["Shopify"] || 0 },
      { label: "Laravel", count: counts["Laravel"] || 0 },
    ].filter((item) => item.count > 0);

    return list;
  }, [initialProjects]);

  // Filtered list
  const filteredProjects = useMemo(() => {
    let result = initialProjects;

    if (activeCategory !== "Todos") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.client.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q)) ||
          p.tagline.toLowerCase().includes(q)
      );
    }

    return result;
  }, [initialProjects, activeCategory, searchQuery]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE) || 1;
  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProjects, currentPage]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-10">
      {/* Control Bar: Search, Category Filters, View Switcher */}
      <div className="space-y-6">
        {/* Search & View Mode row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Buscar por proyecto, cliente o tecnología..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#121218] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-white/30 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => handleSearchChange("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400 hover:text-slate-900 dark:text-white/40 dark:hover:text-white"
              >
                Limpiar
              </button>
            )}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#121218] border border-slate-200 dark:border-white/10 self-end sm:self-auto transition-colors">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg text-xs transition-colors ${
                viewMode === "grid"
                  ? "bg-white text-slate-900 dark:bg-white dark:text-black shadow-xs"
                  : "text-slate-500 hover:text-slate-900 dark:text-white/50 dark:hover:text-white"
              }`}
              aria-label="Vista en cuadrícula"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg text-xs transition-colors ${
                viewMode === "list"
                  ? "bg-white text-slate-900 dark:bg-white dark:text-black shadow-xs"
                  : "text-slate-500 hover:text-slate-900 dark:text-white/50 dark:hover:text-white"
              }`}
              aria-label="Vista en lista"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Filter className="w-3.5 h-3.5 text-slate-400 dark:text-white/40 shrink-0 mr-1" />
          {categories.map((cat) => {
            const isActive = activeCategory === cat.label;
            return (
              <button
                key={cat.label}
                onClick={() => handleCategoryChange(cat.label)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                    : "bg-white dark:bg-[#14141B] text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/6 shadow-xs"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/40"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Results summary */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-white/40 pt-1 border-t border-slate-200 dark:border-white/6 transition-colors">
          <span>
            Mostrando {paginatedProjects.length} de {filteredProjects.length}{" "}
            proyectos
          </span>
          <span>
            Página {currentPage} de {totalPages}
          </span>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {paginatedProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group rounded-2xl bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/8 hover:border-slate-300 dark:hover:border-white/18 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm dark:shadow-xl"
              >
                {/* Visual Browser Top */}
                <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-[#08080C] border-b border-slate-200 dark:border-white/8 overflow-hidden transition-colors">
                  <div className="h-8 px-3.5 bg-slate-200/70 dark:bg-[#14141C] border-b border-slate-300/60 dark:border-white/6 flex items-center justify-between transition-colors">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-slate-400 dark:bg-white/20"></span>
                      <span className="w-2 h-2 rounded-full bg-slate-400 dark:bg-white/20"></span>
                      <span className="w-2 h-2 rounded-full bg-slate-400 dark:bg-white/20"></span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-white/30 truncate max-w-[170px]">
                      {project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </span>
                    <span className="w-4"></span>
                  </div>

                  <div className="relative w-full h-[calc(100%-32px)]">
                    <ProjectVisual
                      project={project}
                      type="cover"
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-white/50">
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-300 border border-blue-500/20">
                        {project.category}
                      </span>
                      <span>{project.year || "2023"}</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-white/60 line-clamp-2 leading-relaxed transition-colors">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Tech stack & Action row */}
                  <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-white/6 transition-colors">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-slate-700 dark:text-white/50 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <span>Caso de estudio</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 hover:text-slate-900 dark:text-white/40 dark:hover:text-white transition-colors"
                          aria-label={`Visitar sitio de ${project.title}`}
                        >
                          <span>Sitio</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* List / Table View */}
      {viewMode === "list" && (
        <div className="rounded-2xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#111116] overflow-hidden shadow-sm dark:shadow-none transition-colors">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-[#14141C] text-slate-500 dark:text-white/40 font-mono uppercase text-[11px] border-b border-slate-200 dark:border-white/8 transition-colors">
                <tr>
                  <th className="py-3.5 px-6">Proyecto</th>
                  <th className="py-3.5 px-6">Cliente</th>
                  <th className="py-3.5 px-6">Categoría</th>
                  <th className="py-3.5 px-6">Tecnologías</th>
                  <th className="py-3.5 px-6 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/6">
                {paginatedProjects.map((project) => (
                  <tr
                    key={project.slug}
                    className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors group"
                  >
                    <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-white/60 font-mono">
                      {project.client}
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/8 text-[11px] font-mono text-slate-700 dark:text-white/70">
                        {project.category}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-500 dark:text-white/50 font-mono text-[11px]">
                      {project.technologies.slice(0, 3).join(", ")}
                    </td>
                    <td className="py-4 px-6 text-right space-x-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 font-medium"
                      >
                        <span>Detalles</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-900 dark:text-white/40 dark:hover:text-white"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pt-8 border-t border-slate-200 dark:border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs transition-colors">
          <div className="text-slate-500 dark:text-white/40">
            Página {currentPage} de {totalPages} ({filteredProjects.length}{" "}
            proyectos)
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-white dark:bg-[#14141B] border border-slate-200 dark:border-white/8 text-slate-700 dark:text-white/70 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all shadow-xs"
              aria-label="Página anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNum = i + 1;
              const isCurrent = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-9 h-9 rounded-lg text-xs font-semibold transition-all ${
                    isCurrent
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                      : "bg-white dark:bg-[#14141B] border border-slate-200 dark:border-white/8 text-slate-700 dark:text-white/70 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5 shadow-xs"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-white dark:bg-[#14141B] border border-slate-200 dark:border-white/8 text-slate-700 dark:text-white/70 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all shadow-xs"
              aria-label="Página siguiente"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
