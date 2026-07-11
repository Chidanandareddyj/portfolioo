import { BackpackSection } from "@/components/BackpackSection";
import { BuildLogSection } from "@/components/BuildLogSection";
import { Butterfly } from "@/components/Butterfly";
import { ContactSection } from "@/components/ContactSection";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { QuestLogSection } from "@/components/QuestLogSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand font-serif selection:bg-theme-text selection:text-theme-bg">
      <Butterfly />
      <HeroSection />
      <BuildLogSection />
      <QuestLogSection />
      <BackpackSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
