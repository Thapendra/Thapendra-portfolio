import type { SVGProps } from "react";

export type GlyphKind =
  | "starburst"
  | "square"
  | "clover"
  | "star4"
  | "pinwheel"
  | "atom"
  | "arcs"
  | "dots"
  | "bolt"
  | "sparkle";

interface GlyphProps extends SVGProps<SVGSVGElement> {
  kind: GlyphKind;
  size?: number | string;
}

/**
 * Bespoke geometric vector glyphs inspired by joseadrianbuctuanon.dev (JAB.DEV).
 * Used inline in headings (e.g. W✴AT I BUILD, MY WO✦KS) and editorial copy.
 */
export const Glyph = ({ kind, size = "0.9em", className, ...rest }: GlyphProps) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "currentColor",
    "aria-hidden": true as const,
    className,
    ...rest,
  };

  switch (kind) {
    case "starburst":
      return (
        <svg {...common}>
          <path d="M16 1l2.8 8.3L26.6 5.4l-3.9 7.8L31 16l-8.3 2.8 3.9 7.8-7.8-3.9L16 31l-2.8-8.3-7.8 3.9 3.9-7.8L1 16l8.3-2.8-3.9-7.8 7.8 3.9Z" />
        </svg>
      );
    case "square":
      return (
        <svg {...common}>
          <path d="M4 4h24v24H4V4zm6 6v12h12V10H10z" fillRule="evenodd" />
        </svg>
      );
    case "clover":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6.5" />
          <circle cx="21" cy="11" r="6.5" />
          <circle cx="11" cy="21" r="6.5" />
          <circle cx="21" cy="21" r="6.5" />
          <circle cx="16" cy="16" r="3" fill="var(--bg)" />
        </svg>
      );
    case "star4":
    case "sparkle":
      return (
        <svg {...common}>
          <path d="M16 1c1.2 8.8 6.2 13.8 15 15-8.8 1.2-13.8 6.2-15 15-1.2-8.8-6.2-13.8-15-15 8.8-1.2 13.8-6.2 15-15Z" />
        </svg>
      );
    case "pinwheel":
      return (
        <svg {...common}>
          <path d="M16 16V3a13 13 0 0 1 11 6.2L16 16zm0 0h13a13 13 0 0 1-6.2 11L16 16zm0 0v13a13 13 0 0 1-11-6.2L16 16zm0 0H3a13 13 0 0 1 6.2-11L16 16z" />
        </svg>
      );
    case "atom":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.4">
          <ellipse cx="16" cy="16" rx="13" ry="5.5" />
          <ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(120 16 16)" />
          <circle cx="16" cy="16" r="2.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "arcs":
      return (
        <svg {...common}>
          <path d="M2 23a14 14 0 0 1 28 0h-5a9 9 0 0 0-18 0H2zm7 0a7 7 0 0 1 14 0h-4.5a2.5 2.5 0 0 0-5 0H9z" />
        </svg>
      );
    case "dots":
      return (
        <svg {...common}>
          {[6, 16, 26].map((cx) =>
            [6, 16, 26].map((cy) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.4" />)
          )}
        </svg>
      );
    case "bolt":
      return (
        <svg {...common}>
          <path d="M18 2L6 18h8l-2 12 14-16h-8l2-12z" />
        </svg>
      );
  }
};

interface StampBadgeProps {
  text: string;
  href?: string;
  onClick?: () => void;
  size?: number;
  label?: string;
  id?: string;
}

/**
 * Spinning circular availability / live-site stamp badge with scalloped bone octagon center.
 */
export const StampBadge = ({
  text,
  href,
  onClick,
  size = 132,
  label = "Open link",
  id = "stamp-ring",
}: StampBadgeProps) => {
  const inner = (
    <span className="stamp-badge" style={{ width: size, height: size }}>
      <svg className="stamp-ring-svg" viewBox="0 0 140 140" aria-hidden="true">
        <defs>
          <path
            id={id}
            d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="9.6"
          fontFamily="var(--mono)"
          fontWeight="600"
          letterSpacing="1.6"
        >
          <textPath href={`#${id}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="stamp-core" aria-hidden="true">
        ↗
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className="stamp-link"
        aria-label={label}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" className="stamp-link" onClick={onClick} aria-label={label}>
      {inner}
    </button>
  );
};
