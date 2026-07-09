import GlowBg from "@/components/glow-bg";
import LoadingScreen from "@/components/loading-screen";
import ScrollProgressBar from "@/components/scroll-progress";
import Navbar from "@/components/navbar";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Projects from "@/components/sections/projects";
import GithubStatsSection from "@/components/sections/github-stats";
import Certifications from "@/components/sections/certifications";
import Achievements from "@/components/sections/achievements";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      {/* Interactive global visual handlers */}
      <LoadingScreen />
      <ScrollProgressBar />
      <GlowBg />
      
      <Navbar />

      {/* Structured Sections */}
      <main className="flex-grow">
        <Hero />
        <About />
        <Projects />
        <GithubStatsSection />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

