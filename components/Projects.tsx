import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeader from "./SectionHeader";

export default function Projects() {
  const featuredProjects =
    projects.filter(
      (project) => project.featured
    );

  const experiments =
    projects.filter(
      (project) => !project.featured
    );

  return (
    <section
      className="projects-section"
      id="work"
    >
      <SectionHeader
        number="02"
        eyebrow="SELECTED WORK"
        title="Things I've built."
        description="Products, systems and experiments across mobile development, realtime communication, backend infrastructure, distributed systems and machine learning."
      />

      <div className="projects-grid">
        {featuredProjects.map(
          (project) => (
            <ProjectCard
              key={project.number}
              project={project}
            />
          )
        )}
      </div>

      <div className="experiments">
        <div className="experiments-header">
          <span>OTHER WORK</span>

          <span>
            {String(experiments.length).padStart(
              2,
              "0"
            )}{" "}
            EXPERIMENTS
          </span>
        </div>

        <div className="experiments-list">
          {experiments.map((project) => (
            <ProjectCard
              key={project.number}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}