import { Link } from "react-router-dom";
import { PROJECTS } from "../data/projects";
import { Glyph } from "./Glyphs";
import { ProjectGrid } from "./ProjectGrid";
import { RevealHeading } from "./RevealHeading";

const selectedProjects = ["guido", "traffiq"].flatMap((slug) =>
  PROJECTS.filter((project) => project.slug === slug)
);

export const WorkSection = () => (
  <section id="work" className="work-section">
    <div className="frame">
      <div className="section-meta-row">
        <span className="mono-label">01 / Selected work</span>
        <Link to="/work" className="pill pill-outline pill-sm">
          All projects ({PROJECTS.length}) ↗
        </Link>
      </div>
      <RevealHeading>
        My work <Glyph kind="star4" size="0.66em" className="heading-glyph-swap" />
      </RevealHeading>
      <ProjectGrid projects={selectedProjects} heading="h3" />
    </div>
  </section>
);
