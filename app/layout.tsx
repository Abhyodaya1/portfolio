import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abhyodaya Pratap Singh — Full-Stack, Mobile & Applied AI Engineer",
  description:
    "Portfolio of Abhyodaya Pratap Singh — Full-Stack, Mobile & Applied AI Engineer. Shipped production Android & iOS apps (-47% launch, 99.9% crash-free), <120 ms p95 legal-tech pipelines, and multi-agent AI & WebRTC systems.",
  keywords: [
    "Abhyodaya Pratap Singh",
    "Full-Stack Engineer",
    "React Native",
    "Applied AI",
    "Next.js",
    "WebRTC",
    "MMMUT Gorakhpur",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${spaceMono.variable} scroll-smooth`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased overflow-x-clip">
        {/* Subtle SVG Washi Paper Grain Overlay (2.8% opacity) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 w-full h-full z-50 opacity-[0.028]"
        >
          <filter id="washi-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves={3}
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#washi-noise)" />
        </svg>

        {children}
      </body>
    </html>
  );
}
