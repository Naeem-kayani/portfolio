import React, { useEffect, useState } from 'react';
import Navbar from './components/navigation/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';
import Services from './components/sections/Services';
import Footer from './components/sections/Footer';
import AnnouncementBar from './components/ui/AnnouncementBar';
import Preloader from './components/ui/Preloader';
import SectionNavigator from './components/ui/SectionNavigator';
import WhatsAppButton from './components/ui/WhatsAppButton';
import ThemeToggle from './components/ui/ThemeToggle';
import CinematicBackground from './components/ui/CinematicBackground';
import AbstractShapes from './components/3d/AbstractShapes';
import useTilt from './hooks/useTilt';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [isDark,  setIsDark]  = useState(true);

  // Apply theme class
  useEffect(() => {
    const html = document.documentElement;
    isDark ? html.classList.remove('light') : html.classList.add('light');
  }, [isDark]);

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo(0, 0);
    }
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  // 3D tilt on all .tilt-card elements (activates after preloader done)
  useTilt('.tilt-card');

  return (
    <div style={{ backgroundColor: 'var(--bg)', color: 'var(--text-primary)', minHeight: '100vh', position: 'relative' }}>
      <Preloader isLoaded={!loading} />

      {!loading && (
        <>
          {/* Fixed cinematic 3D background — always behind everything */}
          <CinematicBackground />
          <AbstractShapes />

          <div className="relative z-10 w-full">
            <SectionNavigator />
            <WhatsAppButton />
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark(d => !d)} />

            <AnnouncementBar />
            <Navbar />
            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Services />
              <Experience />
              <Contact />
              <Footer />
            </main>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
