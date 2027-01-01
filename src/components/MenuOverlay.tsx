import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PROFILE } from "../data/profile";
import { Glyph, type GlyphKind } from "./Glyphs";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  accent: "lime" | "teal";
  onToggleAccent: () => void;
  onNavigateHash: (hash: string) => void;
  onReplayIntro: () => void;
}

const MENU_ITEMS: { label: string; to: string; glyph: GlyphKind; hash?: string }[] = [
  { label: "WORK", to: "/work", glyph: "star4" },
  { label: "CAPABILITIES", to: "/", hash: "#capabilities", glyph: "starburst" },
  { label: "ABOUT", to: "/", hash: "#about", glyph: "square" },
  { label: "LABS", to: "/labs", glyph: "clover" },
  { label: "RÉSUMÉ", to: "/resume", glyph: "arcs" },
  { label: "LET’S TALK", to: "/inquire", glyph: "pinwheel" },
];

export const MenuOverlay = ({
  open,
  onClose,
  accent,
  onToggleAccent,
  onNavigateHash,
  onReplayIntro,
}: MenuOverlayProps) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) {
      const overlay = document.getElementById("site-menu-overlay");
      if (overlay && overlay.contains(document.activeElement)) {
        (document.activeElement as HTMLElement | null)?.blur?.();
      }
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleNav = (item: (typeof MENU_ITEMS)[number]) => {
    (document.activeElement as HTMLElement | null)?.blur?.();
    onClose();
    if (item.hash) {
      onNavigateHash(item.hash);
      return;
    }
    navigate(item.to);
  };

  return (
    <div
      id="site-menu-overlay"
      className={`menu-overlay ${open ? "is-open" : ""}`}
      aria-hidden={!open}
    >
      <div className="menu-overlay-inner">
        <div className="menu-grid">
          <nav className="menu-nav" aria-label="Primary navigation">
            {MENU_ITEMS.map((item, i) => (
              <div
                key={item.label}
                className="menu-link-wrap"
                style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
              >
                <button
                  type="button"
                  className="menu-link-btn"
                  onClick={() => handleNav(item)}
                  tabIndex={open ? 0 : -1}
                >
                  <span className="menu-index">0{i + 1}</span>
                  <span className="menu-word">{item.label}</span>
                  <Glyph
                    kind={item.glyph}
                    size="0.6em"
                    className={i % 2 === 0 ? "menu-glyph-signal" : "menu-glyph-bone"}
                  />
                </button>
              </div>
            ))}
          </nav>

          <div className="menu-portrait-col" aria-hidden="true">
            <div className="menu-portrait-halo" />
            <img
              src="/images/opt/character.webp"
              alt=""
              width={1024}
              height={1103}
              className="menu-portrait-img"
            />
          </div>
        </div>

        <div className="menu-utility">
          <a href={`mailto:${PROFILE.email}`} className="menu-email">
            {PROFILE.email}
          </a>

          <div className="menu-utility-right">
            <span className="menu-pill">
              <span className="status-dot" />
              Available
            </span>
            <span className="menu-pill">
              {PROFILE.location} · {PROFILE.timezoneLabel}
            </span>

            <button
              type="button"
              className="menu-accent-btn"
              onClick={onReplayIntro}
              tabIndex={open ? 0 : -1}
            >
              ↺ Replay Intro
            </button>

            <button
              type="button"
              className="menu-accent-btn"
              onClick={onToggleAccent}
              tabIndex={open ? 0 : -1}
              aria-label={`Switch accent color from ${accent} to ${accent === "lime" ? "teal" : "lime"}`}
            >
              <span className="accent-swatch" />
              {accent === "lime" ? "Acid Lime" : "Cyber Teal"}
            </button>

            <div className="menu-socials">
              {PROFILE.socials.slice(0, 3).map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-circle"
                  aria-label={s.label}
                  tabIndex={open ? 0 : -1}
                >
                  {s.short}
                </a>
              ))}
            </div>

            <button
              type="button"
              className="pill pill-signal"
              onClick={() => {
                onClose();
                navigate("/inquire");
              }}
              tabIndex={open ? 0 : -1}
            >
              Let’s talk
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
