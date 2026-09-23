import { site } from "@/data/site";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  return (
    <section
      className="contact-section"
      id="contact"
    >
      <SectionHeader
        number="07"
        eyebrow="CONTACT"
        title="Let's build something."
      />

      <div className="contact-main">

        <a
          href={`mailto:${site.email}`}
          className="contact-email"
        >
          {site.email}
        </a>

        <div className="contact-links">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

      </div>
    </section>
  );
}