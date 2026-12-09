import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { CursorFollower } from "@/components/CursorFollower";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollToTop } from "@/components/ScrollToTop";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background">
      <div
        aria-hidden
        className="noise-layer pointer-events-none fixed inset-0 z-[90] opacity-[0.028] mix-blend-overlay"
      />

      <Preloader />
      <CursorFollower />
      <ScrollProgress />
      <Navigation />

      <main id="home-content">
        <Hero />
        <Intro />
        <Skills />
        <Services />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
