"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className="flex items-center gap-1.5 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded p-1"
      aria-label="Volver arriba"
    >
      <span>Subir</span>
      <ArrowUp className="w-3.5 h-3.5" />
    </button>
  );
}
