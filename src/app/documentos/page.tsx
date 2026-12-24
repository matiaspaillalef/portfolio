import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileCheck2 } from "lucide-react";
import { documentsData } from "@/data/documents";
import { profileData } from "@/data/profile";
import { DocumentsHub } from "@/components/documents/DocumentsHub";

export const metadata: Metadata = {
  title: `Documentos y Certificados | ${profileData.name}`,
  description:
    "Repositorio directo para visualizar y descargar currículum vitae, título profesional y certificados de Matías Paillalef.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function DocumentosPage() {
  return (
    <main className="min-h-screen pt-28 pb-24">
      {/* Top Header / Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-slate-900 dark:text-white/50 dark:hover:text-white transition-colors p-1 -ml-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al Inicio</span>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-slate-200 dark:border-white/8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-xs font-mono text-blue-600 dark:text-blue-400">
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Documentación Profesional</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.05]">
              Documentos y <span className="text-gradient">Certificados</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-white/70 leading-relaxed text-balance">
              Acceso directo para visualizar en línea, descargar o compartir los
              documentos profesionales, académicos y certificados de{" "}
              {profileData.name}.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-6 sm:gap-8 self-start lg:self-auto font-mono text-xs">
            <div className="space-y-1">
              <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white block">
                {documentsData.length}
              </span>
              <span className="text-slate-400 dark:text-white/40 uppercase tracking-wider text-[11px]">
                Archivos
              </span>
            </div>
            <div className="w-[1px] h-10 bg-slate-200 dark:bg-white/10" />
            <div className="space-y-1">
              <span className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 block">
                PDF / PNG
              </span>
              <span className="text-slate-400 dark:text-white/40 uppercase tracking-wider text-[11px]">
                Formatos
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Documents Hub */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <DocumentsHub documents={documentsData} />
      </section>
    </main>
  );
}
