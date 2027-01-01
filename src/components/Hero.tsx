import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/profile";
import { Glyph, StampBadge } from "./Glyphs";

const avatarSrc = "/images/opt/thapendra-air.webp";

const HeroHeading = () => (
  <div className="hero-heading-wrap">
    <h1
      className="hero-h1"
      aria-label={`Hey, I’m ${PROFILE.fullName}! I build robots, web apps and AI tools.`}
    >
      <span className="hero-greeting">
        <svg className="hello-face" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r="26" fill="var(--ink-lavender)" />
          <g fill="var(--bg)">
            <ellipse cx="21" cy="21" rx="2.7" ry="6" />
            <ellipse cx="35" cy="21" rx="2.7" ry="6" />
          </g>
          <path d="M13 31c5 16 25 16 30-1m-33 2 5-2m26-1 5 2" stroke="var(--bg)" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
        Hey, I’m
        <svg className="hello-arrow" viewBox="0 0 128 56" fill="none" aria-hidden="true">
          <path d="M3 37C26 1 85 1 74 23 62 46 36 15 68 8c24-5 46 15 49 41m-19-13 20 15 7-24" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>{" "}
      <span className="hero-name">
        {PROFILE.shortName}<span className="hero-bang">!</span>
      </span>{" "}
      <span className="hero-build" aria-hidden="true">
        I build{" "}
        <span className="hero-reel">
          <span className="hero-role">
            Robots.
            <svg className="build-sticker" viewBox="0 0 80 80" aria-hidden="true">
              <path d="M40 24V11" />
              <circle cx="40" cy="10" r="6" fill="var(--ink-amber)" />
              <rect x="4" y="34" width="72" height="22" rx="6" fill="var(--ink-lavender)" />
              <rect x="11" y="20" width="58" height="48" rx="16" fill="var(--fg)" />
              <rect x="17" y="27" width="46" height="30" rx="12" fill="var(--bg)" />
              <path d="M29 37v8m22-8v8" stroke="var(--signal)" strokeWidth="5" />
              <path d="M36 49q4 5 8 0" stroke="var(--signal)" strokeWidth="2.5" />
            </svg>
          </span>
          <span className="hero-role">
            Web apps.
            <svg className="build-sticker" viewBox="0 0 80 80" aria-hidden="true">
              <rect x="5" y="10" width="68" height="54" rx="8" fill="var(--ink-lavender)" />
              <path d="M6 25h66M14 18h1m7 0h1m7 0h1M24 36l-8 8 8 8m12-16 8 8-8 8" />
              <path d="M49 40l26 13-11 3 7 12-8 5-7-13-7 8z" fill="var(--fg)" />
            </svg>
          </span>
          <span className="hero-role">
            AI tools.
            <svg className="build-sticker" viewBox="0 0 80 80" aria-hidden="true">
              <path d="M31 6Q34 36 59 40 34 43 31 74 26 44 4 40 28 35 31 6Z" fill="var(--ink-amber)" />
              <path d="M60 4Q62 18 75 20 62 23 60 36 58 23 45 20 58 18 60 4Z" fill="var(--ink-lavender)" />
              <path d="M61 51v18m-9-9h18" stroke="var(--fg)" strokeWidth="5" />
            </svg>
          </span>
        </span>
      </span>
    </h1>
  </div>
);

function getIstStatus(): { time: string; mood: string } {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const hourFmt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    hour12: false,
  });
  const hour = Number(hourFmt.format(now));
  let mood = "Shipping code";
  if (hour >= 0 && hour < 6) mood = "Late-night debugging";
  else if (hour >= 6 && hour < 10) mood = "Espresso & commits";
  else if (hour >= 10 && hour < 18) mood = "Heads-down building";
  else if (hour >= 18 && hour < 22) mood = "Polishing UI & AI";
  else mood = "Exploring side quests";
  return { time: `${fmt.format(now).toUpperCase()} IST`, mood };
}

export const Hero = ({ onOpenAvatar }: { onOpenAvatar: () => void }) => {
  const [status, setStatus] = useState(getIstStatus);

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getIstStatus()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    e.currentTarget.style.setProperty("--look-x", String(x));
    e.currentTarget.style.setProperty("--look-y", String(y));
  };

  return (
    <section
      id="top"
      className="hero-section"
      onPointerMove={handleMove}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty("--look-x");
        currentTarget.style.removeProperty("--look-y");
      }}
    >
      <div className="frame hero-grid">
        <div className="hero-copy">
          <HeroHeading />

          <p className="hero-say">
            I’m an <strong>AI and full-stack engineer</strong> in Hyderabad. I built a campus guide robot and a traffic simulator to test how ambulances could get through sooner.
          </p>

          <div className="hero-actions">
            <a href="#work" className="pill pill-bone pill-nested">
              <span>See my work</span>
              <span className="pill-nested-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <Link to="/resume" className="pill pill-outline">
              View résumé <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* quang.studio-inspired tilted live IST status sticky note */}
          <div
            className="hero-sticky-note"
            aria-label={`Current status in India: ${status.mood}`}
            data-detect="STATUS_NOTE"
            data-conf="0.93"
          >
            <span className="sticky-pin" aria-hidden="true" />
            <span className="sticky-time">{status.time}</span>
            <span className="sticky-mood">{status.mood}</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow" aria-hidden="true" />

          <button
            type="button"
            className="hero-character-btn"
            onClick={onOpenAvatar}
            aria-label="Say hi to Thapendra"
            aria-haspopup="dialog"
            data-detect="THAPENDRA"
            data-conf="0.99"
          >
            <span className="hero-character-pose">
              <span className="hero-character-surface">
                <img
                  src={avatarSrc}
                  crossOrigin="anonymous"
                  alt={`${PROFILE.fullName} laughing mid-jump as a tiny robot floats above his hand`}
                  width={1254}
                  height={1254}
                  fetchPriority="high"
                  loading="eager"
                  className="hero-character-img"
                />
                <span className="hero-palm" aria-hidden="true" />
                <span
                  className="hero-character-light"
                  style={{ maskImage: `url(${avatarSrc})` }}
                  aria-hidden="true"
                />
              </span>
              <svg className="hero-code-sticker" viewBox="0 0 88 68" aria-hidden="true">
                <rect x="4" y="4" width="80" height="60" rx="13" fill="var(--ink-lavender)" stroke="var(--fg)" strokeWidth="4" />
                <path d="M27 25 16 35l11 10m34-20 11 10-11 10M51 16 37 53" fill="none" stroke="var(--bg)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" />
              </svg>
              <svg className="hero-vision-sticker" viewBox="0 0 86 74" aria-hidden="true">
                <g strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 21V6h16m42 0h16v15m0 32v15H64m-42 0H6V53" fill="none" stroke="var(--signal)" />
                  <path d="M8 37Q43-3 78 37 43 77 8 37Z" fill="var(--fg)" stroke="var(--bg)" />
                  <circle cx="43" cy="37" r="14" fill="var(--ink-amber)" stroke="var(--bg)" />
                  <circle cx="43" cy="37" r="6" fill="var(--bg)" />
                  <circle cx="48" cy="32" r="3" fill="white" />
                </g>
              </svg>
              <Glyph kind="sparkle" size="1em" className="hero-bot-spark" />
            </span>
          </button>

          <div className="hero-stamp-wrap" data-detect="AVAIL_STAMP" data-conf="0.95">
            <StampBadge
              id="hero-avail-stamp"
              text={PROFILE.availabilityLabel}
              href="/inquire"
              label="Available for the right team — inquire now"
              size={136}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
