"use client";

import React from "react";
import { motion } from "motion/react";
import {
  User,
  CheckCircle2,
  Briefcase,
  Code2,
  Palette,
  Server,
  Zap,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { careerTimeline } from "@/data/experience";

export function AboutMe() {
  const pillars = [
    {
      icon: Code2,
      title: "Full Stack & Frontend Moderno",
      description:
        "Especializado en Next.js, React, TypeScript y JavaScript moderno. Construcción de interfaces reactivas, componentes desacoplados y consumo seguro de APIs REST.",
    },
    {
      icon: Palette,
      title: "Diseño Gráfico & UI/UX",
      description:
        "Formación de base en diseño gráfico. Criterio editorial, dominio de tipografía, espaciado, jerarquías visuales, prototipado en Figma y sistemas de diseño consistentes.",
    },
    {
      icon: Server,
      title: "WordPress & Arquitecturas Headless",
      description:
        "Desarrollo a medida de temas, integración con Advanced Custom Fields (ACF Pro), Custom Post Types y desacoplamiento frontend para máximo rendimiento.",
    },
    {
      icon: Zap,
      title: "Performance & eCommerce",
      description:
        "Tiendas online optimizadas en WooCommerce y Shopify, experiencia de compra sin fricción, Core Web Vitals e infraestructura cloud en AWS y entornos Linux.",
    },
  ];

  return (
    <section id="sobre-mi" className="py-24 sm:py-32 relative border-t border-slate-200 dark:border-white/6 transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-16 pb-8 border-b border-slate-200 dark:border-white/8 max-w-3xl transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-blue-600 dark:text-blue-400">
            <User className="w-3.5 h-3.5" />
            <span>Perfil & Trayectoria</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors">
            Diseño gráfico en el origen, ingeniería web en la ejecución.
          </h2>
        </div>

        {/* Story Narrative & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          {/* Main Story Narrative */}
          <div className="lg:col-span-7 space-y-6 text-slate-600 dark:text-white/70 text-base sm:text-lg leading-relaxed transition-colors">
            {profileData.bio.map((paragraph, i) => (
              <p key={i} className="text-balance">
                {paragraph}
              </p>
            ))}

            <div className="pt-4 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-200/60 dark:bg-[#161622] border border-slate-300/60 dark:border-white/8 text-xs font-mono text-slate-800 dark:text-white/80 transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                +10 años de experiencia
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-200/60 dark:bg-[#161622] border border-slate-300/60 dark:border-white/8 text-xs font-mono text-slate-800 dark:text-white/80 transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                Agencias y Proyectos Corporativos
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-200/60 dark:bg-[#161622] border border-slate-300/60 dark:border-white/8 text-xs font-mono text-slate-800 dark:text-white/80 transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                Talca, Chile • Remoto
              </span>
            </div>
          </div>

          {/* Pillars Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={i}
                  className="p-5 rounded-xl bg-white dark:bg-[#121218] border border-slate-200 dark:border-white/6 hover:border-slate-300 dark:hover:border-white/12 transition-all shadow-sm dark:shadow-none"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white transition-colors">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-white/50 leading-relaxed transition-colors">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Professional Timeline */}
        <div className="pt-12 border-t border-slate-200 dark:border-white/8 transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-slate-500 dark:text-white/40 mb-10 transition-colors">
            <Briefcase className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Línea de Tiempo Profesional</span>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 sm:before:left-5 before:w-[1px] before:bg-slate-200 dark:before:bg-white/8 transition-colors">
            {careerTimeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-10 sm:pl-14 group"
              >
                {/* Node indicator */}
                <div className="absolute left-2 sm:left-3.5 top-1.5 w-3 h-3 rounded-full bg-slate-100 dark:bg-[#181824] border-2 border-blue-500 group-hover:scale-125 transition-transform" />

                <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#121217] border border-slate-200 dark:border-white/6 hover:border-slate-300 dark:hover:border-white/12 transition-colors space-y-4 shadow-sm dark:shadow-none">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight transition-colors">
                        {item.role}
                      </h4>
                      <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-white/40">
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/8 text-slate-700 dark:text-white/70">
                        {item.period}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:inline">{item.type}</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-white/60 leading-relaxed transition-colors">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="space-y-1.5 text-xs text-slate-500 dark:text-white/50 pt-2 border-t border-slate-200 dark:border-white/5 transition-colors">
                      {item.highlights.map((h, hi) => (
                        <li key={hi} className="flex items-start gap-2">
                          <span className="text-blue-500 mt-0.5">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-slate-700 dark:text-white/50 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
