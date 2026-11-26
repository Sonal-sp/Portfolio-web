import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sonal Parmar | A World Built by Curiosity — Interactive 3D City",
  description: "Explore the interactive 3D miniature city of Sonal Parmar—curious engineer, S.Y. B.Tech CSE (Data Science) at DJSCE, building systems, AI pipelines, and spatial experiences.",
  keywords: ["Sonal Parmar", "3D Portfolio", "Three.js", "DJSCE", "Data Science", "A World Built by Curiosity", "mini_redis", "SafeStep", "Nova AI"],
  authors: [{ name: "Sonal Parmar" }],
  openGraph: {
    title: "Sonal Parmar | A World Built by Curiosity",
    description: "An interactive 3D miniature world built by curiosity. S.Y. B.Tech CSE (Data Science) at DJSCE.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} bg-sky-200 text-pastel-charcoal antialiased selection:bg-pastel-lavender selection:text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
