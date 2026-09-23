import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="project-card">

      <div className="project-card-top">
        <span className="project-number">
          {project.number}
        </span>

        <span
          className={`project-status status-${project.status}`}
        >
          {project.status}
        </span>
      </div>

      <div className="project-card-content">

        <div className="project-category">
          {project.category}
        </div>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-technologies">
          {project.technologies.map(
            (technology) => (
              <span key={technology}>
                {technology}
              </span>
            )
          )}
        </div>

      </div>

      {project.href && (
        <a
          className="project-link"
          href={project.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title}`}
        >
          ↗
        </a>
      )}

    </article>
  );
}