import { useState } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/profile";
import { RevealHeading } from "../components/RevealHeading";
import { BusinessCard3D } from "../components/BusinessCard3D";
import { FaqAccordion } from "../components/FaqAccordion";
import { Divider } from "../components/DraftingFrame";

/**
 * Inquire Page combining:
 * - sergioaoun.com inline Mad-Libs contact letter inside a warm bone card
 * - sergioaoun.com 3D flippable business card
 * - ashishtewari.in 6-item FAQ accordion
 */
export const InquirePage = () => {
  const [name, setName] = useState("");
  const [need, setNeed] = useState("a full-stack web app");
  const [goal, setGoal] = useState("shipping fast with clean code");
  const [senderEmail, setSenderEmail] = useState("");
  const [copiedNote, setCopiedNote] = useState(false);

  const builtMessage = `Hey ${PROFILE.shortName}, I'm ${
    name.trim() || "[your name]"
  } and I'm looking for ${need}. What I care most about is ${goal}. Reach me at ${
    senderEmail.trim() || "[your email]"
  }.`;

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Project / Role Inquiry from ${name.trim() || "your portfolio"}`
  )}&body=${encodeURIComponent(builtMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(builtMessage);
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 2200);
    } catch {
      // ignore clipboard errors gracefully
    }
  };

  return (
    <section className="page-section">
      <div className="frame">
        <div className="page-top-nav">
          <Link to="/" className="pill pill-outline pill-sm">
            ← Back home
          </Link>
          <span className="mono-label">INQUIRE · {PROFILE.timezoneLabel}</span>
        </div>

        <RevealHeading as="h1">
          LET&apos;S <span className="signal-text">BUILD IT</span>
        </RevealHeading>

        <div className="inquire-grid">
          {/* Warm bone Mad-Libs contact letter */}
          <div className="madlibs-card">
            <span className="mono-label madlibs-label">Tell me about your idea</span>
            <p className="madlibs-prose">
              <span className="letter-text">Hey {PROFILE.shortName}, I&apos;m </span>
              <label htmlFor="inq-name">Your name</label>
              <input
                id="inq-name"
                name="name"
                autoComplete="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="your name"
                aria-label="Your name"
                className="madlibs-input"
              />{" "}
              <span className="letter-text">and I need </span>
              <label htmlFor="inq-need">What do you need?</label>
              <select
                id="inq-need"
                name="need"
                value={need}
                onChange={(e) => setNeed(e.target.value)}
                aria-label="What do you need?"
                className="madlibs-select"
              >
                <option value="an AI / computer vision system">a vision system</option>
                <option value="a full-stack web app">a web app</option>
                <option value="an n8n automation workflow">an n8n workflow</option>
                <option value="an AI / full-stack engineer">an AI engineer</option>
                <option value="an embedded AI / IoT build">an IoT build</option>
              </select>
              <span className="letter-text">. What I care most about is </span>
              <label htmlFor="inq-goal">What matters most?</label>
              <select
                id="inq-goal"
                name="goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                aria-label="What matters most?"
                className="madlibs-select"
              >
                <option value="shipping fast with clean code">fast delivery</option>
                <option value="performance and crisp UX">speed and UX</option>
                <option value="scalable architecture">scalability</option>
                <option value="practical AI impact">practical AI</option>
              </select>
              <span className="letter-text">. Reach me at </span>
              <label htmlFor="inq-email">Your email</label>
              <input
                id="inq-email"
                name="email"
                autoComplete="email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@company.com"
                aria-label="Your email"
                className="madlibs-input madlibs-input-wide"
              />
              <span className="letter-text">.</span>
            </p>

            <div className="madlibs-actions">
              <a href={mailtoHref} className="pill pill-signal">
                Open email app ↗
              </a>
              <button type="button" className="pill pill-dark" onClick={handleCopy}>
                {copiedNote ? "Copied note ✓" : "Copy message"}
              </button>
            </div>
          </div>

          {/* 3D Flippable Business Card */}
          <aside className="inquire-card-col">
            <BusinessCard3D />
          </aside>
        </div>
      </div>

      <Divider />

      <div className="frame faq-section">
        <div className="section-meta-row">
          <span className="mono-label">FAQ</span>
          <span className="mono-label">QUESTIONS, ANSWERED</span>
        </div>
        <RevealHeading>BEFORE YOU SEND</RevealHeading>
        <FaqAccordion />
      </div>
    </section>
  );
};
