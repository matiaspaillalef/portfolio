"use client";

import React from "react";
import {
  ReactLogo,
  NextjsLogo,
  TypeScriptLogo,
  JavaScriptLogo,
  TailwindLogo,
  NodeLogo,
  PHPLogo,
  LaravelLogo,
  WordPressLogo,
  ShopifyLogo,
  WooCommerceLogo,
  AWSLogo,
  MySQLLogo,
  FigmaLogo,
  GitLogo,
  GitHubLogo,
  VercelLogo,
  GraphQLLogo,
  DockerLogo,
} from "@/components/ui/TechLogos";

interface TechItem {
  name: string;
  category: string;
  logo: React.ComponentType<{ className?: string }>;
  accentColor: string;
}

const track1: TechItem[] = [
  { name: "Next.js", category: "React Framework", logo: NextjsLogo, accentColor: "#000000" },
  { name: "React", category: "UI Library", logo: ReactLogo, accentColor: "#61DAFB" },
  { name: "TypeScript", category: "Typed JS", logo: TypeScriptLogo, accentColor: "#3178C6" },
  { name: "Tailwind CSS", category: "Utility Styling", logo: TailwindLogo, accentColor: "#38BDF8" },
  { name: "WordPress", category: "Headless & CMS", logo: WordPressLogo, accentColor: "#21759B" },
  { name: "Shopify", category: "eCommerce Liquid", logo: ShopifyLogo, accentColor: "#95BF47" },
  { name: "Laravel", category: "PHP Framework", logo: LaravelLogo, accentColor: "#FF2D20" },
  { name: "Node.js", category: "Runtime & APIs", logo: NodeLogo, accentColor: "#5FA04E" },
  { name: "JavaScript", category: "Core Web ES6+", logo: JavaScriptLogo, accentColor: "#F7DF1E" },
  { name: "Figma", category: "UI/UX & Systems", logo: FigmaLogo, accentColor: "#F24E1E" },
];

const track2: TechItem[] = [
  { name: "AWS", category: "Cloud & EC2/S3", logo: AWSLogo, accentColor: "#FF9900" },
  { name: "MySQL", category: "Relational DB", logo: MySQLLogo, accentColor: "#00758F" },
  { name: "WooCommerce", category: "Online Stores", logo: WooCommerceLogo, accentColor: "#96588A" },
  { name: "PHP", category: "Backend Engine", logo: PHPLogo, accentColor: "#777BB4" },
  { name: "GraphQL", category: "Data Query API", logo: GraphQLLogo, accentColor: "#E10098" },
  { name: "Docker", category: "Containers", logo: DockerLogo, accentColor: "#2496ED" },
  { name: "Git", category: "Version Control", logo: GitLogo, accentColor: "#F05032" },
  { name: "GitHub", category: "CI/CD & Repos", logo: GitHubLogo, accentColor: "#808080" },
  { name: "Vercel", category: "Edge Cloud", logo: VercelLogo, accentColor: "#000000" },
  { name: "Next.js", category: "App Router & SSR", logo: NextjsLogo, accentColor: "#000000" },
];

function TechCard({ item }: { item: TechItem }) {
  const LogoComponent = item.logo;
  return (
    <div className="group relative flex items-center gap-3.5 px-4 sm:px-5 py-3 rounded-2xl bg-white dark:bg-[#13131A] border border-slate-200 dark:border-white/8 hover:border-blue-500/40 dark:hover:border-blue-500/40 shadow-xs hover:shadow-lg transition-all duration-300 shrink-0 select-none cursor-default">
      {/* Icon Frame */}
      <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/6 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
        <LogoComponent className="w-5 h-5 sm:w-6 sm:h-6 transition-transform" />
      </div>

      {/* Texts */}
      <div className="flex flex-col text-left pr-2">
        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {item.name}
        </span>
        <span className="text-[10px] sm:text-[11px] font-mono text-slate-500 dark:text-white/40 tracking-wider">
          {item.category}
        </span>
      </div>

      {/* Subtle indicator dot */}
      <span
        className="w-1.5 h-1.5 rounded-full opacity-60 group-hover:opacity-100 transition-opacity ml-1 shrink-0"
        style={{ backgroundColor: item.accentColor }}
      />
    </div>
  );
}

export function TechMarquee() {
  // Duplicamos los arrays para lograr scroll infinito sin saltos
  const duplicatedTrack1 = [...track1, ...track1];
  const duplicatedTrack2 = [...track2, ...track2];

  return (
    <div className="relative w-full overflow-hidden py-4 space-y-4">
      {/* Side gradient blur masks */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent dark:from-[#0b0b0d] dark:via-[#0b0b0d]/80 dark:to-transparent z-10 transition-colors"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent dark:from-[#0b0b0d] dark:via-[#0b0b0d]/80 dark:to-transparent z-10 transition-colors"
        aria-hidden="true"
      />

      {/* Track 1: Izquierda a derecha */}
      <div className="flex w-full overflow-hidden">
        <div className="animate-marquee-left flex gap-3 sm:gap-4 shrink-0 items-center">
          {duplicatedTrack1.map((item, idx) => (
            <TechCard key={`track1-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      {/* Track 2: Derecha a izquierda */}
      <div className="flex w-full overflow-hidden">
        <div className="animate-marquee-right flex gap-3 sm:gap-4 shrink-0 items-center">
          {duplicatedTrack2.map((item, idx) => (
            <TechCard key={`track2-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
