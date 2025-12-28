import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Strengths from './components/Strengths';
import ExtraCurricular from './components/ExtraCurricular';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-dark">
      {/* Cursor Glow Effect */}
      <CursorGlow />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Strengths />
        <ExtraCurricular />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

