import type { Metadata } from "next";
import "./globals.css";
import ReishiBackground from "@/components/visual/ReishiBackground";
import GetsugaCursor from "@/components/visual/GetsugaCursor";

export const metadata: Metadata = {
  title: "Abhyodaya Pratap Singh — Software Engineer",
  description:
    "Portfolio of Abhyodaya Pratap Singh — Software Engineer building developer tools, realtime systems and AI-powered applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ReishiBackground />
        <GetsugaCursor />
        {children}
      </body>
    </html>
  );
}