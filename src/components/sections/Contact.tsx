"use client";

import React, { useState } from "react";
import {
  Copy,
  Check,
  Send,
  MessageSquare,
  Sparkles,
  MapPin,
  Loader2,
  AlertCircle,
  MailCheck,
  RefreshCw,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profileData } from "@/data/profile";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(profileData.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Ocurrió un problema al enviar tu mensaje."
        );
      }

      setStatus("success");
      setStatusMessage(
        data.message ||
          "Tu mensaje ha sido enviado correctamente y te hemos enviado una confirmación a tu correo."
      );
    } catch (err: unknown) {
      setStatus("error");
      setStatusMessage(
        err instanceof Error
          ? err.message
          : "No pudimos enviar tu mensaje. Puedes escribir directamente a " +
              profileData.contact.email
      );
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      honeypot: "",
    });
    setStatus("idle");
    setStatusMessage("");
  };

  return (
    <section
      id="contacto"
      className="py-24 sm:py-36 relative border-t border-slate-200 dark:border-white/6 overflow-hidden transition-colors"
    >
      {/* Background ambient lighting */}
      <div
        className="ambient-glow bg-blue-600/10 w-[600px] h-[600px] bottom-0 right-0"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Call to Action */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-600 dark:text-blue-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Iniciemos una conversación</span>
              </div>

              <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] text-balance transition-colors">
                ¿Tienes un proyecto en mente?{" "}
                <span className="text-blue-600 dark:text-blue-500">Hagámoslo realidad.</span>
              </h2>

              <p className="text-base sm:text-lg text-slate-600 dark:text-white/60 leading-relaxed text-balance transition-colors">
                Disponible para proyectos seleccionados, consultoría técnica frontend,
                arquitecturas Headless y plataformas web a medida.
              </p>
            </div>

            {/* Email Contact Card with Copy button */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#14141C] border border-slate-200 dark:border-white/8 space-y-4 shadow-sm dark:shadow-none transition-colors">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-white/40 block">
                Correo Electrónico Personal Directo
              </span>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href={`mailto:${profileData.contact.email}`}
                  className="text-base sm:text-lg font-mono font-medium text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate"
                >
                  {profileData.contact.email}
                </a>

                <button
                  type="button"
                  onClick={copyEmailToClipboard}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shrink-0"
                  aria-label="Copiar correo al portapapeles"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-500 font-medium">¡Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500 dark:text-white/60" />
                      <span>Copiar correo</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links & Location */}
            <div className="space-y-4 pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-white/40 block">
                Redes & Presencia Profesional
              </span>

              <div className="flex flex-wrap items-center gap-3">
                {profileData.contact.github && (
                  <a
                    href={profileData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#13131A] border border-slate-200 dark:border-white/8 hover:border-slate-300 dark:hover:border-white/20 text-xs font-mono text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white transition-all shadow-xs"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}

                {profileData.contact.linkedin && (
                  <a
                    href={profileData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#13131A] border border-slate-200 dark:border-white/8 hover:border-slate-300 dark:hover:border-white/20 text-xs font-mono text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white transition-all shadow-xs"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                )}

                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#13131A] border border-slate-200 dark:border-white/8 text-xs font-mono text-slate-600 dark:text-white/50 shadow-xs">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <span>
                    {profileData.location.city}, {profileData.location.country}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-2xl bg-white dark:bg-[#121217] border border-slate-200 dark:border-white/8 shadow-xl dark:shadow-2xl space-y-6 transition-colors">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/6 transition-colors">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-white/40">
                  <MessageSquare className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Enviar Consulta Directa</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Envíos habilitados</span>
                </span>
              </div>

              {/* SUCCESS STATE CARD */}
              {status === "success" ? (
                <div className="py-8 space-y-6 text-center animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 shadow-xl shadow-emerald-500/10">
                    <MailCheck className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                      ¡Mensaje enviado con éxito!
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-white/70 max-w-md mx-auto leading-relaxed">
                      Tu consulta ha llegado a mi correo personal (
                      <span className="text-blue-600 dark:text-blue-400 font-mono text-xs">
                        {profileData.contact.email}
                      </span>
                      ) y hemos enviado una confirmación con copia a tu correo.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0E0E14] border border-slate-200 dark:border-white/6 text-left max-w-md mx-auto font-mono text-xs space-y-1.5">
                    <div className="text-slate-500 dark:text-white/40">Remitente: <span className="text-slate-900 dark:text-white">{formData.name}</span></div>
                    <div className="text-slate-500 dark:text-white/40">Asunto: <span className="text-slate-900 dark:text-white">{formData.subject || "Nuevo Proyecto"}</span></div>
                    <div className="text-slate-500 dark:text-white/40">Destino: <span className="text-emerald-600 dark:text-emerald-400">{profileData.contact.email}</span></div>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-800 dark:text-white transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Enviar otro mensaje</span>
                  </button>
                </div>
              ) : (
                /* FORM */
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot anti-spam oculto */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="hp_field">No llenar este campo:</label>
                    <input
                      id="hp_field"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={(e) =>
                        setFormData({ ...formData, honeypot: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="name"
                        className="text-xs font-mono text-slate-700 dark:text-white/60 block"
                      >
                        Tu Nombre *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        disabled={status === "submitting"}
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Ej. Camila Silva"
                        className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-[#0C0C10] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="email"
                        className="text-xs font-mono text-slate-700 dark:text-white/60 block"
                      >
                        Tu Correo *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        disabled={status === "submitting"}
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="nombre@empresa.com"
                        className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-[#0C0C10] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="subject"
                      className="text-xs font-mono text-slate-700 dark:text-white/60 block"
                    >
                      Asunto o Tipo de Proyecto *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      required
                      disabled={status === "submitting"}
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="Ej. Rediseño corporativo / Plataforma Next.js"
                      className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-[#0C0C10] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="message"
                      className="text-xs font-mono text-slate-700 dark:text-white/60 block"
                    >
                      Mensaje o Requerimientos *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      disabled={status === "submitting"}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Cuéntame sobre los objetivos, alcance y plazos de tu proyecto..."
                      className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-[#0C0C10] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none disabled:opacity-50"
                    />
                  </div>

                  {/* ERROR ALERT */}
                  {status === "error" && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-600 dark:text-red-300">
                      <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                      <div className="space-y-1">
                        <p>{statusMessage}</p>
                        <p className="text-[11px] text-red-500/80">
                          También puedes escribir directamente a{" "}
                          <a
                            href={`mailto:${profileData.contact.email}`}
                            className="underline font-mono"
                          >
                            {profileData.contact.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-medium text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 shadow-lg shadow-blue-600/20"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Enviando mensaje a {profileData.contact.email}...</span>
                      </>
                    ) : (
                      <>
                        <span>Enviar Mensaje</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-white/40 pt-1">
                    <span>Respuesta en &lt;24 horas hábiles</span>
                    <span className="truncate">Llega a: {profileData.contact.email}</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
