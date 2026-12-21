import { CONFIG } from "@/config";
import Footer from "../components/footer";
import AboutSection from "./_components/about-section";
import ArchitectureSection from "./_components/architecture-section";
import HeroSection from "./_components/hero-section";
import MyLatestProjectSection from "./_components/my-latest-project-section";
import QuoteSection from "./_components/quote-section";
import TechStackSection from "./_components/tech-stack-section";

export const metadata = {
  title: "Portfolio",
  description: `${CONFIG.name.first} ${CONFIG.name.last} — ${CONFIG.role} portfolio showcasing projects, tech stack, and background.`,
};

export default function Home() {
  return (
    <div className="dk-safe-layout">
      <HeroSection />
      <AboutSection />
      <ArchitectureSection />
      <TechStackSection />
      <MyLatestProjectSection />
      <QuoteSection />
      <Footer />
    </div>
  );
}
