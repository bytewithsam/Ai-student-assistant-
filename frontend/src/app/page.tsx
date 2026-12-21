import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { LandingSections } from "@/components/landing/landing-sections";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#070c14]">
      <Navbar />
      <HeroSection />
      <LandingSections />
    </main>
  );
}
