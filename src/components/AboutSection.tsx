import { PROFILE } from "../data/profile";
import { Glyph } from "./Glyphs";
import { RevealBlock, RevealHeading } from "./RevealHeading";

export const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="frame">
        <div className="section-meta-row">
          <span className="mono-label">02 / ABOUT</span>
          <span className="mono-label">{PROFILE.education}</span>
        </div>

        <RevealHeading>
          A LITTLE
          <br />
          <span className="signal-text">ABOUT ME.</span>
        </RevealHeading>

        <div className="about-editorial-grid">
          <div className="about-rail-col">
            {/* quang.studio-inspired torn zig-zag paper Developer Receipt card */}
            <RevealBlock delay={100}>
              <aside
                className="receipt-card"
                aria-label="Developer summary receipt"
                data-detect="DEV_RECEIPT"
                data-conf="0.97"
              >
                <div className="receipt-head">
                  <strong>{PROFILE.brandWord.toUpperCase()}.DEV</strong>
                  <span>#002026</span>
                </div>
                <div className="receipt-dash" />
                <div className="receipt-row">
                  <span>BASE</span>
                  <span>HYD · IST</span>
                </div>
                <div className="receipt-row">
                  <span>DEGREE</span>
                  <span>BTECH AI · VJIT</span>
                </div>
                <div className="receipt-row">
                  <span>AI / CV</span>
                  <span>YOLO · OPENCV</span>
                </div>
                <div className="receipt-row">
                  <span>BACKEND</span>
                  <span>NODE · FASTAPI</span>
                </div>
                <div className="receipt-row">
                  <span>AUTO</span>
                  <span>N8N · WEBHOOKS</span>
                </div>
                <div className="receipt-row">
                  <span>LEAD</span>
                  <span>VRITTI · DEVUP</span>
                </div>
                <div className="receipt-dash" />
                <div className="receipt-total">
                  <span>STATUS</span>
                  <span>OPEN TO BUILD ✓</span>
                </div>
                <div className="receipt-barcode" aria-hidden="true" />
              </aside>
            </RevealBlock>
          </div>

          <div className="about-prose-col">
            <RevealBlock>
              <p className="about-lead">
                I study artificial intelligence at <strong>Vidya Jyothi Institute of Technology</strong> in Hyderabad.
                My campus is also where I build and test robots.
              </p>
              <p className="about-body">
                With Guido, I worked on turning a visitor’s question into directions.
                For our campus vehicle, I worked on spotting obstacles with a camera.
                I also lead technical research at Vritti and help run developer events at DevUp Society.
              </p>
            </RevealBlock>

            {/* ashishtewari.in-inspired stack count proof pills */}
            <RevealBlock delay={120}>
              <div className="proof-pills" aria-label="Core engineering strengths">
                {PROFILE.proofPills.map((p) => (
                  <span key={p.label} className="proof-pill">
                    <span className="proof-pill-dot" aria-hidden="true" />
                    <strong>{p.label}</strong>
                    <span className="proof-pill-count">{p.count}</span>
                  </span>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>

        {/* Monumental Stats Block (JAB.DEV + leandropuca.it halftone dot-matrix numerals) */}
        <div className="stats-wrapper">
          <div className="stats-block">
            {PROFILE.stats.map((st, i) => (
              <RevealBlock key={st.label} delay={i * 90} className="stat-row">
                <div className="stat-left">
                  <span className="halftone-num stat-value">{st.value}</span>
                  <span className="stat-label">{st.label}</span>
                </div>
                <Glyph kind={st.glyph} size="clamp(36px, 4vw, 64px)" className="stat-glyph" />
              </RevealBlock>
            ))}
          </div>

          <div
            className="stats-cube-prop float-prop"
            data-detect="AI_NEURAL_CUBE"
            data-conf="0.97"
            style={{ "--r": "6deg" } as React.CSSProperties}
            aria-hidden="true"
          >
            <img
              src="/images/opt/prop-cube.webp"
              alt=""
              width={460}
              height={460}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
