import { Link } from "react-router-dom";
import { PROFILE } from "../data/profile";
import { PROJECTS } from "../data/projects";

/**
 * Full printable CV synced directly from Thapendra Donepudi's PDF resume.
 * Projects section displays only the two active portfolio projects:
 * The Long Run and TRAFFIQ V2.1.
 */
export const ResumePage = () => {
  return (
    <section className="page-section resume-page">
      <div className="frame">
        <div className="page-top-nav no-print">
          <Link to="/" className="pill pill-outline pill-sm">
            ← Back home
          </Link>
          <button
            type="button"
            className="pill pill-signal pill-sm"
            onClick={() => window.print()}
          >
            Print / Save PDF ↓
          </button>
        </div>

        <div className="resume-sheet">
          <header className="resume-header">
            <div>
              <h1>{PROFILE.fullName.toUpperCase()}</h1>
              <p className="resume-role">{PROFILE.role}</p>
            </div>
            <div className="resume-contact">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <span>{PROFILE.phone}</span>
              <span>
                {PROFILE.location} · {PROFILE.timezoneLabel}
              </span>
              <div className="resume-contact-links">
                <a href={PROFILE.socials[0].href} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <a href={PROFILE.socials[1].href} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </header>

          <section className="resume-block">
            <h2>Professional Summary</h2>
            <p className="resume-summary">{PROFILE.summary}</p>
          </section>

          <section className="resume-block">
            <h2>Education</h2>
            {PROFILE.educationList.map((edu) => (
              <div key={edu.school} className="resume-entry">
                <div className="resume-entry-top">
                  <strong>{edu.school}</strong>
                  <span>{edu.period}</span>
                </div>
                <p>{edu.degree}</p>
              </div>
            ))}
          </section>

          <section className="resume-block">
            <h2>Technical Skills</h2>
            <div className="resume-skill-groups">
              {PROFILE.skillGroups.map((group) => (
                <div key={group.category} className="resume-skill-row">
                  <strong>{group.category}:</strong>{" "}
                  <span>{group.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-block">
            <h2>Selected Projects</h2>
            {PROJECTS.map((p) => (
              <div key={p.slug} className="resume-entry">
                <div className="resume-entry-top">
                  <strong>
                    {p.title}{" "}
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="resume-inline-link"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </strong>
                  <span>
                    {p.category} · {p.year}
                  </span>
                </div>
                {p.highlights ? (
                  <ul className="resume-bullets">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{p.summary}</p>
                )}
                <p className="resume-tools">{p.tools.join(" · ")}</p>
              </div>
            ))}
          </section>

          <section className="resume-block">
            <h2>Leadership Experience</h2>
            {PROFILE.leadership.map((item) => (
              <div key={item.org} className="resume-entry">
                <div className="resume-entry-top">
                  <strong>
                    {item.role} — {item.org}
                  </strong>
                </div>
                <ul className="resume-bullets">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-block">
            <h2>Achievements</h2>
            <ul className="resume-bullets">
              {PROFILE.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>

          <section className="resume-block">
            <h2>Interests</h2>
            <div className="resume-skills">
              {PROFILE.interests.map((interest) => (
                <span key={interest}>{interest}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
};
