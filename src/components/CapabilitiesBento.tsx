import { useState } from "react";
import { Link } from "react-router-dom";
import { CAPABILITIES } from "../data/capabilities";
import { Glyph } from "./Glyphs";
import { RevealBlock, RevealHeading } from "./RevealHeading";

export const CapabilitiesBento = () => {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const active = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];

  function select(id: string) {
    const from = document.getElementById("skill-" + active.id);
    const to = document.getElementById("skill-" + id);
    const dot = to?.querySelector(".skill-marker");
    if (from && to && dot && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dot.animate([
        { transform: `translate(${from.offsetLeft - to.offsetLeft}px, ${from.offsetTop - to.offsetTop}px)` },
        { transform: "translate(0, 0)" },
      ], { duration: 180, easing: "ease-out" });
    }
    setActiveId(id);
  }

  const last = CAPABILITIES.length - 1;
  const { href, label } = active.evidence;

  return (
    <section id="capabilities" data-skill={activeId} className="cap-section">
      <div className="frame">
        <div className="section-meta-row">
          <span className="mono-label">02 / CAPABILITIES</span>
          <span className="mono-label">SELECT A DISCIPLINE</span>
        </div>

        <RevealHeading>
          What I build <Glyph kind="starburst" size="0.66em" className="heading-glyph-swap" />
        </RevealHeading>

        <RevealBlock className="cap-bento">
          <div className="cap-grid" role="tablist" aria-label="Engineering capabilities">
            {CAPABILITIES.map((cap, idx) => {
              const isActive = cap.id === active.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  id={`skill-${cap.id}`}
                  tabIndex={isActive ? 0 : -1}
                  aria-controls="skill-detail"
                  onKeyDown={event => {
                    const prev = (idx + last) % CAPABILITIES.length;
                    const next = (idx + 1) % CAPABILITIES.length;
                    const keys: Record<string, number> = {
                      ArrowLeft: prev, ArrowUp: prev, ArrowRight: next, ArrowDown: next, Home: 0, End: last,
                    };
                    const target = CAPABILITIES[keys[event.key]];
                    if (!target) return;
                    event.preventDefault();
                    select(target.id);
                    document.getElementById(`skill-${target.id}`)?.focus();
                  }}
                  className={`cap-tile ${isActive ? "is-active" : ""}`}
                  onClick={() => select(cap.id)}
                >
                  <div className="cap-tile-top">
                    <span className="cap-tile-index">0{idx + 1}</span>
                    <span className="skill-marker" aria-hidden="true" />
                    <Glyph kind={cap.glyph} size={26} />
                  </div>
                  <span className="cap-tile-title">{cap.shortTitle}</span>
                </button>
              );
            })}
          </div>

          <div
            className="cap-showcase"
            role="tabpanel"
            id="skill-detail"
            aria-labelledby={`skill-${active.id}`}
            aria-live="polite"
            data-detect="CAPABILITY_CARD"
            data-conf="0.95"
          >
            <div className="cap-showcase-body">
              <div className="cap-showcase-icon">
                <Glyph kind={active.glyph} size={30} />
              </div>

              <h3 className="cap-showcase-title">{active.title}</h3>
              <p className="cap-showcase-summary">{active.summary}</p>
              <p className="cap-showcase-details">{active.details}</p>

              <div className="cap-deliverables">
                {active.deliverables.map((d) => (
                  <span key={d} className="cap-chip">
                    {d}
                  </span>
                ))}
              </div>
              {href.startsWith("/") ? (
                <Link className="example-link" to={href}>{label} ↗</Link>
              ) : (
                <a className="example-link" href={href} target="_blank" rel="noreferrer">{label} ↗</a>
              )}
            </div>

            <div className="cap-showcase-character" aria-hidden="true">
              <img key={active.id} className="is-active" src={active.avatar} alt=""
                width={1254} height={1254} loading="lazy" decoding="async" />
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};
