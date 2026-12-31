import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "../data/projects";
import { ProjectGrid } from "../components/ProjectGrid";
import { Glyph } from "../components/Glyphs";
import { RevealHeading } from "../components/RevealHeading";

export const WorkArchivePage = () => {
  const [selected, setSelected] = useState<ProjectCategory>("All");

  const filtered = useMemo(() => {
    if (selected === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(selected));
  }, [selected]);

  return (
    <section className="page-section">
      <div className="frame">
        <div className="page-top-nav">
          <Link to="/" className="pill pill-outline pill-sm">
            ← Back home
          </Link>
          <span className="mono-label">
            ARCHIVE · 0{filtered.length} / 0{PROJECTS.length}
          </span>
        </div>

        <RevealHeading as="h1">
          All projects <Glyph kind="star4" size="0.66em" className="heading-glyph-swap" />
        </RevealHeading>

        <p className="page-lead">
          Explore a trading journal, a traffic simulator and two campus robotics projects.
        </p>

        <div className="filter-row" aria-label="Filter projects">
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.categories.includes(cat)).length;
            if (!count || (cat === "Featured" && count === PROJECTS.length)) return null;
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                className={`filter-pill ${active ? "is-active" : ""}`}
                onClick={() => setSelected(cat)}
              >
                <span>{cat}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <ProjectGrid projects={filtered} />
      </div>
    </section>
  );
};
