import { Link } from "react-router-dom";
import type { IconType } from "react-icons";
import {
  SiPython, SiJavascript, SiTypescript, SiC, SiYolo, SiOpencv, SiTensorflow, SiDlib,
  SiNodedotjs, SiFlask, SiFastapi, SiNextdotjs, SiN8N, SiReact, SiHtml5, SiCss,
  SiTailwindcss, SiThreedotjs, SiMongodb, SiPostgresql, SiGit, SiGithub, SiRoboflow, SiQgis,
} from "react-icons/si";
import { FiCode, FiCrosshair, FiDatabase, FiEye, FiGitBranch, FiServer } from "react-icons/fi";
import { PROFILE } from "../data/profile";
import { PROJECTS } from "../data/projects";
import { Glyph } from "./Glyphs";
import { RevealBlock, RevealHeading } from "./RevealHeading";

const symbols: Record<string, IconType> = {
  Python: SiPython, JavaScript: SiJavascript, TypeScript: SiTypescript, C: SiC, SQL: FiDatabase,
  YOLOv8: SiYolo, OpenCV: SiOpencv, TensorFlow: SiTensorflow, Dlib: SiDlib,
  "Object Detection": FiCrosshair, "Computer Vision": FiEye,
  "Node.js": SiNodedotjs, Flask: SiFlask, FastAPI: SiFastapi, "Next.js": SiNextdotjs,
  n8n: SiN8N, "REST APIs": FiServer, Webhooks: FiGitBranch,
  "React.js": SiReact, HTML: SiHtml5, CSS: SiCss, "Tailwind CSS": SiTailwindcss,
  "Three.js / R3F": SiThreedotjs, MongoDB: SiMongodb, PostgreSQL: SiPostgresql,
  Git: SiGit, GitHub: SiGithub, Roboflow: SiRoboflow, QGIS: SiQgis,
};

export function Toolbox() {
  return (
    <section className="toolbox" id="toolbox" aria-label="My tech stack">
      <div className="toolbox-heading">
        <RevealHeading ariaLabel="My toolbox">
          MY TOOLB<Glyph className="toolbox-flower" kind="clover" size="0.8em" />X
        </RevealHeading>
        <Link className="toolbox-resume" to={PROFILE.resumeUrl}>View résumé ↗</Link>
      </div>
      <div className="toolbox-groups">
        {PROFILE.skillGroups.map(({ category, items }, index) => (
          <RevealBlock className="toolbox-group" key={category} delay={index * 55}>
            <h3>{category}</h3>
            <ul>
              {/* Dlib appears under Achievements on the résumé. */}
              {(category === "AI / ML" && !items.includes("Dlib") ? [...items, "Dlib"] : items).map(name => {
                const Icon = symbols[name] ?? FiCode;
                return (
                  <li key={name}>
                    <span className="tool-tile"><Icon aria-hidden="true" /></span>
                    {name}
                  </li>
                );
              })}
            </ul>
          </RevealBlock>
        ))}
      </div>
      <details className="toolbox-builds">
        <summary>See the stack behind each project <span aria-hidden="true">+</span></summary>
        {PROJECTS.map(p => (
          <div key={p.slug}>
            <Link to={"/work/" + p.slug}>{p.title} ↗</Link>
            <span>{p.tools.join("  ·  ")}</span>
          </div>
        ))}
      </details>
    </section>
  );
}
