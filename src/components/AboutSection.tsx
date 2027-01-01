import { PROFILE } from "../data/profile";
import { Glyph } from "./Glyphs";
import { NeuralCube } from "./NeuralCube";
import { Toolbox } from "./Toolbox";
import { RevealBlock, RevealHeading } from "./RevealHeading";

export const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="frame">
        <div className="section-meta-row">
          <span className="mono-label">03 / ABOUT</span>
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
                  <span>#00{new Date().getFullYear()}</span>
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
                Sometimes the bug is in my code. Sometimes it’s a loose wire. I study artificial intelligence at <strong>Vidya Jyothi Institute of Technology</strong> in Hyderabad.
                My campus is also where I build and test robots.
              </p>
              <p className="about-body">
                With Guido, I worked on turning a visitor’s question into directions.
                For our campus vehicle, I worked on spotting obstacles with a camera.
                I also lead technical research at Vritti and help run developer events at DevUp Society.
              </p>
            </RevealBlock>

            <RevealBlock delay={120}>
              <a className="pill pill-outline toolbox-jump" href="#toolbox">
                <Glyph kind="clover" size="1.4em" /> Explore my tech stack ↓
              </a>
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

          <NeuralCube />
        </div>
        <Toolbox />
      </div>
    </section>
  );
};
