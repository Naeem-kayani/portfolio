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

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Clear hash on reload if user requested to land on top/about. 
    // The user said "refresh hoo to about anah chiyah nh kah skill"
    // By clearing the hash on mount, the page stays at the top.
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo(0, 0);
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[#0d1117] text-[#e6edf3] font-body selection:bg-[#58a6ff]/30 selection:text-white">
      <Preloader isLoaded={!loading} />

      {!loading && (
        <div className="relative min-h-screen">
          <SectionNavigator />
          <WhatsAppButton />

          <div className="relative z-10 w-full">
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
        </div>
      )}
    </div>
  );
};

export default App;
