import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import {
  getAllProjects,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/projects";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Proyecto no encontrado | Matías Paillalef",
    };
  }

  return {
    title: `${project.title} — Caso de Estudio | Matías Paillalef`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Caso de Estudio — Matías Paillalef`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <main className="min-h-screen pt-28 pb-20">
      {/* Top Breadcrumb & Return Link */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-8">
        <Link
          href="/#proyectos"
          className="inline-flex items-center gap-2 text-xs font-mono text-white/50 hover:text-white transition-colors p-1 -ml-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Proyectos Seleccionados</span>
        </Link>
      </div>

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-14">
        <div className="space-y-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 font-medium">
              {project.category}
            </span>
            {project.year && (
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/8 text-white/60">
                {project.year}
              </span>
            )}
            <span className="text-white/30">•</span>
            <span className="text-white/70">{project.client}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.05]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-2xl text-white/70 font-normal leading-relaxed text-balance">
            {project.tagline}
          </p>

          {project.liveUrl && (
            <div className="pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black hover:bg-blue-400 hover:text-black font-semibold text-xs tracking-wide transition-all shadow-xl shadow-white/5"
              >
                <span>Visitar sitio web oficial</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Main Cover Showcase */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20">
        <div className="rounded-2xl overflow-hidden bg-[#0F0F14] border border-white/10 shadow-2xl">
          {/* Top chrome */}
          <div className="h-10 px-5 bg-[#14141C] border-b border-white/8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-white/20"></span>
              <span className="w-3 h-3 rounded-full bg-white/20"></span>
              <span className="w-3 h-3 rounded-full bg-white/20"></span>
            </div>
            <span className="text-xs font-mono text-white/40 truncate max-w-sm">
              {project.liveUrl || `matiaspaillalef.dev/projects/${project.slug}`}
            </span>
            <span className="w-12"></span>
          </div>

          <div className="relative aspect-[16/10] w-full bg-[#08080B]">
            <ProjectVisual project={project} type="cover" priority />
          </div>
        </div>
      </section>

      {/* Quick Specs Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 sm:p-8 rounded-2xl bg-[#121217] border border-white/8">
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-white/40 block">
              Cliente
            </span>
            <div className="text-sm sm:text-base font-semibold text-white">
              {project.client}
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-white/40 block">
              Año
            </span>
            <div className="text-sm sm:text-base font-semibold text-white">
              {project.year || "En desarrollo / Consultar"}
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-white/40 block">
              Mi Rol
            </span>
            <div className="text-sm sm:text-base font-semibold text-blue-400">
              {project.role}
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-white/40 block">
              Disciplina
            </span>
            <div className="text-sm sm:text-base font-semibold text-white">
              {project.category}
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Editorial Content */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-14">
            {/* Overview */}
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Descripción General
              </h2>
              <p className="text-base sm:text-lg text-white/70 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Challenge */}
            <div className="space-y-4 p-8 rounded-2xl bg-[#121218] border border-white/6">
              <span className="text-xs font-mono uppercase tracking-widest text-blue-400 block">
                01. Contexto & Desafío
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                El reto planteado
              </h3>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="space-y-4 p-8 rounded-2xl bg-[#121218] border border-white/6">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block">
                02. Solución Implementada
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Enfoque técnico y de diseño
              </h3>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                {project.solution}
              </p>
            </div>

            {/* Technical Highlights */}
            {project.technicalHighlights && project.technicalHighlights.length > 0 && (
              <div className="space-y-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Aspectos Técnicos Relevantes
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.technicalHighlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-[#14141B] border border-white/6 flex items-start gap-3"
                    >
                      <Cpu className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                      <span className="text-xs sm:text-sm text-white/70 leading-snug">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Results section (only if verified metrics exist) */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="space-y-4 pt-6 border-t border-white/6">
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Resultados Verificados
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {project.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-blue-500/5 border border-blue-500/20"
                    >
                      <div className="text-2xl font-bold font-mono text-blue-400">
                        {m.value}
                      </div>
                      <div className="text-xs text-white/60">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-4 space-y-8">
            {/* Responsibilities Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#121218] border border-white/8 space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-white/40">
                Mi Participación
              </h3>
              <div className="text-base font-bold text-white">
                {project.role}
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/70">
                {project.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#121218] border border-white/8 space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-white/40">
                Tecnologías Utilizadas
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#181822] border border-white/8 text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct inquiry CTA */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#161622] to-[#121218] border border-blue-500/20 space-y-3">
              <h4 className="text-sm font-bold text-white">
                ¿Necesitas una solución similar?
              </h4>
              <p className="text-xs text-white/60 leading-relaxed">
                Podemos conversar sobre la arquitectura técnica y el diseño adecuado para tu requerimiento.
              </p>
              <Link
                href="/#contacto"
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
              >
                <span>Hablemos del proyecto</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24 space-y-8">
          <div className="border-t border-white/8 pt-12">
            <span className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">
              Galería Visual
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Vistas y Capturas del Sistema
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.gallery.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl overflow-hidden bg-[#101015] border border-white/8 space-y-3 p-4"
              >
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0A0A0E] border border-white/6">
                  <ProjectVisual
                    project={project}
                    type={idx === 0 ? "preview-1" : "preview-2"}
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-white/50 px-1">
                  <span>{item.caption}</span>
                  <span className="uppercase text-[10px] px-2 py-0.5 rounded bg-white/5">
                    {item.device || "Vista"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Adjacent Navigation (Prev / Next) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-12 border-t border-white/8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {prev && (
            <Link
              href={`/projects/${prev.slug}`}
              className="p-6 rounded-2xl bg-[#121217] border border-white/6 hover:border-white/14 transition-all group flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-white/40">
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                <span>Proyecto Anterior</span>
              </div>
              <div className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                {prev.title}
              </div>
              <div className="text-xs text-white/50">{prev.category}</div>
            </Link>
          )}

          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="p-6 rounded-2xl bg-[#121217] border border-white/6 hover:border-white/14 transition-all group flex flex-col justify-between space-y-3 sm:text-right"
            >
              <div className="flex items-center sm:justify-end gap-2 text-xs font-mono text-white/40">
                <span>Siguiente Proyecto</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
              <div className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                {next.title}
              </div>
              <div className="text-xs text-white/50">{next.category}</div>
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
