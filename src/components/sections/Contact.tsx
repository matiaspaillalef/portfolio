"use client";

import React, { useState } from "react";
import {
  Copy,
  Check,
  Send,
  MessageSquare,
  Sparkles,
  MapPin,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profileData } from "@/data/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(profileData.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Prepara enlace mailto seguro y estructurado
    const mailtoUrl = `mailto:${profileData.contact.email}?subject=${encodeURIComponent(
      `[Contacto Web] ${formData.subject || "Nuevo Proyecto"}`
    )}&body=${encodeURIComponent(
      `Nombre: ${formData.name}\nEmail: ${formData.email}\n\nMensaje:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setStatus("ready");
  };

  return (
    <section id="contacto" className="py-24 sm:py-36 relative border-t border-white/6 overflow-hidden">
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Iniciemos una conversación</span>
              </div>

              <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.08] text-balance">
                ¿Tienes un proyecto en mente?{" "}
                <span className="text-blue-500">Hagámoslo realidad.</span>
              </h2>

              <p className="text-base sm:text-lg text-white/60 leading-relaxed text-balance">
                Disponible para proyectos seleccionados, consultoría técnica frontend, arquitecturas Headless y plataformas a medida.
              </p>
            </div>

            {/* Email Contact Card with Copy button */}
            <div className="p-6 rounded-2xl bg-[#14141C] border border-white/8 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-white/40 block">
                Correo Electrónico Directo
              </span>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href={`mailto:${profileData.contact.email}`}
                  className="text-base sm:text-lg font-mono font-medium text-white hover:text-blue-400 transition-colors truncate"
                >
                  {profileData.contact.email}
                </a>

                <button
                  type="button"
                  onClick={copyEmailToClipboard}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shrink-0"
                  aria-label="Copiar correo al portapapeles"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">¡Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-white/60" />
                      <span>Copiar correo</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links & Location */}
            <div className="space-y-4 pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-white/40 block">
                Redes & Presencia Profesional
              </span>

              <div className="flex flex-wrap items-center gap-3">
                {profileData.contact.github && (
                  <a
                    href={profileData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#13131A] border border-white/8 hover:border-white/20 text-xs font-mono text-white/80 hover:text-white transition-all"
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
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#13131A] border border-white/8 hover:border-white/20 text-xs font-mono text-white/80 hover:text-white transition-all"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                )}

                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#13131A] border border-white/8 text-xs font-mono text-white/50">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span>
                    {profileData.location.city}, {profileData.location.country}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#121217] border border-white/8 shadow-2xl space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/40 pb-2 border-b border-white/6">
                <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
                <span>Enviar Consulta Directa</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-mono text-white/60 block"
                    >
                      Tu Nombre
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Ej. Camila Silva"
                      className="w-full px-4 py-3 rounded-lg bg-[#0C0C10] border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-mono text-white/60 block"
                    >
                      Tu Correo
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="nombre@empresa.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#0C0C10] border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs font-mono text-white/60 block"
                  >
                    Asunto o Tipo de Proyecto
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Ej. Rediseño corporativo / Plataforma Next.js"
                    className="w-full px-4 py-3 rounded-lg bg-[#0C0C10] border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-mono text-white/60 block"
                  >
                    Mensaje o Breve Descripción
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Cuéntame sobre los objetivos, alcance y plazos de tu proyecto..."
                    className="w-full px-4 py-3 rounded-lg bg-[#0C0C10] border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <span>Enviar Mensaje</span>
                  <Send className="w-4 h-4" />
                </button>

                {status === "ready" && (
                  <p className="text-xs font-mono text-emerald-400 text-center py-1">
                    ✓ Preparando mensaje en tu cliente de correo predeterminado...
                  </p>
                )}

                <p className="text-[11px] font-mono text-white/40 text-center pt-1">
                  Respuesta habitual en menos de 24 horas hábiles.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
