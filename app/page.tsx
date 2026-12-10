import dynamic from "next/dynamic";
import HeaderShell from "@/components/HeaderShell";
import HeroSection from "@/components/HeroSection";
import MetricsStrip from "@/components/MetricsStrip";
import InkDivider from "@/components/InkDivider";
import FloatingDock from "@/components/FloatingDock";

const SectionSkeleton = () => (
  <div
    aria-hidden="true"
    className="w-full h-64 rounded-2xl bg-light-surface-container-low/60 animate-pulse"
  />
);

const ProjectsShowcase = dynamic(
  () => import("@/components/ProjectsShowcase"),
  { loading: () => <SectionSkeleton /> }
);

const ExperienceCraftSection = dynamic(
  () => import("@/components/ExperienceCraftSection"),
  { loading: () => <SectionSkeleton /> }
);

const StorySection = dynamic(() => import("@/components/StorySection"), {
  loading: () => <SectionSkeleton />,
});

const ThoughtsSection = dynamic(() => import("@/components/ThoughtsSection"), {
  loading: () => <SectionSkeleton />,
});

const FooterFinale = dynamic(() => import("@/components/FooterFinale"), {
  loading: () => <SectionSkeleton />,
});

export default function Home() {
  return (
    <div className="min-h-screen bg-light-surface flex flex-col">
      <HeaderShell />

      <main
        id="top"
        className="max-w-6xl mx-auto w-full px-gutter-md md:px-page-margin py-gutter-xl pb-24 flex flex-col gap-section"
      >
        <HeroSection />
        <MetricsStrip />

        <ProjectsShowcase />
        <InkDivider />

        <ExperienceCraftSection />
        <InkDivider />

        <StorySection />
        <InkDivider />

        <ThoughtsSection />
        <FooterFinale />
      </main>

      <FloatingDock />
    </div>
  );
}
