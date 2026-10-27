"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { profileData } from "@/data/profile";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Proyectos", href: "/projects", isActive: pathname.startsWith("/projects") },
    { name: "Sobre mí", href: isHome ? "#sobre-mi" : "/#sobre-mi" },
    { name: "Tecnologías", href: isHome ? "#tecnologias" : "/#tecnologias" },
    { name: "Contacto", href: isHome ? "#contacto" : "/#contacto" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-nav py-3.5 shadow-xl shadow-black/5 dark:shadow-black/40"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Monogram / Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1 -m-1"
        >
          <Logo size={36} className="group-hover:scale-105 transition-transform" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {profileData.name}
            </span>
            <span className="text-xs text-slate-500 dark:text-white/40 tracking-wider uppercase font-mono hidden sm:block">
              Full Stack & Creative
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-200/60 dark:bg-[#13131A]/80 border border-slate-300/60 dark:border-white/8 rounded-full px-4 py-1.5 backdrop-blur-md transition-colors">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`px-3.5 py-1.5 text-xs font-medium transition-colors rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                link.isActive
                  ? "bg-white text-blue-600 shadow-sm dark:bg-blue-600/30 dark:text-blue-300 dark:border dark:border-blue-500/30"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60 dark:text-white/70 dark:hover:text-white dark:hover:bg-white/5"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Status indicator, Theme Toggle & Direct CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-200/50 dark:bg-white/[0.03] border border-slate-300/60 dark:border-white/8 text-xs font-mono text-slate-700 dark:text-white/70 transition-colors">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="truncate max-w-[190px]">
              {profileData.availability.label}
            </span>
          </div>

          <ThemeToggle />

          <Link
            href={isHome ? "#contacto" : "/#contacto"}
            className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full bg-slate-900 text-white hover:bg-blue-600 dark:bg-white dark:text-black dark:hover:bg-blue-400 dark:hover:text-black transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shadow-sm"
          >
            <span>Hablemos</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile menu trigger & ThemeToggle */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 dark:text-white/70 dark:hover:text-white dark:hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white/95 dark:bg-[#0C0C10]/98 backdrop-blur-2xl border-b border-slate-200 dark:border-white/15 px-6 pt-5 pb-8 space-y-4 mt-2 shadow-2xl shadow-black/10 dark:shadow-black/90"
          >
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-100 dark:bg-white/[0.04] text-xs font-mono text-slate-700 dark:text-white/70 mb-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blue-500 inline-block"></span>
                <span>{profileData.availability.label}</span>
              </div>
            </div>

            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                    link.isActive
                      ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                      : "text-slate-700 hover:text-slate-900 hover:bg-slate-100 dark:text-white/80 dark:hover:text-white dark:hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={isHome ? "#contacto" : "/#contacto"}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 text-sm font-medium py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors shadow-md"
              >
                <span>Iniciar Conversación</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
