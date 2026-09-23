import SectionHeader from "./SectionHeader";

const recognition = [
  "NPTEL Gold Medal — Introduction to Machine Learning",
  "2nd — Internal Smart India Hackathon",
  "Top 10 — BFF Hackathon, Devfolio × NSUT",
  "400+ DSA problems",
];

export default function Recognition() {
  return (
    <section className="recognition-section">
      <SectionHeader
        number="05"
        eyebrow="RECOGNITION"
        title="Things worth mentioning."
      />

      <div className="recognition-grid">
        {recognition.map(
          (item, index) => (
            <div
              className="recognition-item"
              key={item}
            >
              <span>
                {String(index + 1).padStart(
                  2,
                  "0"
                )}
              </span>

              <p>{item}</p>
            </div>
          )
        )}
      </div>
    </section>
  );
}