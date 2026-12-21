import type { Metadata } from "next";
import MusicToggleWithToast from "@/app/_components/music-toast";
import CustomCursor from "@/components/custom-cursor";
import Navbar from "@/components/navbar";
import { PreloaderProvider } from "@/components/preloader";
import { CONFIG } from "@/config";
import { FONT_MONTSERRAT, FONT_POPPINS } from "@/constant/font";
import { env } from "@/env";

import "./globals.css";

const fullName = `${CONFIG.name.first} ${CONFIG.name.last}`.trim();
const siteDescription = `${fullName} — ${CONFIG.role} portfolio showcasing projects, skills, and background.`;

// Inline script to default to dark mode before hydration unless user chose light
const ThemeInitScript = () => (
  <script
    // biome-ignore lint/security/noDangerouslySetInnerHtml: static inline theme initialization script
    dangerouslySetInnerHTML={{
      __html: `
        (function() {
          var stored = localStorage.getItem('theme');
          var isDark = stored ? stored === 'dark' : true;
          document.documentElement.classList.toggle('dark', isDark);
        })();
      `,
    }}
  />
);

export const metadata: Metadata = {
  title: "Portfolio",
  description: siteDescription,
  openGraph: {
    title: "Portfolio",
    description: siteDescription,
    url: env.NEXT_PUBLIC_PORTFOLIO_URL,
    images: [
      {
        url: `${env.NEXT_PUBLIC_PORTFOLIO_URL}/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "Portfolio",
      },
    ],
  },

  twitter: {
    title: "Portfolio",
    description: siteDescription,
    images: [`${env.NEXT_PUBLIC_PORTFOLIO_URL}/og-image.webp`],
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <ThemeInitScript />
      </head>
      <body
        className={`${FONT_MONTSERRAT.variable} ${FONT_POPPINS.variable} antialiased`}
      >
        <PreloaderProvider>
          <CustomCursor />
          <Navbar />
          {children}
          <MusicToggleWithToast />
        </PreloaderProvider>
      </body>
    </html>
  );
}
