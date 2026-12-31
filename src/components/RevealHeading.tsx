import { useEffect, useRef, useState, type ReactNode } from "react";

function isAlreadyRevealed(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  // Reveal immediately if visible OR already scrolled past above the viewport
  return rect.top < vh + 40;
}

interface RevealHeadingProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  ariaLabel?: string;
}

/**
 * Triggers progressive acid-lime underline bar sweep when entering viewport.
 * Includes immediate mount rect check so route transitions can never leave headings stuck invisible.
 */
export const RevealHeading = ({
  children,
  as: Tag = "h2",
  className = "",
  ariaLabel,
}: RevealHeadingProps) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined" ||
      isAlreadyRevealed(el)
    ) {
      setInView(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top < 0)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -20px 0px" }
    );
    io.observe(el);

    const safety = window.setTimeout(() => {
      if (isAlreadyRevealed(el)) {
        setInView(true);
        io.disconnect();
      }
    }, 260);

    return () => {
      window.clearTimeout(safety);
      io.disconnect();
    };
  }, []);

  return (
    <Tag
      ref={ref}
      aria-label={ariaLabel}
      className={`display-heading reveal-heading ${inView ? "is-in" : ""} ${className}`}
    >
      <span className="reveal-heading-inner">{children}</span>
      <span className="reveal-bar" aria-hidden="true" />
    </Tag>
  );
};

export const RevealBlock = ({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined" ||
      isAlreadyRevealed(el)
    ) {
      setInView(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top < 0)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -20px 0px" }
    );
    io.observe(el);

    const safety = window.setTimeout(() => {
      if (isAlreadyRevealed(el)) {
        setInView(true);
        io.disconnect();
      }
    }, 260);

    return () => {
      window.clearTimeout(safety);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-fade ${inView ? "is-in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};
