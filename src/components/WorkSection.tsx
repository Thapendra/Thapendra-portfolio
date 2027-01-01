import { Link } from "react-router-dom";
import { PROJECTS } from "../data/projects";
import { Glyph } from "./Glyphs";
import { GuidoPreview } from "./GuidoPreview";
import { RevealBlock, RevealHeading } from "./RevealHeading";

const selectedProjects = ["guido", "traffiq"].flatMap(slug => PROJECTS.filter(p => p.slug === slug));

export const WorkSection = () => (
  <section id="work" className="work-section">
    <div className="frame">
      <div className="section-meta-row">
        <span className="mono-label">01 / Project files</span>
        <Link to="/work" className="pill pill-outline pill-sm">All projects ({PROJECTS.length}) ↗</Link>
      </div>
      <div className="work-title">
        <RevealHeading>Selected work <Glyph kind="star4" size="0.63em" className="heading-glyph-swap" /></RevealHeading>
        <span className="pip-note">
          Pip shows you the site.<br />Guido shows you campus.
          <svg viewBox="0 0 80 58" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
            <path d="M75 4 Q68 46 7 47 M23 32 L5 47 L26 54" />
          </svg>
        </span>
      </div>

      {selectedProjects.map(project => (
        <RevealBlock key={project.slug} className="feature-row" delay={60}>
          <article className="feature" data-detect={project.slug.toUpperCase()}>
            <div className="feature-info">
              <span className="evidence-tag">{project.status}</span>
              <h3>{project.title}</h3>
              <p className="feature-hook">{project.question}</p>
              <p>{project.contribution}</p>
              <small>{project.role}</small>
              <Link className="example-link" to={`/work/${project.slug}`}>{project.action} ↗</Link>
            </div>
            {project.video ? <GuidoPreview project={project} /> : (
              <Link className="feature-map" to={`/work/${project.slug}`} aria-label="Explore the TRAFFIQ simulation">
                <img src={project.image} alt="Illustrated traffic network in Hyderabad" width={1280} height={720} loading="lazy" />
                <span>SUMO · Simulation study ↗</span>
              </Link>
            )}
          </article>
        </RevealBlock>
      ))}
    </div>
  </section>
);
