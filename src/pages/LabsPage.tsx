import { Link } from "react-router-dom";
import { LABS } from "../data/labs";
import { Glyph } from "../components/Glyphs";
import { RevealHeading } from "../components/RevealHeading";

export const LabsPage = () => (
  <section className="page-section">
    <div className="frame">
      <div className="page-top-nav">
        <Link to="/" className="pill pill-outline pill-sm">
          ← Back home
        </Link>
        <span className="mono-label">OPEN SOURCE &amp; AI</span>
      </div>

      <RevealHeading as="h1">
        LABS<Glyph kind="dots" size="0.45em" className="heading-glyph-swap" />
      </RevealHeading>

      <p className="page-lead">
        Starter templates, architectural experiments, and AI engineering sandboxes published to
        test ideas fast and share useful patterns.
      </p>

      <div className="labs-grid">
        {LABS.map((lab) => (
          <article
            key={lab.slug}
            className={`lab-card ${lab.accent === "lime" ? "is-lime" : ""}`}
          >
            <div className="lab-card-top">
              <span className="lab-badge">
                <span className="status-dot" />
                {lab.badge}
              </span>
              <Glyph kind={lab.accent === "lime" ? "starburst" : "atom"} size={28} />
            </div>
            <h2 className="lab-title">{lab.title}</h2>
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
          </article>
        ))}
      </div>
    </div>
  </section>
);
