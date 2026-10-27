"use client";

import React from "react";
import { motion } from "motion/react";
import { Cpu, Wrench } from "lucide-react";
import { skillGroups } from "@/data/skills";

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
    <section id="tecnologias" className="py-24 sm:py-32 relative border-t border-white/6">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-16 pb-8 border-b border-white/8 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-blue-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>Capacidades Técnicas</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Stack Tecnológico & Herramientas
          </h2>
          <p className="text-sm sm:text-base text-white/60">
            Ecosistema de tecnologías aplicadas en entornos de producción. Sin métricas arbitrarias de porcentaje: foco en arquitectura, mantenibilidad y criterio de selección por caso de uso.
          </p>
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
              className="p-6 sm:p-8 rounded-2xl bg-[#121218] border border-white/6 hover:border-white/14 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {group.title}
                  </h3>
                  <span className="text-xs font-mono text-white/30">
                    0{index + 1}
                  </span>
                </div>

                <p className="text-xs text-white/50 leading-relaxed min-h-[40px]">
                  {group.description}
                </p>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                        skill.featured
                          ? "bg-blue-500/10 border-blue-500/30 text-blue-300 font-medium"
                          : "bg-white/[0.03] border-white/8 text-white/70 hover:border-white/20"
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
        <div className="p-8 rounded-2xl bg-[#0F0F14] border border-white/6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-white/40">
            <Wrench className="w-3.5 h-3.5 text-blue-400" />
            <span>Herramientas & Entorno de Trabajo Diario</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="text-xs font-mono px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/8 text-white/60"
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
