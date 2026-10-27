"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Sparkles, MapPin, Clock } from "lucide-react";
import { profileData } from "@/data/profile";

export function Hero() {
  const [chileTime, setChileTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: profileData.location.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setChileTime(new Intl.DateTimeFormat("es-CL", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-32 pb-12 overflow-hidden">
      {/* Subtle Ambient Radial Lighting */}
      <div
        className="ambient-glow bg-blue-600/15 w-[500px] h-[500px] -top-32 -right-20 lg:w-[700px] lg:h-[700px]"
        aria-hidden="true"
      />
      <div
        className="ambient-glow bg-indigo-600/10 w-[400px] h-[400px] top-1/2 -left-32"
        aria-hidden="true"
      />

      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full my-auto">
        {/* Meta Bar: Availability & Location */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-3 mb-8 text-xs font-mono"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-200/50 dark:bg-white/[0.04] border border-slate-300/60 dark:border-white/10 text-slate-700 dark:text-white/80 transition-colors">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span>{profileData.availability.label}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-200/40 dark:bg-white/[0.03] border border-slate-300/50 dark:border-white/8 text-slate-600 dark:text-white/60 transition-colors">
            <MapPin className="w-3 h-3 text-blue-500" />
            <span>
              {profileData.location.city}, {profileData.location.country}
            </span>
          </div>

          {chileTime && (
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-200/30 dark:bg-white/[0.02] border border-slate-300/40 dark:border-white/6 text-slate-500 dark:text-white/50 transition-colors">
              <Clock className="w-3 h-3" />
              <span>{chileTime} CLT (UTC-3)</span>
            </div>
          )}
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-6 max-w-5xl"
        >
          <div className="inline-block">
            <span className="text-xs sm:text-sm font-mono tracking-widest text-blue-600 dark:text-blue-400 uppercase font-semibold">
              {profileData.name} — {profileData.role}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.04] text-balance transition-colors">
            Transformo ideas en{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:via-white dark:to-white/60">
              experiencias
            </span>{" "}
            <span className="text-blue-600 dark:text-blue-500 underline decoration-blue-500/30 decoration-wavy decoration-1 underline-offset-8">
              digitales
            </span>
            .
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-white/70 font-normal max-w-3xl leading-relaxed text-balance pt-2 transition-colors">
            {profileData.subtitle}
          </p>
        </motion.div>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="flex flex-wrap items-center gap-4 pt-10"
        >
          <Link
            href="#proyectos"
            className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-900 text-white hover:bg-blue-600 dark:bg-white dark:text-black font-medium text-sm dark:hover:bg-blue-400 dark:hover:text-black transition-all duration-300 shadow-xl shadow-black/5 dark:shadow-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <span>Explorar proyectos</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </Link>

          <Link
            href="#contacto"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white dark:bg-[#15151D] border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white font-medium text-sm hover:border-slate-400 dark:hover:border-white/40 hover:bg-slate-50 dark:hover:bg-[#1A1A24] transition-all duration-300 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <span>Hablemos</span>
            <ArrowUpRight className="w-4 h-4 text-slate-500 dark:text-white/60" />
          </Link>

          <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-white/40 ml-4 pl-4 border-l border-slate-300 dark:border-white/10 transition-colors">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>+10 años uniendo código, diseño y dirección de arte</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar: Stats Strip & Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full pt-16"
      >
        <div className="pt-8 border-t border-slate-200 dark:border-white/8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-colors">
          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-12 w-full md:w-auto">
            {profileData.stats.map((stat, i) => (
              <div key={i} className="space-y-1">
                <div className="text-xl sm:text-2xl font-bold font-mono text-slate-900 dark:text-white tracking-tight transition-colors">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-500 dark:text-white/50 leading-tight transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Cue */}
          <Link
            href="#proyectos"
            className="hidden md:flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors group"
            aria-label="Desplazarse a la sección de proyectos"
          >
            <span>SCROLL</span>
            <div className="w-6 h-10 rounded-full border border-slate-300 dark:border-white/20 flex items-start justify-center p-1 group-hover:border-blue-500 transition-colors">
              <motion.div
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-blue-500"
              />
            </div>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
