import { useState } from "react";
import { PROFILE } from "../data/profile";
import { Glyph } from "./Glyphs";

/**
 * Full-bleed acid-lime tech marquee (JAB.DEV) + Pause/Play accessibility button (leandropuca.it).
 */
export const TechMarquee = () => {
  const [paused, setPaused] = useState(false);
  const items = [...PROFILE.techStack, ...PROFILE.techStack];

  return (
    <section
      className={`tech-marquee-band ${paused ? "is-paused" : ""}`}
      aria-label="Technical stack"
    >
      <div className="tech-marquee-viewport">
        <div className="marquee-track tech-marquee-track">
          {items.map((tech, i) => (
            <span key={`${tech}-${i}`} className="tech-marquee-item">
              <Glyph kind="star4" size="0.62em" className="tech-marquee-star" />
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="marquee-pause-btn"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Resume tech marquee" : "Pause tech marquee"}
      >
        {paused ? "▶ Play" : "❚❚ Pause"}
      </button>
    </section>
  );
};
