import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[75vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="inline-block font-mono text-sm px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400">
          Error 404
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Página no encontrada
        </h1>

        <p className="text-sm text-white/60 leading-relaxed">
          El recurso o caso de estudio que buscas no existe o ha sido reubicado.
        </p>

        <div className="pt-2 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black font-medium text-xs hover:bg-blue-400 hover:text-black transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Volver al Inicio</span>
          </Link>
          <Link
            href="/#proyectos"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#14141B] border border-white/10 text-white font-medium text-xs hover:border-white/30 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Ver Proyectos</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
