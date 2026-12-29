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
import { Panel, useButtonFill } from './components/Motion';
import Preloader from './components/Preloader';

function App() {
  const [loading, setLoading] = useState(true);
  useButtonFill();

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#080B1A' }}>
      {/* Loading Animation on First Load */}
      {loading && <Preloader onLoaded={() => setLoading(false)} />}

      <Navbar />
      <main>
        <Panel id="home" order={0}><Hero /></Panel>
        <Panel id="about" order={1}><About /></Panel>
        <Panel id="skills" order={2}><Skills /></Panel>
        <Panel id="projects" order={3}><Projects /></Panel>
        <Panel id="experience" order={4}><Experience /></Panel>
        <Panel id="resume" order={5}><Resume /></Panel>
        <Panel id="contact" order={6}>
          <Contact />
          <Footer />
        </Panel>
      </main>
    </div>
  );
}

export default App;
