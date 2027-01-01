import { useEffect, useMemo, useState } from "react";
import { Glyph } from "./Glyphs";
import { RevealBlock } from "./RevealHeading";

/* ── Sandbox Mode Layers ── */
interface ToggleLayer {
  id: string;
  label: string;
  desc: string;
  latencyDelta: number;
  scoreDelta: number;
  note: string;
}

const LAYERS: ToggleLayer[] = [
  {
    id: "ts",
    label: "Strict TypeScript",
    desc: "Compile-time contracts across UI & APIs",
    latencyDelta: 0,
    scoreDelta: 18,
    note: "Runtime type bugs eliminated before merge.",
  },
  {
    id: "webp",
    label: "WebP + Code Splitting",
    desc: "Lazy routes & compressed responsive assets",
    latencyDelta: -340,
    scoreDelta: 24,
    note: "Smaller downloads help the first view load sooner.",
  },
  {
    id: "cache",
    label: "DB Indexes & Caching",
    desc: "Indexed SQL/Mongo queries + edge TTL",
    latencyDelta: -210,
    scoreDelta: 22,
    note: "Repeated API reads stay fast under load.",
  },
  {
    id: "rag",
    label: "Structured AI Guardrails",
    desc: "Schema validation + retrieval grounding",
    latencyDelta: -90,
    scoreDelta: 16,
    note: "Hallucinations caught with typed outputs.",
  },
];

/* ── 20-Second "Build My Stack" Drag-or-Click Quest ── */
type SlotId = "model" | "compute" | "storage" | "automation";

interface QuestOption {
  id: string;
  slot: SlotId;
  name: string;
  costK: number; // ₹ in thousands
  latencyMs: number;
  accuracy: number; // delta or base for model
  tag: string;
}

const SLOT_META: { id: SlotId; title: string }[] = [
  { id: "model", title: "01 / VISION MODEL" },
  { id: "compute", title: "02 / RUNTIME" },
  { id: "storage", title: "03 / DATA LAYER" },
  { id: "automation", title: "04 / AUTOMATION" },
];

const QUEST_OPTIONS: QuestOption[] = [
  // Model (base accuracy)
  { id: "yolov8n", slot: "model", name: "YOLOv8n", costK: 0, latencyMs: 68, accuracy: 86, tag: "₹0 · 68ms · 86%" },
  { id: "vit", slot: "model", name: "Heavy ViT-L", costK: 18, latencyMs: 280, accuracy: 93, tag: "₹18k · 280ms · 93%" },
  { id: "mock", slot: "model", name: "Heuristic Blob", costK: 0, latencyMs: 14, accuracy: 48, tag: "₹0 · 14ms · 48%" },

  // Compute
  { id: "edge", slot: "compute", name: "Edge Kit + Flask", costK: 42, latencyMs: 56, accuracy: 4, tag: "₹42k · +56ms · +4%" },
  { id: "cloud", slot: "compute", name: "Cloud A100 GPU", costK: 86, latencyMs: 165, accuracy: 6, tag: "₹86k · +165ms · +6%" },
  { id: "wasm", slot: "compute", name: "Browser WASM", costK: 8, latencyMs: 128, accuracy: -3, tag: "₹8k · +128ms · -3%" },

  // Storage
  { id: "idb", slot: "storage", name: "IndexedDB + SQL", costK: 4, latencyMs: 28, accuracy: 3, tag: "₹4k · +28ms · +3%" },
  { id: "unidx", slot: "storage", name: "Unindexed Cloud DB", costK: 12, latencyMs: 185, accuracy: 0, tag: "₹12k · +185ms · 0%" },
  { id: "json", slot: "storage", name: "Flat JSON File", costK: 0, latencyMs: 12, accuracy: -2, tag: "₹0 · +12ms · -2%" },

  // Automation
  { id: "n8n", slot: "automation", name: "n8n + Webhooks", costK: 6, latencyMs: 24, accuracy: 4, tag: "₹6k · +24ms · +4%" },
  { id: "cron", slot: "automation", name: "Manual Cron", costK: 0, latencyMs: 88, accuracy: -3, tag: "₹0 · +88ms · -3%" },
  { id: "micro", slot: "automation", name: "Custom FastAPI", costK: 28, latencyMs: 36, accuracy: 3, tag: "₹28k · +36ms · +3%" },
];

const BUDGET_LIMIT_K = 100; // ₹1 Lakh
const LATENCY_LIMIT_MS = 250;
const ACCURACY_TARGET = 85;
const QUEST_SECONDS = 20;

type QuestState = "idle" | "running" | "won" | "failed" | "timeout";

export const PipelineSimulator = () => {
  const [open, setOpen] = useState(false);

  return (
    <section id="simulator" className="sim-section" aria-label="Engineering challenge">
      <div className="frame">
        <button type="button" className="quest-toggle" aria-expanded={open}
          aria-controls="challenge-content" onClick={() => setOpen(!open)}>
          <Glyph kind="bolt" size={36} />
          <span>{open ? "Close the challenge" : "Try the engineering challenge"}</span>
          <small className="mono-label">20 sec · Optional</small>
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <div id="challenge-content" hidden={!open}>
          <p>Build a stack against the clock or use the untimed sandbox. Costs and scores are illustrative.</p>
          {open && <StackChallenge />}
        </div>
      </div>
    </section>
  );
};

const StackChallenge = () => {
  const [mode, setMode] = useState<"quest" | "sandbox">("quest");

  /* Sandbox state */
  const [enabled, setEnabled] = useState<string[]>(["ts", "webp"]);

  /* Quest state */
  const [questState, setQuestState] = useState<QuestState>("idle");
  const [timeLeft, setTimeLeft] = useState(QUEST_SECONDS);
  const [picked, setPicked] = useState<Partial<Record<SlotId, string>>>({});
  const [dragOverSlot, setDragOverSlot] = useState<SlotId | null>(null);
  const [failReason, setFailReason] = useState("");
  const [winTime, setWinTime] = useState(0);

  // Countdown loop while quest is running
  useEffect(() => {
    if (questState !== "running") return;
    const start = performance.now();
    const initial = timeLeft;
    const id = window.setInterval(() => {
      const elapsed = (performance.now() - start) / 1000;
      const next = Math.max(0, initial - elapsed);
      setTimeLeft(next);
      if (next <= 0) {
        window.clearInterval(id);
        setQuestState("timeout");
        setFailReason("Time's up! Try starting faster with YOLOv8n + Edge Kit.");
      }
    }, 60);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questState]);

  const startQuest = () => {
    setPicked({});
    setFailReason("");
    setWinTime(0);
    setTimeLeft(QUEST_SECONDS);
    setQuestState("running");
  };

  const assignOption = (opt: QuestOption) => {
    if (questState !== "running") return;
    setPicked((prev) => ({ ...prev, [opt.slot]: opt.id }));
  };

  const clearSlot = (slot: SlotId) => {
    setPicked((prev) => {
      const next = { ...prev };
      delete next[slot];
      return next;
    });
  };

  const questMetrics = useMemo(() => {
    const chosen = SLOT_META.map((s) =>
      QUEST_OPTIONS.find((o) => o.id === picked[s.id])
    ).filter((o): o is QuestOption => Boolean(o));

    const filledCount = chosen.length;
    const costK = chosen.reduce((s, o) => s + o.costK, 0);
    const latencyMs = chosen.reduce((s, o) => s + o.latencyMs, 0);
    const accuracy =
      picked.model === undefined
        ? 0
        : Math.max(0, Math.min(99, chosen.reduce((s, o) => s + o.accuracy, 0)));

    const budgetOk = costK <= BUDGET_LIMIT_K;
    const latencyOk = filledCount === 0 || latencyMs <= LATENCY_LIMIT_MS;
    const accuracyOk = accuracy >= ACCURACY_TARGET;

    return { chosen, filledCount, costK, latencyMs, accuracy, budgetOk, latencyOk, accuracyOk };
  }, [picked]);

  const deployQuest = () => {
    if (questMetrics.filledCount < 4) {
      setFailReason("Fill all 4 architecture slots before deploying.");
      return;
    }
    const issues: string[] = [];
    if (!questMetrics.budgetOk) issues.push(`Over ₹1L budget (₹${questMetrics.costK}k)`);
    if (!questMetrics.latencyOk) issues.push(`Too slow (${questMetrics.latencyMs}ms > 250ms)`);
    if (!questMetrics.accuracyOk) issues.push(`Accuracy below 85% (${questMetrics.accuracy}%)`);

    if (issues.length > 0) {
      setQuestState("failed");
      setFailReason(`${issues.join(" · ")} — restart and try a different stack!`);
      return;
    }
    setWinTime(Number((QUEST_SECONDS - timeLeft).toFixed(1)));
    setQuestState("won");
    setFailReason("");
  };

  /* Sandbox calculations */
  const toggle = (id: string) => {
    setEnabled((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const sandboxMetrics = useMemo(() => {
    const baseLatency = 820;
    const baseScore = 20;
    const latency = Math.max(
      140,
      baseLatency +
        LAYERS.filter((l) => enabled.includes(l.id)).reduce((s, l) => s + l.latencyDelta, 0)
    );
    const score = Math.min(
      100,
      baseScore +
        LAYERS.filter((l) => enabled.includes(l.id)).reduce((s, l) => s + l.scoreDelta, 0)
    );
    const status =
      score >= 95
        ? "Production-ready rocket."
        : score >= 75
        ? "Solid shipping baseline."
        : score >= 50
        ? "Works — leaves real speed on the table."
        : "Fragile prototype mode.";
    return { latency, score, status };
  }, [enabled]);

  const rankLabel =
    questMetrics.costK <= 56 && questMetrics.latencyMs <= 180
      ? "S-TIER ARCHITECT"
      : winTime <= 10
      ? "A-TIER BUILDER"
      : "SHIPPED ✓";

  return (
    <div data-challenge={mode === "sandbox" ? mode : questState}>
        <RevealBlock className="sim-card">
          <div className="sim-mode-bar">
            <div className="sim-mode-tabs" role="tablist" aria-label="Simulator mode">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "quest"}
                className={`sim-mode-tab ${mode === "quest" ? "is-active" : ""}`}
                onClick={() => setMode("quest")}
              >
                20s STACK QUEST
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "sandbox"}
                className={`sim-mode-tab ${mode === "sandbox" ? "is-active" : ""}`}
                onClick={() => { setMode("sandbox"); setQuestState("idle"); setPicked({}); setTimeLeft(QUEST_SECONDS); }}
              >
                SANDBOX
              </button>
            </div>

            {mode === "quest" && (
              <div
                className={`quest-timer-pill ${
                  questState === "running" && timeLeft <= 5 ? "is-urgent" : ""
                }`}
                role="timer"
              >
                <span className="status-dot" />
                <span>{timeLeft.toFixed(1)}s</span>
              </div>
            )}
          </div>

          {mode === "quest" ? (
            <div>
              <div className="sim-head">
                <div>
                  <span className="mono-label">DRAG OR CLICK · BEAT THE CLOCK</span>
                  <h3 className="sim-title">
                    BUILD MY <span className="signal-text">AI STACK</span>
                  </h3>
                </div>
                {questState === "idle" ? (
                  <button type="button" className="pill pill-signal" onClick={startQuest}>
                    Start 20s Quest ▸
                  </button>
                ) : (
                  <button type="button" className="pill pill-outline pill-sm" onClick={startQuest}>
                    ↺ Restart
                  </button>
                )}
              </div>

              <p className="quest-brief">
                Press Start, then pick a stack for a campus AI app with a{" "}
                <strong>₹1,00,000 budget</strong>, <strong>≤ 250ms latency</strong>, and{" "}
                <strong>≥ 85% accuracy</strong>. Drag or tap a chip for each slot.
              </p>

              {/* Live constraint gauges */}
              <div className="quest-gauges" aria-live="polite">
                <div
                  className={`quest-gauge ${
                    questMetrics.filledCount === 0
                      ? ""
                      : questMetrics.budgetOk
                      ? "is-pass"
                      : "is-fail"
                  }`}
                >
                  <div className="quest-gauge-top">
                    <span className="mono-label">COST / ₹100K</span>
                    <strong>₹{questMetrics.costK}k</strong>
                  </div>
                  <div className="quest-gauge-bar">
                    <div style={{ width: `${Math.min(100, questMetrics.costK)}%` }} />
                  </div>
                </div>

                <div
                  className={`quest-gauge ${
                    questMetrics.filledCount === 0
                      ? ""
                      : questMetrics.latencyOk
                      ? "is-pass"
                      : "is-fail"
                  }`}
                >
                  <div className="quest-gauge-top">
                    <span className="mono-label">LATENCY / 250MS</span>
                    <strong>{questMetrics.latencyMs}ms</strong>
                  </div>
                  <div className="quest-gauge-bar">
                    <div
                      style={{
                        width: `${Math.min(100, (questMetrics.latencyMs / LATENCY_LIMIT_MS) * 100)}%`,
                      }}
                    />
                  </div>
                </div>

                <div
                  className={`quest-gauge ${
                    questMetrics.filledCount === 0
                      ? ""
                      : questMetrics.accuracyOk
                      ? "is-pass"
                      : "is-fail"
                  }`}
                >
                  <div className="quest-gauge-top">
                    <span className="mono-label">ACCURACY / 85%</span>
                    <strong>{questMetrics.accuracy}%</strong>
                  </div>
                  <div className="quest-gauge-bar">
                    <div style={{ width: `${Math.min(100, questMetrics.accuracy)}%` }} />
                  </div>
                </div>
              </div>

              {/* 4 Drop Slots */}
              <div className="quest-slots">
                {SLOT_META.map((slot) => {
                  const opt = QUEST_OPTIONS.find((o) => o.id === picked[slot.id]);
                  return (
                    <div
                      key={slot.id}
                      className={`quest-slot ${opt ? "is-filled" : ""} ${
                        dragOverSlot === slot.id ? "is-over" : ""
                      }`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverSlot(slot.id);
                      }}
                      onDragLeave={() => setDragOverSlot(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverSlot(null);
                        const optId = e.dataTransfer.getData("text/plain");
                        const found = QUEST_OPTIONS.find(
                          (o) => o.id === optId && o.slot === slot.id
                        );
                        if (found) assignOption(found);
                      }}
                    >
                      <span className="mono-label">{slot.title}</span>
                      {opt ? (
                        <>
                          <span className="quest-slot-name">{opt.name}</span>
                          <span className="quest-slot-stats">{opt.tag}</span>
                          <button
                            type="button"
                            className="quest-slot-clear"
                            onClick={() => clearSlot(slot.id)}
                          >
                            Remove
                          </button>
                        </>
                      ) : (
                        <span className="quest-slot-empty">Drop or click below</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Draggable / Clickable Options Tray */}
              <div className="quest-tray">
                {SLOT_META.map((slot) => (
                  <div key={slot.id} className="quest-tray-col">
                    {QUEST_OPTIONS.filter((o) => o.slot === slot.id).map((opt) => {
                      const active = picked[slot.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={questState !== "running"}
                          draggable={questState === "running"}
                          onDragStart={(e) => {
                            e.dataTransfer.setData("text/plain", opt.id);
                          }}
                          onClick={() => assignOption(opt)}
                          className={`quest-chip ${active ? "is-selected" : ""}`}
                          aria-pressed={active}
                        >
                          <strong>{opt.name}</strong>
                          <span>{opt.tag}</span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="quest-actions">
                <span className="mono-label">
                  SLOTS FILLED: {questMetrics.filledCount} / 4
                </span>
                <button
                  type="button"
                  className="pill pill-signal"
                  onClick={deployQuest}
                  disabled={questMetrics.filledCount < 4 || questState !== "running"}
                >
                  Deploy Build ↗
                </button>
              </div>

              {questState === "won" && (
                <div className="quest-result is-win" role="status">
                  <div>
                    <span className="quest-rank">{rankLabel}</span>
                    <strong>
                      Shipped in {winTime}s — ₹{questMetrics.costK}k ·{" "}
                      {questMetrics.latencyMs}ms · {questMetrics.accuracy}% accuracy!
                    </strong>
                  </div>
                  <button type="button" className="pill pill-dark pill-sm" onClick={startQuest}>
                    Play again ↺
                  </button>
                </div>
              )}

              {(questState === "failed" || questState === "timeout" || (failReason && questState === "running")) && (
                <div className="quest-result is-loss" role="status">
                  <strong>{failReason}</strong>
                  <button type="button" className="pill pill-dark pill-sm" onClick={startQuest}>
                    Retry ↺
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="sim-head">
                <div>
                  <span className="mono-label">INTERACTIVE PROOF / TRY TOGGLING</span>
                  <h3 className="sim-title">
                    HOW I SHIP <span className="signal-text">PRODUCTION</span> APPS
                  </h3>
                </div>
                <div className="sim-readout" aria-live="polite">
                  <div className="sim-metric">
                    <span className="mono-label">EST. LCP</span>
                    <strong>{sandboxMetrics.latency}ms</strong>
                  </div>
                  <div className="sim-metric">
                    <span className="mono-label">RELIABILITY</span>
                    <strong>{sandboxMetrics.score}/100</strong>
                  </div>
                </div>
              </div>

              <div className="sim-bar-track" aria-hidden="true">
                <div className="sim-bar-fill" style={{ width: `${sandboxMetrics.score}%` }} />
              </div>

              <div className="sim-grid">
                {LAYERS.map((layer) => {
                  const active = enabled.includes(layer.id);
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggle(layer.id)}
                      className={`sim-toggle ${active ? "is-on" : ""}`}
                    >
                      <span className="sim-check" aria-hidden="true">
                        {active ? "✓" : ""}
                      </span>
                      <span className="sim-toggle-copy">
                        <strong>{layer.label}</strong>
                        <span>{layer.desc}</span>
                        {active && <em>{layer.note}</em>}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="sim-verdict" aria-live="polite">
                <Glyph kind="bolt" size={18} className="inline-glyph" />
                <span>{sandboxMetrics.status}</span>
              </div>
            </div>
          )}
        </RevealBlock>
    </div>
  );
};
