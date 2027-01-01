import { CAPABILITIES } from "./capabilities";
import { LABS } from "./labs";
import { PROJECTS } from "./projects";

export type Outfit = "plain" | "builder" | "dj" | "lab" | "formal" | "pilot" | "grad";
export type Cue = { look: Outfit; lead: string; line: string };

export const stops = [
  { id: "top", look: "plain", lead: "Beep boop! I’m Pip.", line: "Tap me!" },
  { id: "work", look: "builder", lead: "Hard hat on.", line: "Pick a project. I supervised both." },
  { id: "why", look: "dj", lead: "Wait for the wheel.", line: "That’s my cue to roll." },
  { id: "capabilities", look: "lab", lead: "Lab goggles on.", line: "Pick a tile to see what he builds." },
  { id: "about", look: "plain", lead: "Meet my human.", line: "Check the receipt for his specs." },
  { id: "career", look: "grad", lead: "Class is in.", line: "Here’s how he got into AI." },
  { id: "simulator", look: "pilot", lead: "20 seconds.", line: "Pick one part per column." },
  { id: "labs", look: "lab", lead: "Still curious?", line: "Peek inside the experiments." },
  { id: "contact", look: "formal", lead: "I dressed up for this.", line: "Say hi to Thapendra." },
] as const;

export const pageCues: Record<string, Cue> = {
  "/work": { look: "builder", lead: "Toolbox open.", line: "Pick one to look under the hood." },
  "/labs": { look: "lab", lead: "Safety first.", line: "Follow the source links to GitHub." },
  "/resume": { look: "grad", lead: "The short version.", line: "Print it to save a PDF." },
  "/inquire": { look: "formal", lead: "You’ve got the floor.", line: "Start with what you want to build." },
};

export const projects: Record<string, Cue> = {
  guido: { look: "dj", lead: "That’s Guido.", line: "He gives campus tours. I got the website." },
  traffiq: { look: "pilot", lead: "Make way!", line: "See how TRAFFIQ gets an ambulance through." },
  "the-long-run": { look: "formal", lead: "Follow the money.", line: "See how deposits stay out of trading returns." },
  "adas-campus-vehicle": { look: "builder", lead: "Look, no driver.", line: "See what fits in a ₹1 lakh build." },
};

export const challenge: Record<string, Cue> = {
  running: { look: "pilot", lead: "", line: "" },
  won: { look: "grad", lead: "You nailed it!", line: "I’ll put in a good word." },
  failed: { look: "builder", lead: "Back to the bench.", line: "Try the Edge Kit with YOLOv8n." },
  timeout: { look: "pilot", lead: "Photo finish.", line: "Tap the parts instead of dragging." },
  sandbox: { look: "lab", lead: "No timer here.", line: "Flip a switch and watch the latency." },
};

// A small content-based recommender. Keep only the current visit’s interests,
// using the same project, skill and lab descriptions the visitor sees.
const stopWords = new Set(["and", "the", "for", "with", "from", "this", "that", "using", "are", "into", "real", "time"]);
const terms = (value: string) => new Set(
  (value.toLowerCase().match(/[a-z0-9]{2,}/g) ?? []).filter(word => !stopWords.has(word))
);
const profiles = new Map([
  ...PROJECTS.map(p => [p.slug, terms([p.subtitle, ...p.tools, p.summary].join(" "))] as const),
  ...CAPABILITIES.map(c => [c.id, terms([c.title, c.details, ...c.deliverables].join(" "))] as const),
]);

export function suggestLab(interests: string[]): Cue | undefined {
  const scores = LABS.map(lab => {
    const words = terms([lab.title, lab.summary, lab.slug, lab.badge, ...lab.stack].join(" "));
    let score = 0;
    interests.forEach((id, index) => {
      const profile = profiles.get(id);
      if (!profile) return;
      const overlap = [...words].filter(t => profile.has(t)).length;
      score += overlap / (Math.sqrt(words.size * profile.size) * 3 ** index);
    });
    return { lab, score };
  }).sort((a, b) => b.score - a.score);
  if (!scores[0]?.score || scores[0].score === scores[1]?.score) return;
  return { look: "lab", lead: "My pick for you.", line: "Try " + scores[0].lab.title + "." };
}
