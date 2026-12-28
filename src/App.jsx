import bgWorkspace from './assets/bg-workspace.jpg';
import Preloader from './components/Preloader';
import Footer from './layout/Footer';
import Navbar from './layout/Navbar';
import About from './sections/About';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

export default function App() {
  return (
    <div className="relative isolate min-h-screen text-[#FFFFFF]">
      <Preloader />
      {/* Fixed full-bleed electric-violet & obsidian backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#06040A] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgWorkspace})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#06040A]/45 via-[#06040A]/50 to-[#06040A]/82" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06040A]/65 via-transparent to-[#06040A]/55" />
      </div>

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
