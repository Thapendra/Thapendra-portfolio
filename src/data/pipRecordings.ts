// Only the URLs are bundled. Each recording loads when its caption appears.
const clips = import.meta.glob<string>("../assets/pip/*.mp3", {
  eager: true, query: "?url", import: "default",
});

const names: Record<string, string> = {
  "Beep boop! I’m Pip. Tap for sound!": "top",
  "Hard hat on. Pick a project. I supervised both.": "work",
  "Wait for the wheel. That’s my cue to roll.": "why",
  "Meet my human. Check the receipt for his specs.": "about",
  "Lab goggles on. Pick a tile to see what he builds.": "capabilities",
  "20 seconds. Pick one part per column.": "simulator",
  "Class is in. Here’s how he got into AI.": "career",
  "Still curious? Peek inside the experiments.": "labs",
  "I dressed up for this. Say hi to Thapendra.": "contact",
  "That’s Guido. He gives campus tours. I got the website.": "guido",
  "Make way! See how TRAFFIQ gets an ambulance through.": "traffiq",
  "Follow the money. See how deposits stay out of trading returns.": "the-long-run",
  "Look, no driver. See what fits in a ₹1 lakh build.": "adas-campus-vehicle",
  "Toolbox open. Pick one to look under the hood.": "page-work",
  "Safety first. Follow the source links to GitHub.": "page-labs",
  "The short version. Print it to save a PDF.": "page-resume",
  "You’ve got the floor. Start with what you want to build.": "page-inquire",
  "You nailed it! I’ll put in a good word.": "won",
  "Back to the bench. Try the Edge Kit with YOLOv8n.": "failed",
  "Photo finish. Tap the parts instead of dragging.": "timeout",
  "No timer here. Flip a switch and watch the latency.": "sandbox",
  "Boop received. Altitude gained.": "tap-1",
  "Two left feet. Zero feet, actually.": "tap-2",
  "A tiny bow for excellent taste.": "tap-3",
  "Look, no propellers!": "tap-4",
  "That tap just charged my battery.": "tap-5",
  "My fans are humming in B flat.": "tap-6",
  "Thapendra builds. I take the credit.": "tap-7",
  "Back where I started. Nailed it.": "tap-8",
  "AI & Computer Vision. Look for YOLOv8 / YOLOX and OpenCV.": "skill-ai-cv",
  "Full-Stack Web Apps. Look for React / Next.js and TypeScript.": "skill-fullstack",
  "Automation & Chatbots. Look for n8n Workflows and Webhooks.": "skill-automation",
  "Embedded AI & IoT. Look for Edge Inference and Sensor Loops.": "skill-embedded",
  "Simulation & Geo Data. Look for Three.js / R3F and Leaflet / QGIS.": "skill-simulation",
  "UI Engineering & Perf. Look for Web Vitals and Responsive UX.": "skill-ux",
  "My pick for you. Try AI Document Q&A Starter.": "ai-rag-starter",
  "My pick for you. Try Editorial Portfolio Architecture.": "motion-portfolio-kit",
  "Scanner on. Move over an object to identify it.": "scan"
};

export const pipRecordings = Object.fromEntries(
  Object.entries(names).map(([line, name]) => [line, clips[`../assets/pip/${name}.mp3`]]),
);
