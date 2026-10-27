import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { ScrollToTopButton } from "@/components/ui/ScrollToTop";
import { profileData } from "@/data/profile";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-slate-200 dark:border-white/[0.08] bg-slate-100 dark:bg-[#0A0A0C] text-slate-600 dark:text-white/60 text-xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 mb-16">
          {/* Column 1: Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <Logo size={28} />
              <span className="text-slate-900 dark:text-white font-semibold tracking-tight text-sm">
                {profileData.name}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-white/50 max-w-sm leading-relaxed">
              {profileData.role}. Enfoque multidisciplinario entre diseño visual,
              arquitectura frontend y soluciones full stack escalables.
            </p>
            <div className="pt-2 flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-white/40">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              <span>
                {profileData.location.city}, {profileData.location.country} • CLT (UTC-3)
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-white/30">
              Navegación
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/projects"
                  className="hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Catálogo de Proyectos</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    35
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/#proyectos"
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Proyectos Destacados
                </Link>
              </li>
              <li>
                <Link
                  href="/#sobre-mi"
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Trayectoria & Sobre Mí
                </Link>
              </li>
              <li>
                <Link
                  href="/#tecnologias"
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Stack Tecnológico
                </Link>
              </li>
              <li>
                <Link
                  href="/#contacto"
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Canales de Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Connect */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-white/30">
              Conexión
            </h4>
            <div className="space-y-2">
              <a
                href={`mailto:${profileData.contact.email}`}
                className="flex items-center gap-2 text-sm text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
              >
                <Mail className="w-4 h-4 text-slate-400 dark:text-white/40 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                <span className="font-mono text-xs truncate">
                  {profileData.contact.email}
                </span>
              </a>

              <div className="flex items-center gap-3 pt-3">
                {profileData.contact.github && (
                  <a
                    href={profileData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-white dark:bg-[#14141B] border border-slate-200 dark:border-white/8 hover:border-slate-300 dark:hover:border-white/20 text-slate-700 dark:text-white/70 hover:text-slate-900 dark:hover:text-white transition-all shadow-xs"
                    aria-label="Perfil de GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
                {profileData.contact.linkedin && (
                  <a
                    href={profileData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-white dark:bg-[#14141B] border border-slate-200 dark:border-white/8 hover:border-slate-300 dark:hover:border-white/20 text-slate-700 dark:text-white/70 hover:text-slate-900 dark:hover:text-white transition-all shadow-xs"
                    aria-label="Perfil de LinkedIn"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500 dark:text-white/40">
          <div>
            © {currentYear} {profileData.name}. Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-6">
            <span>Next.js 16 • Tailwind CSS 4 • Motion</span>
            <ScrollToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
