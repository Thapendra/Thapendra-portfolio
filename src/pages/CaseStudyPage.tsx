import { Link, useParams } from "react-router-dom";
import { PROJECTS } from "../data/projects";
import { Glyph, StampBadge } from "../components/Glyphs";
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

  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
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
          <div className="case-prev-next">
            <Link to={`/work/${prev.slug}`} className="pill pill-outline pill-sm">
              ← {prev.title}
            </Link>
            <Link to={`/work/${next.slug}`} className="pill pill-outline pill-sm">
              {next.title} →
            </Link>
          </div>
        </div>

        <div className="case-eyebrow-row">
          <span className="case-subtitle">{project.subtitle}</span>
          <div className="case-pills">
            {project.liveUrl && (
              <span className="menu-pill">
                <span className="status-dot" />
                Production
              </span>
            )}
            <span className="menu-pill">{project.year}</span>
            <span className="menu-pill">{project.category}</span>
          </div>
        </div>

        <RevealHeading as="h1" className="case-h1">
          {project.title}
        </RevealHeading>

        <div className="case-hero-row">
          <p className="case-summary">{project.summary}</p>
          <div className="case-stamp">
            <StampBadge
              id={`case-stamp-${project.slug}`}
              text={
                project.liveUrl
                  ? "VISIT LIVE SITE  •  SEE IT IN ACTION  •  "
                  : project.repoUrl
                  ? "VIEW ON GITHUB  •  SOURCE REPO  •  "
                  : "DISCUSS THIS BUILD  •  LET'S TALK  •  "
              }
              href={project.liveUrl ?? project.repoUrl ?? "/inquire"}
              size={128}
              label={
                project.liveUrl
                  ? `Visit ${project.title}`
                  : project.repoUrl
                  ? `Open ${project.title} on GitHub`
                  : "Inquire about this project"
              }
            />
          </div>
        </div>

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
            <span className="mono-label">LINKS</span>
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="case-meta-link"
              >
                GitHub Repo ↗
              </a>
            ) : (
              <Link to="/inquire" className="case-meta-link">
                Ask for walkthrough ↗
              </Link>
            )}
          </div>
        </div>

        <div className="case-hero-media">
          <img
            src={project.image}
            alt={`${project.title} interface preview`}
            width={1400}
            height={763}
            fetchPriority="high"
          />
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

      {(project.video || (project.gallery && project.gallery.length > 0)) && (
        <>
          <Divider />
          <div className="frame case-body-section">
            <div className="case-media-head">
              <span className="mono-label">03 / DEMO REEL &amp; GALLERY</span>
              <h2>See {project.title} in action</h2>
            </div>

            {project.video && (
              <div className="case-video-frame">
                <video
                  src={project.video}
                  poster={project.videoPoster ?? project.image}
                  controls
                  playsInline
                  preload="none"
                />
              </div>
            )}

            {project.gallery && project.gallery.length > 0 && (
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
            )}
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
        <span className="mono-label">NEXT PROJECT</span>
        <Link to={`/work/${next.slug}`} className="case-next-link">
          <span>{next.title}</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
};
