import { Link } from "react-router-dom";
import { CAREER_STEPS } from "../data/career";
import { RevealBlock, RevealHeading } from "./RevealHeading";

/**
 * Inspired by quang.studio's dashed horizontal career ledger timeline.
 */
export const CareerTimeline = () => {
  return (
    <section id="career" className="career-section">
      <div className="frame">
        <div className="section-meta-row">
          <span className="mono-label">04 / JOURNEY</span>
          <span className="mono-label">EDUCATION &amp; CRAFT</span>
        </div>

        <RevealHeading>
          HOW I <span className="signal-text">GOT HERE</span>
        </RevealHeading>

        <div className="career-ledger">
          {CAREER_STEPS.map((step, i) => (
            <RevealBlock
              key={step.code}
              delay={i * 70}
              className={`career-row ${step.isFuture ? "is-future" : ""}`}
            >
              <div className="career-step-code">
                <span className="step-sq" aria-hidden="true" />
                <span>{step.code}</span>
              </div>

              <div className="career-sentence">
                <span className="career-muted">{step.verb}</span>{" "}
                <strong>{step.org}</strong>{" "}
                <span className="career-muted">{step.roleLabel}</span>{" "}
                <strong className="career-role-accent">{step.role}</strong>
              </div>

              <div className="career-range">
                <span>{step.from}</span>
                <span aria-hidden="true">→</span>
                <strong>{step.to}</strong>
              </div>

              <p className="career-note">
                {step.note}{" "}
                {step.isFuture && (
                  <Link to="/inquire" className="career-inline-link">
                    Start a conversation ↗
                  </Link>
                )}
              </p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
};
