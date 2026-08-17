import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Experience from "./components/Experience.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import InteractiveTerminal from "./components/InteractiveTerminal.jsx";
import TestimonialsAndStats from "./components/TestimonialsAndStats.jsx";
import ResumeModal from "./components/ResumeModal.jsx";

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-cyan-400 selection:text-black font-sans antialiased overflow-x-hidden transition-colors duration-300">
      {/* Subtle Ambient Glow Spheres */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[180px] pointer-events-none z-0" />

      {/* Fluid Custom Cursor */}
      <CustomCursor />

      {/* Resume Viewer Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* Navigation Header */}
      <Navbar onOpenResume={handleOpenResume} />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero onOpenResume={handleOpenResume} />
        <About />
        <InteractiveTerminal />
        <Experience />
        <Skills />
        <Projects />
        <TestimonialsAndStats />
        <Contact onOpenResume={handleOpenResume} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
