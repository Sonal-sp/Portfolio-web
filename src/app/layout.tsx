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
  title: "Sonal Parmar | Interactive Digital World",
  description: "Explore the interactive 3D miniature digital world of Sonal Parmar — S.Y. B.Tech CSE (Data Science) at DJSCE, systems engineer, and AI builder.",
  keywords: ["Sonal Parmar", "Interactive Digital World", "3D Portfolio", "Three.js", "React Three Fiber", "DJSCE", "Data Science", "mini_redis", "SafeStep"],
  authors: [{ name: "Sonal Parmar" }],
  openGraph: {
    title: "Sonal Parmar | Interactive Digital World",
    description: "One interactive miniature digital planet. Explore Project City, Developer Workspace, AI Research Lab, About Me, and Contact Station.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} h-full overflow-hidden bg-[#DCEEFF] text-slate-900 antialiased selection:bg-violet-200 selection:text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
