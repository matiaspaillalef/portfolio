import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[75vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="inline-block font-mono text-sm px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400">
          Error 404
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
          Página no encontrada
        </h1>

        <p className="text-sm text-slate-600 dark:text-white/60 leading-relaxed">
          El recurso o caso de estudio que buscas no existe o ha sido reubicado.
        </p>

        <div className="pt-2 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-black font-medium text-xs hover:bg-blue-600 dark:hover:bg-blue-400 dark:hover:text-black transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Volver al Inicio</span>
          </Link>
          <Link
            href="/#proyectos"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white dark:bg-[#14141B] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white font-medium text-xs hover:border-slate-400 dark:hover:border-white/30 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Ver Proyectos</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
