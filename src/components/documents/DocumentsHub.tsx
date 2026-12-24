"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FileText,
  Image as ImageIcon,
  Eye,
  Download,
  Link2,
  Check,
  ExternalLink,
  X,
  Share2,
  FolderOpen,
} from "lucide-react";
import { DocumentCategory, DocumentItem } from "@/types";

interface DocumentsHubProps {
  documents: DocumentItem[];
}

const CATEGORIES: ("Todos" | DocumentCategory)[] = [
  "Todos",
  "Currículum",
  "Académico",
  "Certificados",
];

export function DocumentsHub({ documents }: DocumentsHubProps) {
  const [activeCategory, setActiveCategory] = useState<"Todos" | DocumentCategory>("Todos");
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedPage, setCopiedPage] = useState(false);

  const filteredDocuments =
    activeCategory === "Todos"
      ? documents
      : documents.filter((doc) => doc.category === activeCategory);

  const handleClosePreview = useCallback(() => {
    setPreviewDoc(null);
  }, []);

  useEffect(() => {
    if (!previewDoc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClosePreview();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [previewDoc, handleClosePreview]);

  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  };

  const handleCopyPageLink = async () => {
    const url = `${window.location.origin}/documentos`;
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopiedPage(true);
      setTimeout(() => setCopiedPage(false), 2500);
    }
  };

  const handleCopyDocLink = async (doc: DocumentItem) => {
    const url = `${window.location.origin}${doc.filePath}`;
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopiedId(doc.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  return (
    <div className="space-y-8">
      {/* Toolbar: Category Filter + Share Full Page */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "Todos"
                ? documents.length
                : documents.filter((d) => d.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? "bg-slate-900 text-white dark:bg-blue-600 dark:text-white shadow-sm"
                    : "bg-white/80 dark:bg-white/[0.04] text-slate-600 dark:text-white/70 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-white/50"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopyPageLink}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shrink-0"
        >
          {copiedPage ? (
            <>
              <Check className="w-4 h-4" />
              <span>Enlace copiado</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4" />
              <span>Copiar enlace de documentos</span>
            </>
          )}
        </button>
      </div>

      {/* Documents Grid */}
      {filteredDocuments.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center space-y-3">
          <FolderOpen className="w-8 h-8 text-slate-400 dark:text-white/30 mx-auto" />
          <p className="text-sm text-slate-600 dark:text-white/60">
            No hay documentos disponibles en esta categoría.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocuments.map((doc, index) => {
            const isPdf = doc.fileType === "pdf";
            const isCopied = copiedId === doc.id;

            return (
              <motion.article
                key={doc.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30"
              >
                <div className="space-y-4">
                  {/* Top row: Icon + Badges */}
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                        isPdf
                          ? "bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400"
                          : "bg-violet-500/10 border-violet-500/20 text-violet-600 dark:text-violet-400"
                      }`}
                    >
                      {isPdf ? (
                        <FileText className="w-5 h-5" />
                      ) : (
                        <ImageIcon className="w-5 h-5" />
                      )}
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-white/70 border border-slate-200/80 dark:border-white/10 uppercase">
                        {doc.fileType}
                      </span>
                      <span className="text-slate-400 dark:text-white/40">
                        {doc.fileSize}
                      </span>
                    </div>
                  </div>

                  {/* Category + Title + Description */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      <span>{doc.category}</span>
                      {doc.updatedAt && (
                        <>
                          <span className="text-slate-300 dark:text-white/20">•</span>
                          <span className="text-slate-500 dark:text-white/50">
                            {doc.updatedAt}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white leading-snug">
                      {doc.title}
                    </h2>

                    <p className="text-sm text-slate-600 dark:text-white/60 leading-relaxed">
                      {doc.description}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium bg-slate-900 text-white hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Ver</span>
                  </button>

                  <a
                    href={doc.filePath}
                    download={doc.downloadName}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] dark:text-white border border-slate-200 dark:border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyDocLink(doc)}
                    title="Copiar enlace directo del archivo"
                    aria-label={`Copiar enlace directo de ${doc.title}`}
                    className={`inline-flex items-center justify-center p-2.5 rounded-xl border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isCopied
                        ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] dark:text-white/80 border-slate-200 dark:border-white/10"
                    }`}
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Link2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Document Preview Modal */}
      <AnimatePresence>
        {previewDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClosePreview}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Vista previa de ${previewDoc.title}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl h-[88vh] bg-white dark:bg-[#111116] border border-slate-200 dark:border-white/12 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-[#15151C]">
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
                    {previewDoc.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-white/45 truncate">
                    {previewDoc.downloadName} • {previewDoc.fileSize}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyDocLink(previewDoc)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/80 hover:bg-slate-100 dark:hover:bg-white/[0.12] transition-colors cursor-pointer"
                  >
                    {copiedId === previewDoc.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="hidden sm:inline">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Copiar link</span>
                      </>
                    )}
                  </button>

                  <a
                    href={previewDoc.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/80 hover:bg-slate-100 dark:hover:bg-white/[0.12] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Abrir</span>
                  </a>

                  <a
                    href={previewDoc.filePath}
                    download={previewDoc.downloadName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleClosePreview}
                    aria-label="Cerrar vista previa"
                    className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 dark:text-white/60 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 bg-slate-100 dark:bg-[#0B0B0F] overflow-auto flex items-center justify-center">
                {previewDoc.fileType === "pdf" ? (
                  <iframe
                    src={`${previewDoc.filePath}#view=FitH`}
                    title={previewDoc.title}
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="p-4 sm:p-8 w-full h-full flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewDoc.filePath}
                      alt={previewDoc.title}
                      className="max-w-full max-h-full object-contain rounded-lg shadow-xl border border-slate-200 dark:border-white/10 bg-white"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
