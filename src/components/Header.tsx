import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiVolume2, FiVolumeX } from "react-icons/fi";
import type { usePipSound } from "./usePipSpeech";
import { PROFILE } from "../data/profile";

interface HeaderProps {
  pipSound: ReturnType<typeof usePipSound>;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onOpenAvatar: () => void;
  overLightSection?: boolean;
  scanActive?: boolean;
  onToggleScan?: () => void;
}

export const Header = ({
  pipSound,
  menuOpen,
  onToggleMenu,
  onOpenAvatar,
  overLightSection = false,
  scanActive = false,
  onToggleScan,
}: HeaderProps) => {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""} ${
        menuOpen ? "is-menu-open" : ""
      } ${overLightSection ? "is-over-lime" : ""}`}
    >
      <div className="site-header-bar">
        <div className="header-left">
          <button
            type="button"
            className="header-avatar-btn"
            onClick={onOpenAvatar}
            aria-label={`Meet ${PROFILE.shortName} — open interactive avatar`}
            data-detect="AVATAR"
            data-conf="0.98"
          >
            <img
              src="/images/opt/character-sm.webp"
              alt={PROFILE.fullName}
              width={48}
              height={52}
            />
          </button>

          <Link
            to="/"
            className="header-wordmark"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            <span>{PROFILE.brandWord}</span>
            <span className="wordmark-dot">.</span>
            <span className="wordmark-tld">{PROFILE.brandTld.replace(".", "")}</span>
          </Link>
        </div>

        <div className="header-right">
          {pipSound.supported && (
            <button
              type="button"
              className="pip-sound"
              aria-label="Pip voice"
              aria-pressed={pipSound.enabled}
              title={`${pipSound.enabled ? "Mute" : "Unmute"} Pip · Voice by elevenlabs.io`}
              onClick={pipSound.toggle}
            >
              {pipSound.enabled ? <FiVolume2 aria-hidden="true" /> : <FiVolumeX aria-hidden="true" />}
              <span>Pip</span>
            </button>
          )}
          {onToggleScan && (
            <button
              type="button"
              className={`scan-toggle-btn ${scanActive ? "is-active" : ""}`}
              onClick={onToggleScan}
              aria-pressed={scanActive}
              title="Toggle YOLOv8 Vision Scanner (Shortcut: S)"
            >
              <span className="scan-btn-dot" aria-hidden="true" />
              <span className="scan-btn-label">{scanActive ? "SCANNING" : "SCAN"}</span>
            </button>
          )}

          <Link to="/inquire" className="pill pill-signal pill-pulse header-cta">
            Let&apos;s build it
          </Link>

          <button
            type="button"
            className={`hamburger-btn ${menuOpen ? "is-open" : ""}`}
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="site-menu-overlay"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span className="hb-line" />
            <span className="hb-line" />
          </button>
        </div>
      </div>
    </header>
  );
};
