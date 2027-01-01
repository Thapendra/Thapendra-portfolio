import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Glyph } from "./Glyphs";

gsap.registerPlugin(ScrollTrigger);

interface LimeFloodStatementProps {
  onLimeActive?: (active: boolean) => void;
}

export const LimeFloodStatement = ({ onLimeActive }: LimeFloodStatementProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia(section);
    media.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          id: "why",
          trigger: section,
          start: "top top",
          end: "+=110%",
          scrub: 0.55,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Let the ink land on the lime field before bringing the stickers forward.
      tl.fromTo(".flood-blob",
        { scale: 0.08, rotate: 0, borderRadius: "42%" },
        { scale: 3.4, rotate: 42, borderRadius: "18%", duration: 0.45, ease: "power2.inOut" }, 0)
        .from(".flood-content, .flood-dots", { opacity: 0, duration: 0.1 }, 0.2)
        .from(".flood-word", {
          opacity: 0.32, yPercent: 12, stagger: 0.038, duration: 0.14, ease: "power2.out",
        }, 0.24)
        .from(".flood-kick", { scale: 0.68, rotation: 5, duration: 0.14, ease: "back.out(1.7)" }, 0.31)
        .from(".flood-rays", { scale: 0, duration: 0.1 }, 0.45)
        .from(".flood-code", { scale: 0.86, duration: 0.2, ease: "back.out(2)" }, 0.48)
        .from(".flood-underline", { scaleX: 0, duration: 0.22, ease: "none" }, 0.49)
        .from(".flood-wheel", { xPercent: -32, opacity: 0, duration: 0.22 }, 0.64)
        .from(".wheel-rim", { rotation: -110, transformOrigin: "50% 50%", duration: 0.24 }, 0.64)
        .fromTo(".flood-prop-coffee", { yPercent: 20, rotation: -14 },
          { yPercent: -10, rotation: 6, duration: 1, ease: "none" }, 0)
        .fromTo(".flood-prop-laptop", { yPercent: -15, rotation: 12 },
          { yPercent: 12, rotation: -8, duration: 1, ease: "none" }, 0);
    });

    const header = ScrollTrigger.create({
      trigger: section,
      start: "top 10%",
      end: "bottom 15%",
      onToggle: (self) => onLimeActive?.(self.isActive),
    });

    return () => {
      header.kill();
      media.revert();
      onLimeActive?.(false);
    };
  }, [onLimeActive]);

  return (
    <section id="why" ref={sectionRef} className="flood-section" aria-labelledby="why-i-build">
      <div className="flood-blob" aria-hidden="true" />
      <div className="flood-dots" aria-hidden="true" />

      <div
        className="flood-prop flood-prop-coffee"
        data-detect="ESPRESSO"
        data-conf="0.94"
        aria-hidden="true"
      >
        <img
          src="/images/opt/prop-coffee.webp"
          alt=""
          width={460}
          height={591}
          loading="lazy"
        />
      </div>

      <div
        className="flood-prop flood-prop-laptop"
        data-detect="CODE_RIG"
        data-conf="0.96"
        aria-hidden="true"
      >
        <img
          src="/images/opt/prop-laptop.webp"
          alt=""
          width={520}
          height={501}
          loading="lazy"
        />
      </div>

      <div className="flood-content">
        <h2 className="flood-eyebrow" id="why-i-build">Why I build</h2>
        <p className="flood-statement">
          <span className="flood-line">
            <span className="flood-word">I still</span>{" "}
            <span className="flood-word">get a</span>{" "}
            <span className="flood-word flood-kick">
              kick
              <svg className="flood-rays" viewBox="0 0 50 48" aria-hidden="true">
                <path d="M7 28 10 5M21 32 39 12M28 42 46 37" />
              </svg>
            </span>
          </span>{" "}
          <span className="flood-line">
            <span className="flood-word">out of</span>{" "}
            <span className="flood-word">seeing</span>
          </span>{" "}
          <span className="flood-line flood-code">
            <Glyph kind="star4" size="0.68em" />
            <span className="flood-word">my</span>{" "}
            <span className="flood-word">code</span>
            <Glyph kind="star4" size="0.68em" />
          </span>{" "}
          <span className="flood-line">
            <span className="flood-word">
              move
              <svg className="flood-underline" viewBox="0 0 204 24" aria-hidden="true">
                <path d="M4 16Q80 1 200 6Q91 9 52 20" />
              </svg>
            </span>{" "}
            <span className="flood-word">a wheel.</span>
            <svg className="flood-wheel" viewBox="0 0 108 80" aria-hidden="true">
              <path d="M9 25h25M3 40h21M15 55h17" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              <g className="wheel-rim" stroke="currentColor" strokeWidth="5">
                <circle cx="67" cy="40" r="36" fill="var(--ink-lavender)" />
                <circle cx="67" cy="40" r="26" fill="var(--fg)" />
                <path d="M67 14v52M44 27l46 26M44 53l46-26" />
                <circle cx="67" cy="40" r="9" fill="var(--ink-amber)" />
              </g>
            </svg>
          </span>
        </p>
      </div>
    </section>
  );
};
