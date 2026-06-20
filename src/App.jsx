import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
// 3D background
import ParticleBackground from './components/ParticleBackground';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading a few assets or minimum time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="relative w-full h-full bg-[#050505] text-[#f3f4f6] font-['Outfit'] selection:bg-primary/30 selection:text-white">
        <CustomCursor />
        {loading && <LoadingScreen />}
        
        <div className={loading ? "opacity-0 invisible h-screen overflow-hidden" : "opacity-100 visible transition-opacity duration-1000"}>
          {/* Global Particle Background */}
          <div className="fixed inset-0 z-0 pointer-events-none opacity-50">
             <ParticleBackground />
          </div>

          <ScrollProgress />
          <Navbar />
          
          <main className="relative z-10">
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Contact />
          </main>
          
          <Footer className="relative z-10" />
        </div>
      </div>
    </Router>
  );
}

export default App;
