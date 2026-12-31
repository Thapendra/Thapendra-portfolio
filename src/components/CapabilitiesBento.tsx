import { useState } from "react";
import { CAPABILITIES } from "../data/capabilities";
import { PROFILE } from "../data/profile";
import { Glyph } from "./Glyphs";
import { RevealBlock, RevealHeading } from "./RevealHeading";

export const CapabilitiesBento = () => {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const active = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];

  return (
    <section id="capabilities" data-skill={activeId} className="cap-section">
      <div className="frame">
        <div className="section-meta-row">
          <span className="mono-label">03 / CAPABILITIES</span>
          <span className="mono-label">SELECT A DISCIPLINE</span>
        </div>

        <RevealHeading>
          What I build <Glyph kind="starburst" size="0.66em" className="heading-glyph-swap" />
        </RevealHeading>

        <RevealBlock className="cap-bento">
          {/* Left 2×3 interactive selector grid */}
          <div className="cap-grid" role="tablist" aria-label="Engineering capabilities">
            {CAPABILITIES.map((cap, idx) => {
              const isActive = cap.id === active.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-expanded={isActive}
                  className={`cap-tile ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveId(cap.id)}
                >
                  <div className="cap-tile-top">
                    <span className="cap-tile-index">0{idx + 1}</span>
                    <Glyph kind={cap.glyph} size={26} />
                  </div>
                  <span className="cap-tile-title">{cap.shortTitle}</span>
                </button>
              );
            })}
          </div>

          {/* Capability details and seated avatar */}
          <div
            className="cap-showcase"
            role="tabpanel"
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
            </div>

            <div key={active.id} className="cap-showcase-character" aria-hidden="true">
              <img
                src="/images/opt/thapendra-coding.webp"
                alt=""
                width={1254}
                height={1254}
                loading="lazy"
                title={PROFILE.fullName}
              />
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};
