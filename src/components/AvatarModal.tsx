import { useEffect, useState } from "react";
import { PROFILE } from "../data/profile";
import { Glyph } from "./Glyphs";

interface AvatarModalProps {
  open: boolean;
  onClose: () => void;
}

const QUIPS = [
  "Hey, I'm Thapendra!",
  "Need a fast web app? Let's ship.",
  "Powered by TypeScript & espresso.",
  "BTech AI · Full-Stack Builder!",
  "Okay okay, click 'Let's build it' ↗",
];

export const AvatarModal = ({ open, onClose }: AvatarModalProps) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [quipIndex, setQuipIndex] = useState(0);
  const [boop, setBoop] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ry = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: rx * 14, y: ry * -10 });
  };

  const handleFaceClick = () => {
    setQuipIndex((i) => (i + 1) % QUIPS.length);
    setBoop(true);
    window.setTimeout(() => setBoop(false), 380);
  };

  return (
    <div
      className="avatar-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Interactive portrait of ${PROFILE.fullName}`}
      onPointerMove={onMove}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button type="button" className="pill pill-dark avatar-close" onClick={onClose}>
        Close <span aria-hidden="true">✕</span>
      </button>

      <div className="avatar-modal-stage">
        <div className="avatar-speech" aria-live="polite">
          {QUIPS[quipIndex]}
          <Glyph kind="sparkle" size={16} className="inline-glyph" />
        </div>

        <button
          type="button"
          className={`avatar-disk ${boop ? "is-boop" : ""}`}
          onClick={handleFaceClick}
          style={{
            transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          }}
          aria-label="Click avatar for next message"
        >
          <img
            src="/images/opt/character.webp"
            alt={PROFILE.fullName}
            width={1024}
            height={1103}
          />
        </button>

        <p className="mono-label avatar-hint">Move around, then click my face</p>
      </div>
    </div>
  );
};
