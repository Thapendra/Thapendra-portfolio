import { useState } from "react";
import { PROFILE } from "../data/profile";
import { Glyph } from "./Glyphs";

/**
 * sergioaoun.com-inspired 3D flippable physical business card.
 */
export const BusinessCard3D = () => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="bcard-wrap">
      <div className={`bcard-inner ${flipped ? "is-flipped" : ""}`}>
        {/* Front */}
        <div className="bcard-face bcard-front">
          <div className="bcard-top">
            <span className="mono-label bcard-mono">TAKE MY CARD</span>
            <Glyph kind="starburst" size={26} />
          </div>
          <div className="bcard-mid">
            <strong>{PROFILE.fullName}</strong>
            <span>{PROFILE.role}</span>
          </div>
          <div className="bcard-bottom">
            <span>{PROFILE.location} · IST</span>
            <span>{PROFILE.education}</span>
          </div>
        </div>

        {/* Back */}
        <div className="bcard-face bcard-back">
          <div className="bcard-top">
            <span className="mono-label bcard-mono-dark">DIRECT LINE</span>
            <Glyph kind="sparkle" size={22} />
          </div>
          <div className="bcard-back-info">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}>{PROFILE.phone}</a>
            <a href={PROFILE.socials[0].href} target="_blank" rel="noreferrer">
              github.com/Thapendra ↗
            </a>
          </div>
          <div className="bcard-bottom-dark">
            <span>{PROFILE.brandWord}{PROFILE.brandTld}</span>
            <span>2026</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="pill pill-outline bcard-flip-btn"
        onClick={() => setFlipped((f) => !f)}
      >
        {flipped ? "Flip back ↺" : "Turn it over ↻"}
      </button>
    </div>
  );
};
