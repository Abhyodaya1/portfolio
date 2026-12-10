import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import HeaderShell from "@/components/HeaderShell";
import ThoughtsSection from "@/components/ThoughtsSection";
import FooterFinale from "@/components/FooterFinale";
import FloatingDock from "@/components/FloatingDock";

export default function ThoughtsPage() {
  return (
    <div className="min-h-screen bg-light-surface flex flex-col">
      <HeaderShell />

      <main className="max-w-6xl mx-auto w-full px-gutter-md md:px-page-margin py-gutter-xl pb-24 flex flex-col gap-gutter-xl">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-primary hover:text-vermilion transition-colors duration-state-change"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        <ThoughtsSection titleOnlyCards showFullPageLink={false} />
        <FooterFinale />
      </main>

      <FloatingDock />
    </div>
  );
}
