import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Preloader from './components/Preloader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock application globally to Dark Mode
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <>
      {/* Anime Welcome Preloader Screen */}
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      <div className="min-h-screen flex flex-col font-sans transition-colors duration-300 bg-slate-950 text-slate-100">
        {/* Sticky Navigation Header */}
        <Header />

        {/* Main Content Sections */}
        <main className="flex-grow">
          {/* Section 1: Hero */}
          <Hero />

          {/* Section 2: About Me */}
          <About />

          {/* Section 3: Skills */}
          <Skills />

          {/* Section 4: Projects (Core Interactive Gallery) */}
          <Projects />

          {/* Section 5: Experience Timeline */}
          <Experience />

          {/* Section 6: Achievements */}
          <Achievements />

          {/* Section 8: Contact Message Form */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}

export default App;
