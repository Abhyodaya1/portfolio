import { experience } from "@/data/experience";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  return (
    <section
      className="experience-section"
      id="experience"
    >
      <SectionHeader
        number="03"
        eyebrow="EXPERIENCE"
        title="Where I've worked."
      />

      <div className="experience-list">
        {experience.map((item) => (
          <article
            className="experience-item"
            key={`${item.company}-${item.period}`}
          >
            <div className="experience-period">
              {item.period}
            </div>

            <div className="experience-main">
              <h3>{item.role}</h3>

              <div className="experience-company">
                {item.company}
              </div>

              <p>{item.description}</p>

              <div className="experience-tech">
                {item.technologies.map(
                  (technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  )
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}