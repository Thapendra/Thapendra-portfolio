import { Link } from "react-router-dom";
import { LABS } from "../data/labs";
import { Glyph } from "./Glyphs";
import { RevealBlock, RevealHeading } from "./RevealHeading";

export const LabsSection = () => {
  return (
    <section id="labs" className="labs-section">
      <div className="frame">
        <div className="section-meta-row">
          <span className="mono-label">05 / LABS &amp; EXPERIMENTS</span>
          <span className="mono-label">OPEN SOURCE &amp; AI</span>
        </div>

        <RevealHeading ariaLabel="Labs">
          <span aria-hidden="true">
            LABS<Glyph kind="dots" size="0.45em" className="heading-dots-tail" />
          </span>
        </RevealHeading>

        <div className="labs-grid">
          {LABS.map((lab, i) => (
            <RevealBlock
              key={lab.slug}
              delay={i * 90}
              className={`lab-card ${lab.accent === "lime" ? "is-lime" : ""}`}
            >
              <div className="lab-card-top">
                <span className="lab-badge">
                  <span className="status-dot" />
                  {lab.badge}
                </span>
                <Glyph kind={lab.accent === "lime" ? "starburst" : "atom"} size={28} />
              </div>

              <h3 className="lab-title">{lab.title}</h3>
              <p className="lab-summary">{lab.summary}</p>

              <div className="lab-tags">
                {lab.stack.map((t) => (
                  <span key={t} className="lab-tag">
                    {t}
                  </span>
                ))}
              </div>

              <div className="lab-links">
                <a
                  href={lab.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="lab-link-btn"
                >
                  GitHub ↗
                </a>
                {lab.demoUrl && (
                  <Link to={lab.demoUrl} className="lab-link-btn">
                    Live preview ↗
                  </Link>
                )}
              </div>
            </RevealBlock>
          ))}
        </div>

        <div className="work-footer-cta">
          <Link to="/labs" className="pill pill-outline">
            Explore Labs <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
