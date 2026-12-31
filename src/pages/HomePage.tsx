import { Divider } from "../components/DraftingFrame";
import { Hero } from "../components/Hero";
import { WavyMarquee } from "../components/WavyMarquee";
import { LimeFloodStatement } from "../components/LimeFloodStatement";
import { AboutSection } from "../components/AboutSection";
import { CapabilitiesBento } from "../components/CapabilitiesBento";
import { PipelineSimulator } from "../components/PipelineSimulator";
import { TechMarquee } from "../components/TechMarquee";
import { WorkSection } from "../components/WorkSection";
import { CareerTimeline } from "../components/CareerTimeline";
import { LabsSection } from "../components/LabsSection";

interface HomePageProps {
  onOpenAvatar: () => void;
  onLimeActive: (active: boolean) => void;
}

export const HomePage = ({ onOpenAvatar, onLimeActive }: HomePageProps) => (
  <>
    <Hero onOpenAvatar={onOpenAvatar} />
    <Divider />
    <WorkSection />
    <WavyMarquee />
    <LimeFloodStatement onLimeActive={onLimeActive} />
    <Divider />
    <AboutSection />
    <Divider />
    <CapabilitiesBento />
    <Divider />
    <PipelineSimulator />
    <TechMarquee />
    <Divider />
    <CareerTimeline />
    <Divider />
    <LabsSection />
  </>
);
