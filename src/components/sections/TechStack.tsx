"use client";

import React from "react";
import { motion } from "motion/react";
import { Cpu, Wrench } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { TechMarquee } from "@/components/sections/TechMarquee";

export function TechStack() {
  const tools = [
    "VS Code",
    "Figma",
    "Photoshop",
    "Illustrator",
    "Adobe XD",
    "GitHub",
    "Bitbucket",
    "Postman / Insomnia",
    "Terminal / Zsh",
    "AWS Console",
  ];

  return (
    <section id="tecnologias" className="py-24 sm:py-32 relative border-t border-slate-200 dark:border-white/6 transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-12 pb-8 border-b border-slate-200 dark:border-white/8 max-w-3xl transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-blue-600 dark:text-blue-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>Capacidades Técnicas</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors">
            Stack Tecnológico & Herramientas
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-white/60 transition-colors">
            Ecosistema de tecnologías aplicadas en entornos de producción. Sin métricas arbitrarias de porcentaje: foco en arquitectura, mantenibilidad y criterio de selección por caso de uso.
          </p>
        </div>

        {/* Visual Technology Logos Slider */}
        <div className="mb-20 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-white/40 px-1">
            <span className="uppercase tracking-widest text-[11px] font-semibold text-blue-600 dark:text-blue-400">
              Ecosistema Visual de Tecnologías
            </span>
            <span className="hidden sm:inline-block text-[11px] text-slate-400 dark:text-white/30">
              Desplazamiento continuo • Pausa al posicionar cursor
            </span>
          </div>

          <TechMarquee />
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#121218] border border-slate-200 dark:border-white/6 hover:border-slate-300 dark:hover:border-white/14 transition-all duration-300 flex flex-col justify-between shadow-sm dark:shadow-none"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight transition-colors">
                    {group.title}
                  </h3>
                  <span className="text-xs font-mono text-slate-400 dark:text-white/30">
                    0{index + 1}
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-white/50 leading-relaxed min-h-[40px] transition-colors">
                  {group.description}
                </p>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                        skill.featured
                          ? "bg-blue-500/10 border-blue-500/30 text-blue-600 dark:text-blue-300 font-medium"
                          : "bg-slate-100 dark:bg-white/[0.03] border-slate-200 dark:border-white/8 text-slate-700 dark:text-white/70 hover:border-slate-300 dark:hover:border-white/20"
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Daily Tools Strip */}
        <div className="p-8 rounded-2xl bg-white dark:bg-[#0F0F14] border border-slate-200 dark:border-white/6 space-y-4 shadow-sm dark:shadow-none transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-slate-500 dark:text-white/40">
            <Wrench className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Herramientas & Entorno de Trabajo Diario</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="text-xs font-mono px-3 py-1.5 rounded-md bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/8 text-slate-700 dark:text-white/60 transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
