import { Link } from "react-router-dom";
import type { Project } from "../data/projects";

interface ProjectGridProps {
  projects: Project[];
  heading?: "h2" | "h3";
}

export const ProjectGrid = ({ projects, heading: Title = "h2" }: ProjectGridProps) => (
  <div className="archive-grid">
    {projects.map((project, index) => (
      <Link
        key={project.slug}
        to={`/work/${project.slug}`}
        className="archive-card"
        data-detect={project.slug.toUpperCase().replace(/-/g, "_")}
      >
        <div className="archive-media">
          <img src={project.image} alt="" width={1280} height={720} loading="lazy" />
          <span aria-hidden="true" className="archive-num">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="archive-body">
          <div className="archive-head">
            <Title>{project.title}</Title>
            <span className="archive-arrow" aria-hidden="true">↗</span>
          </div>
          <strong className="archive-question">{project.question}</strong>
          <p className="archive-sub">{project.contribution}</p>
          <div className="archive-tags">
            <span>{project.status}</span>
            <span>{project.action} ↗</span>
          </div>
        </div>
      </Link>
    ))}
  </div>
);
