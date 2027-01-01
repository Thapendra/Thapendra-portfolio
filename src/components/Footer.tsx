import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/profile";
import { Glyph } from "./Glyphs";

const WAVE_LINES = [
  "Hi there!",
  "Bet. What are we building?",
  "Need a Full-Stack + AI dev?",
  "Scroll back? Or email me ↗",
];

// Overlap the elbow and collar joins in the portrait's 1024 × 1536 coordinate space.
const StandingAvatar = () => {
  const portrait = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = portrait.current;
    if (!el || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={portrait}
      className="footer-portrait"
      viewBox="0 0 1024 1536"
      data-visible={visible}
      aria-hidden="true"
    >
      <defs>
        <image id="standing-avatar" href="/images/opt/thapendra-greeting.webp" width="1024" height="1536" />
        <clipPath id="standing-body">
          <path d="M0 552H180Q172 491 240 457L300 395V261H1024V1536H0Z" />
        </clipPath>
        <clipPath id="raised-arm">
          <path d="M60 120H303V365L239 457Q268 525 212 571H60Z" />
        </clipPath>
        <clipPath id="portrait-head">
          <path d="M314 0H655V262H568Q544 324 453 262H314Z" />
        </clipPath>
      </defs>
      <use href="#standing-avatar" clipPath="url(#standing-body)" />
      <g className="wave-arm">
        <use href="#standing-avatar" clipPath="url(#raised-arm)" />
      </g>
      <g className="wave-head">
        <use href="#standing-avatar" clipPath="url(#portrait-head)" />
      </g>
      <path
        d="M99 143Q191 105 271 134M144 90Q201 75 251 92"
        fill="none"
        stroke="var(--signal)"
        strokeWidth="11"
        strokeLinecap="round"
      />
    </svg>
  );
};

interface FooterProps {
  accent: "lime" | "teal";
  onToggleAccent: () => void;
  onReplayIntro: () => void;
  onScrollTop: () => void;
}

export const Footer = ({
  accent,
  onToggleAccent,
  onReplayIntro,
  onScrollTop,
}: FooterProps) => {
  const [copied, setCopied] = useState(false);
  const [waveIdx, setWaveIdx] = useState(0);

  const [emailUser, emailDomain] = PROFILE.email.split("@");
  const domainParts = emailDomain.split(".");
  const domainMain = domainParts.slice(0, -1).join(".");
  const domainTld = domainParts[domainParts.length - 1];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleWave = () => {
    setWaveIdx((i) => (i + 1) % WAVE_LINES.length);
  };

  const scrollTop = () => {
    onScrollTop();
  };

  return (
    <footer id="contact" className="site-footer">
      <div className="frame footer-main">
        <div className="footer-left">
          <div className="footer-kicker-wrap">
            <h2 className="footer-kicker">let&apos;s talk</h2>
            <span className="footer-kicker-bar" aria-hidden="true" />
          </div>

          <a href={`mailto:${PROFILE.email}`} className="footer-big-mail">
            <span>{emailUser}</span>
            <span className="mail-at" aria-hidden="true">
              @
            </span>
            <br />
            <span>{domainMain}</span>
            <span className="mail-tld">.{domainTld}</span>
          </a>

          <div className="footer-open-to">
            <span className="mono-label">I&apos;m open to</span>
            <div className="footer-open-pills">
              {PROFILE.openTo.map((item) => (
                <span key={item} className="footer-open-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="footer-ctas">
            <button type="button" className="pill pill-signal" onClick={handleCopy}>
              {copied ? "Copied email ✓" : "Copy email"}
            </button>
            <Link to="/inquire" className="pill pill-outline">
              Send project details <span aria-hidden="true">→</span>
            </Link>
            {/* leandropuca.it-inspired oversized circular acid-lime Resume badge */}
            <Link
              to={PROFILE.resumeUrl}
              className="footer-resume-circle"
              aria-label="View and download resume"
            >
              <span>
                View
                <br />
                Resume ↗
              </span>
            </Link>
          </div>

          <div className="footer-social-row">
            <div className="footer-socials">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  className="social-circle"
                  aria-label={s.label}
                >
                  {s.short}
                </a>
              ))}
            </div>

            <button
              type="button"
              className="menu-accent-btn"
              onClick={onToggleAccent}
              aria-label={`Switch theme accent (${accent})`}
            >
              <span className="accent-swatch" />
              {accent === "lime" ? "Lime" : "Teal"}
            </button>
          </div>
        </div>

        <div className="footer-right">
          <button
            type="button"
            className="footer-wave-btn"
            onClick={handleWave}
            aria-label={`Say hi to ${PROFILE.shortName}`}
            data-detect="THAPENDRA_WAVE"
            data-conf="0.99"
          >
            <span className="wave-speech" aria-live="polite">
              {WAVE_LINES[waveIdx]}{" "}
              <Glyph kind="sparkle" size={14} className="inline-glyph" />
            </span>
            <span className="wave-halo" aria-hidden="true" />
            <StandingAvatar />
          </button>
        </div>
      </div>

      <div className="frame footer-utility">
        <span>
          © {new Date().getFullYear()} {PROFILE.brandWord.toUpperCase()}
          {PROFILE.brandTld.toUpperCase()}
        </span>
        <span>
          {PROFILE.phone} · {PROFILE.location} · {PROFILE.timezoneLabel}
        </span>
        <a href="https://elevenlabs.io/" target="_blank" rel="noopener noreferrer">
          Pip’s voice by elevenlabs.io
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button type="button" className="replay-intro-btn" onClick={onReplayIntro}>
            ↺ Replay intro
          </button>
          <button type="button" className="footer-top-btn" onClick={scrollTop}>
            Back to top ↑
          </button>
        </div>
      </div>

      {/* quang.studio-inspired monumental full-bleed acid-lime closer band — fitted cleanly so every letter shows */}
      <div className="footer-lime-band">
        <div className="footer-lime-inner">
          <p className="footer-lime-quip">
            YOU REACHED THE FOOTER. WHEN WILL WE BUILD SOMETHING?
          </p>
          <div className="footer-lime-wordmark-wrap" aria-label={PROFILE.shortName}>
            <span className="footer-lime-wordmark" aria-hidden="true">
              {PROFILE.shortName.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
