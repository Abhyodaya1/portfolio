import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Story from "@/components/Story";
import Recognition from "@/components/Recognition";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Navigation />

      <Hero />

      <Projects />

      <Experience />

      <Story />

      <Recognition />

      <TechStack />

      <Contact />

      <footer className="site-footer">
        <span>
          © {new Date().getFullYear()} Abhyodaya
          Pratap Singh
        </span>

        <span>
          BUILT WITH NEXT.JS · TYPESCRIPT
        </span>
      </footer>
    </main>
  );
}