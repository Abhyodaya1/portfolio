import { site } from "@/data/site";
import Portrait from "./Portrait";

export default function Hero() {
  return (
    <section
      className="hero"
      id="top"
    >
      <div className="hero-container">

        <div className="hero-meta">
          <span>{site.location}</span>

          <span>
            {site.role.toUpperCase()}
          </span>
        </div>

        <div className="hero-main">

          <div className="hero-content">
            <div className="hero-eyebrow">
              Developer Tools · Realtime Systems · AI
            </div>

            <h1>
              ABHYODAYA
              <br />
              PRATAP
              <br />
              SINGH
            </h1>

            <p className="hero-description">
              {site.tagline}
            </p>
          </div>

          <Portrait />

        </div>

        <div className="hero-footer">
          <span>01 / 06</span>

          <span className="hero-location">
            BUILDING FROM THE LAYER BENEATH THE ABSTRACTION
          </span>

          <span className="scroll-indicator">
            SCROLL ↓
          </span>
        </div>

      </div>
    </section>
  );
}