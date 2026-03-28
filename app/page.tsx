import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import HotTopicsSection from "./components/HotTopicsSection";
import AboutSection from "./components/AboutSection";
import InsightsSection from "./components/InsightsSection";

export default function Home() {
  return (
    <div className="min-w-[320px] bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <HotTopicsSection />
        <AboutSection />
        <InsightsSection />
      </main>
    </div>
  );
}
