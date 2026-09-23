import SectionHeader from "./SectionHeader";

const technologies = [
  "TypeScript",
  "JavaScript",
  "Python",
  "C++",
  "C",
  "SQL",
  "React",
  "React Native",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "WebSockets",
  "WebRTC",
  "Socket.IO",
  "Docker",
  "Prisma",
  "TensorFlow",
  "scikit-learn",
];

export default function TechStack() {
  return (
    <section className="tech-section">
      <SectionHeader
        number="06"
        eyebrow="TOOLS"
        title="Things I spend time with."
      />

      <div className="tech-list">
        {technologies.map(
          (technology) => (
            <span key={technology}>
              {technology}
            </span>
          )
        )}
      </div>
    </section>
  );
}