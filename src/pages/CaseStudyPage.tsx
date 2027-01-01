import { Link, useParams } from "react-router-dom";
import { PROJECTS } from "../data/projects";
import { ProjectEvidence, VisionExample } from "../components/ProjectEvidence";
import { Glyph } from "../components/Glyphs";
import { RevealBlock, RevealHeading } from "../components/RevealHeading";
import { Divider } from "../components/DraftingFrame";

export const CaseStudyPage = () => {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? PROJECTS[idx] : null;

  if (!project) {
    return (
      <section className="page-section">
        <div className="frame">
          <h1 className="display-heading">Case study not found.</h1>
          <div style={{ marginTop: 28 }}>
            <Link to="/work" className="pill pill-signal">
              ← Browse all work
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const discuss = `/inquire?intent=role&project=${project.slug}`;
  const previous = PROJECTS[(idx + PROJECTS.length - 1) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <article className="case-page">
      <div className="frame case-top">
        <div className="case-control-bar">
          <Link to="/work" className="pill pill-outline pill-sm">
            ← All work
          </Link>
          <span className="mono-label">
            CASE 0{idx + 1} / 0{PROJECTS.length}
          </span>
          <Link to={discuss} className="pill pill-outline pill-sm">Discuss a role ↗</Link>
        </div>

        <div className="case-eyebrow-row">
          <span className="evidence-tag">{project.status}</span>
          <span className="mono-label">{project.role}</span>
        </div>
        <RevealHeading as="h1" className="case-h1">{project.title}</RevealHeading>
        <p className="case-pitch">{project.contribution}</p>
        <div className="case-dock" aria-hidden="true" />
        <ProjectEvidence project={project} />
        {project.slug === "traffiq" && <VisionExample />}

        {/* 5-column hairline metadata strip (JAB.DEV signature) */}
        <div className="case-meta-strip">
          <div>
            <span className="mono-label">CONTEXT</span>
            <strong>{project.context}</strong>
          </div>
          <div>
            <span className="mono-label">ROLE</span>
            <strong>{project.role}</strong>
          </div>
          <div>
            <span className="mono-label">YEAR</span>
            <strong>{project.year}</strong>
          </div>
          <div>
            <span className="mono-label">INDUSTRY</span>
            <strong>{project.industry}</strong>
          </div>
          <div>
            <span className="mono-label">PREVIOUS CASE</span>
            <Link to={`/work/${previous.slug}`} className="case-meta-link">← {previous.title}</Link>
          </div>
        </div>
      </div>

      <Divider />

      <div className="frame case-body-section">
        <RevealBlock className="case-problem-grid">
          <span className="mono-label">01 / PROBLEM</span>
          <p className="case-problem-copy">{project.problem}</p>
        </RevealBlock>
      </div>

      <Divider />

      {/* Sticky left narrative + right 2-col alternating acid-lime/dark bento cards */}
      <div className="frame case-body-section">
        <div className="case-solution-grid">
          <div className="case-solution-sticky">
            <span className="mono-label">02 / SOLUTION</span>
            <h2>How I built it</h2>
            <p>{project.solutionLead}</p>
          </div>

          <div className="case-bento-grid">
            {project.solutionCards.map((card) => (
              <RevealBlock
                key={card.num}
                className={`case-bento-card ${card.accent === "lime" ? "is-lime" : ""}`}
              >
                <div className="case-bento-top">
                  <span className="mono-label">{card.num}</span>
                  <Glyph kind={card.glyph} size={28} />
                </div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>

      {project.gallery && project.gallery.length > 0 && (
        <>
          <Divider />
          <div className="frame case-body-section">
            <div className="case-media-head">
              <span className="mono-label">03 / WALKTHROUGH</span>
              <h2>See {project.title} in action</h2>
            </div>

            <div className="case-gallery-grid">
              {project.gallery.map((item) => (
                <figure key={item.src} className="case-gallery-card">
                  <img
                    src={item.src}
                    alt={item.caption}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                  />
                  <figcaption className="mono-label">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </>
      )}

      <Divider />

      <div className="frame case-body-section">
        <div className="case-problem-grid">
          <span className="mono-label">
            {project.video || project.gallery?.length ? "04" : "03"} / TECH &amp; TOOLS
          </span>
          <div className="case-tools-row">
            {project.tools.map((tool) => (
              <span key={tool} className="proof-pill">
                <span className="proof-pill-dot" aria-hidden="true" />
                <strong>{tool}</strong>
              </span>
            ))}
          </div>
        </div>
      </div>

      <Divider />

      <div className="frame case-next-banner">
        <div className="case-actions">
          <Link className="pill pill-signal" to={discuss}>Discuss a role ↗</Link>
          <Link className="pill pill-outline" to="/resume">View résumé</Link>
        </div>
        <span className="mono-label">NEXT PROJECT</span>
        <Link to={`/work/${next.slug}`} className="case-next-link">
          <span>{next.title}</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
};
