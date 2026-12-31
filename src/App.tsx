import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DraftingRails } from "./components/DraftingFrame";
import { CustomCursor } from "./components/CustomCursor";
import { Header } from "./components/Header";
import { MenuOverlay } from "./components/MenuOverlay";
import { AvatarModal } from "./components/AvatarModal";
import { PortfolioGuide } from "./components/PortfolioGuide";
import { Footer } from "./components/Footer";
import { LaunchIntro } from "./components/LaunchIntro";
import { VisionScanner } from "./components/VisionScanner";
import { HomePage } from "./pages/HomePage";
import { WorkArchivePage } from "./pages/WorkArchivePage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { LabsPage } from "./pages/LabsPage";
import { InquirePage } from "./pages/InquirePage";
import { ResumePage } from "./pages/ResumePage";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const lenisRef = useRef<Lenis | null>(null);
  const firstMountRef = useRef(true);

  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [overLime, setOverLime] = useState(false);
  const [scanActive, setScanActive] = useState(false);
  const [routeSweepKey, setRouteSweepKey] = useState(0);
  // Visitors can still play the intro from the menu or footer.
  const [showLaunch, setShowLaunch] = useState(false);

  const [accent, setAccent] = useState<"lime" | "teal">(() => {
    try {
      const saved = window.localStorage.getItem("dt-accent");
      return saved === "teal" ? "teal" : "lime";
    } catch {
      return "lime";
    }
  });

  // Sync accent theme token on <html>
  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    try {
      window.localStorage.setItem("dt-accent", accent);
    } catch {
      // ignore storage errors
    }
  }, [accent]);

  // Lenis smooth scroll wired cleanly to GSAP ScrollTrigger (stored in lenisRef for instant route resets!)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenisRef.current = null;
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // FIX blank-page bug: synchronously reset Lenis + window scroll BEFORE browser paints the new route,
  // refresh ScrollTrigger & Lenis dimensions after mount, and trigger smooth top-bar sweep!
  useLayoutEffect(() => {
    setMenuOpen(false);
    setOverLime(false);

    if (!hash || hash === "#top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true, force: true });
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    if (firstMountRef.current) {
      firstMountRef.current = false;
    } else {
      setRouteSweepKey((k) => k + 1);
    }

    const rafId = requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh(true);
      if (hash && hash !== "#top") {
        const el = document.getElementById(hash.slice(1));
        if (el instanceof HTMLElement) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { duration: 0.9, force: true });
          } else {
            el.scrollIntoView({ behavior: "instant" });
          }
        }
      }
    });

    const settleId = window.setTimeout(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh(true);
    }, 280);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(settleId);
    };
  }, [pathname, hash]);

  // Smooth anchor scrolling inside any page (prevents fighting Lenis!)
  useEffect(() => {
    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!(el instanceof HTMLElement)) return;
      e.preventDefault();
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 0.95 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    };
    document.addEventListener("click", onAnchorClick);
    return () => document.removeEventListener("click", onAnchorClick);
  }, []);

  // Lock body & Lenis scroll while full-screen menu, avatar modal, or launch intro is active
  useEffect(() => {
    const locked = menuOpen || avatarOpen || showLaunch;
    document.documentElement.style.overflow = locked ? "hidden" : "";
    if (locked) lenisRef.current?.stop();
    else lenisRef.current?.start();
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen, avatarOpen, showLaunch]);

  // Toggle YOLOv8 Scan Mode via 'S' key (outside form fields)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key.toLowerCase() === "s" && !showLaunch && !menuOpen && !avatarOpen) {
        setScanActive((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showLaunch, menuOpen, avatarOpen]);

  const toggleAccent = useCallback(() => {
    setAccent((prev) => (prev === "lime" ? "teal" : "lime"));
  }, []);

  const handleNavigateHash = useCallback(
    (targetHash: string) => {
      setMenuOpen(false);
      if (pathname === "/") {
        const el = document.querySelector(targetHash);
        if (el instanceof HTMLElement) {
          // Land on the finished statement, after its pinned reveal.
          const scene = ScrollTrigger.getById(targetHash.slice(1));
          const target = targetHash === "#top" ? 0 : scene ? scene.end - 20 : el;
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { duration: 0.95, force: true });
          } else if (typeof target === "number") {
            window.scrollTo(0, target);
          } else {
            target.scrollIntoView({ behavior: "instant" });
          }
        }
      } else {
        navigate(targetHash === "#top" ? "/" : `/${targetHash}`);
      }
    },
    [pathname, navigate]
  );

  const handleReplayIntro = useCallback(() => {
    setMenuOpen(false);
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    setShowLaunch(true);
  }, []);

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 0.9 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className={`site-shell ${showLaunch ? "is-launching" : ""}`}>
      {showLaunch && <LaunchIntro onComplete={() => setShowLaunch(false)} />}

      {routeSweepKey > 0 && (
        <div
          key={routeSweepKey}
          className="route-progress is-running"
          aria-hidden="true"
        />
      )}

      <PortfolioGuide hidden={showLaunch || menuOpen || avatarOpen} scanning={scanActive} />
      <CustomCursor />
      <VisionScanner active={scanActive} onExit={() => setScanActive(false)} />
      <DraftingRails />
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onOpenAvatar={() => setAvatarOpen(true)}
        overLightSection={overLime}
        scanActive={scanActive}
        onToggleScan={() => setScanActive((prev) => !prev)}
      />
      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        accent={accent}
        onToggleAccent={toggleAccent}
        onNavigateHash={handleNavigateHash}
        onReplayIntro={handleReplayIntro}
      />
      <AvatarModal open={avatarOpen} onClose={() => setAvatarOpen(false)} />

      <main>
        <div key={pathname} className="route-stage">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenAvatar={() => setAvatarOpen(true)}
                  onLimeActive={setOverLime}
                />
              }
            />
            <Route path="/work" element={<WorkArchivePage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="/labs" element={<LabsPage />} />
            <Route path="/inquire" element={<InquirePage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route
              path="*"
              element={
                <HomePage
                  onOpenAvatar={() => setAvatarOpen(true)}
                  onLimeActive={setOverLime}
                />
              }
            />
          </Routes>
        </div>
      </main>

      <Footer
        accent={accent}
        onToggleAccent={toggleAccent}
        onReplayIntro={handleReplayIntro}
        onScrollTop={handleScrollTop}
      />
    </div>
  );
};

export default App;
