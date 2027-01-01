import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/profile";
import { Glyph } from "./Glyphs";

interface LaunchIntroProps {
  onComplete: () => void;
}

const FLASH_WORDS = [
  "AI ENGINEER",
  "COMPUTER VISION",
  "AUTOMATION",
  "FULL STACK",
];

/**
 * 60fps GPU-composited launch sequence (single rAF clock, transform/opacity/clip-path only).
 * Combines quang.studio kinetic counter + JAB.DEV drafting rails & lime glyphs + Awwwards split-curtain reveal.
 */
export const LaunchIntro = ({ onComplete }: LaunchIntroProps) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"count" | "flash" | "curtain">("count");
  const [wordIdx, setWordIdx] = useState(0);
  const finishedRef = useRef(false);
  const rafRef = useRef<number>(0);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    cancelAnimationFrame(rafRef.current);
    onComplete();
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    const totalMs = 2650;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / totalMs);

      // Ease-out exponential counter completes smoothly during 0 → 0.52
      const countT = Math.min(1, t / 0.52);
      const easedCount = 1 - Math.pow(1 - countT, 3.2);
      setProgress(Math.round(easedCount * 100));

      if (t < 0.44) {
        setPhase("count");
      } else if (t < 0.78) {
        setPhase("flash");
        const flashT = (t - 0.44) / 0.34;
        const idx = Math.min(FLASH_WORDS.length - 1, Math.floor(flashT * FLASH_WORDS.length));
        setWordIdx(idx);
      } else {
        setPhase("curtain");
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const padded = String(progress).padStart(3, "0");

  return (
    <div
      className={`launch-root is-${phase}`}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio launch intro"
    >
      {/* Lime secondary shutter sweeps up slightly ahead of reveal */}
      <div className="launch-lime-shutter" aria-hidden="true" />

      {/* Main obsidian drafting stage */}
      <div className="launch-stage">
        {/* Persistent architectural rails matching main portfolio */}
        <div className="launch-rails" aria-hidden="true">
          <span className="launch-rail launch-rail-l" />
          <span className="launch-rail launch-rail-r" />
          <span className="launch-cross launch-cross-tl" />
          <span className="launch-cross launch-cross-tr" />
          <span className="launch-cross launch-cross-bl" />
          <span className="launch-cross launch-cross-br" />
        </div>

        {/* Top telemetry row */}
        <div className="launch-top">
          <span className="launch-brand">
            {PROFILE.brandWord}
            <span className="launch-dot">.</span>
            <span className="launch-tld">{PROFILE.brandTld.replace(".", "")}</span>
          </span>
          <span className="launch-coords">
            HYD · 17.41°N 78.47°E · {PROFILE.timezoneLabel}
          </span>
          <span className="launch-status">
            <span className="launch-status-dot" />
            {phase === "count" ? "INITIALIZING" : "READY"}
          </span>
        </div>

        {/* Center kinetic canvas */}
        <div className="launch-center">
          {/* Phase 1: Kinetic halftone counter */}
          <div className="launch-count-layer">
            <div className="launch-orbit-glyph" aria-hidden="true">
              <Glyph kind="starburst" size="100%" />
            </div>
            <div className="launch-counter" aria-hidden="true">
              {padded}
            </div>
            <p className="launch-sub">
              {PROFILE.fullName.toUpperCase()} — PORTFOLIO {new Date().getFullYear()}
            </p>
          </div>

          {/* Phase 2: Kinetic pillar flash + circular avatar pop */}
          <div className="launch-flash-layer" aria-hidden="true">
            <div className="launch-avatar-ring">
              <img
                src="/images/opt/character-sm.webp"
                alt=""
                width={256}
                height={275}
                loading="eager"
              />
            </div>
            <div key={wordIdx} className="launch-flash-word">
              {FLASH_WORDS[wordIdx]}
              <Glyph
                kind={wordIdx % 2 === 0 ? "star4" : "clover"}
                size="0.65em"
                className="launch-flash-glyph"
              />
            </div>
            <span className="launch-flash-name">
              {PROFILE.fullName.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Bottom progress rail + Skip CTA */}
        <div className="launch-bottom">
          <div className="launch-bar-wrap" aria-hidden="true">
            <div
              className="launch-bar-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="launch-bottom-meta">
            <span className="launch-tag">
              VJIT HYDERABAD · AI / CV / FULL STACK
            </span>
            <button
              type="button"
              className="launch-skip-btn"
              onClick={finish}
              aria-label="Skip intro animation"
            >
              Skip →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
