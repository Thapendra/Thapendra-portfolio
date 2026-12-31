export interface LabItem {
  slug: string;
  title: string;
  badge: string;
  summary: string;
  stack: string[];
  accent: "lime" | "dark";
  repoUrl: string;
  demoUrl?: string;
}

export const LABS: LabItem[] = [
  {
    slug: "ai-rag-starter",
    title: "AI Document Q&A Starter",
    badge: "AI Experiment",
    summary:
      "Lightweight RAG workflow blueprint pairing chunking, vector retrieval, and streaming responses inside a clean TypeScript + Python setup.",
    stack: ["Python", "TypeScript", "LLM APIs", "RAG"],
    accent: "dark",
    repoUrl: "https://github.com/Thapendra",
  },
  {
    slug: "motion-portfolio-kit",
    title: "Editorial Portfolio Architecture",
    badge: "Open source",
    summary:
      "The exact design system powering this site — drafting rails, Lenis smooth scroll, ScrollTrigger acid-lime flood, and zero-bloat WebP assets.",
    stack: ["React", "Vite", "Lenis", "GSAP", "CSS Tokens"],
    accent: "lime",
    repoUrl: "https://github.com/Thapendra",
    demoUrl: "/",
  },
];
