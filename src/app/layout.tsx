import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { profileData } from "@/data/profile";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profileData.name} — ${profileData.role}`,
  description: `${profileData.name}. ${profileData.subtitle}`,
  keywords: [
    "Matías Paillalef",
    "Full Stack Developer",
    "Creative Designer",
    "Frontend Engineer",
    "Next.js",
    "WordPress Headless",
    "React",
    "TypeScript",
    "Talca Chile",
    "UI/UX Design",
    "Desarrollo Web",
  ],
  authors: [{ name: profileData.name }],
  creator: profileData.name,
  metadataBase: new URL("https://matiaspaillalef.dev"),
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "https://matiaspaillalef.dev",
    siteName: `${profileData.name} — Portafolio Profesional`,
    title: `${profileData.name} — ${profileData.role}`,
    description: profileData.subtitle,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} — ${profileData.role}`,
    description: profileData.subtitle,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#0B0B0D] text-[#F4F4F6] selection:bg-blue-500/30 selection:text-white">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
