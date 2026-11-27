import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import Preloader from './components/Preloader';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#080B1A' }}>
      {/* Loading Animation on First Load */}
      {loading && <Preloader onLoaded={() => setLoading(false)} />}

      {/* Cyber Grid Pattern Background */}
      <div className="bg-grid-pattern" />

      {/* Interactive Floating Particle Background Canvas */}
      <ParticleBackground />

      {/* Futuristic Glow Orbs */}
      <div className="bg-glow-orb-1" />
      <div className="bg-glow-orb-2" />
      <div className="bg-glow-orb-3" />

      {/* Application Content */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Resume />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
