import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code, ExternalLink, Terminal } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section spy
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 900,
        padding: scrolled ? '0.85rem 0' : '1.35rem 0',
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(8, 11, 26, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(37, 99, 235, 0.2)' : '1px solid transparent',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a
          href="#home"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            textDecoration: 'none',
            color: '#F8FAFC',
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.3), rgba(0, 229, 255, 0.2))',
              border: '1px solid rgba(0, 229, 255, 0.4)',
              boxShadow: '0 0 15px rgba(0, 229, 255, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Terminal size={20} color="#00E5FF" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: '800', fontSize: '1.2rem', letterSpacing: '-0.02em', lineHeight: '1.1' }}>
              MOHAN<span style={{ color: '#00E5FF' }}>.V</span>
            </span>
            <span style={{ fontSize: '0.7rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>
              MERN STACK DEV
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'none' }} className="desktop-nav">
          <ul style={{ display: 'flex', alignItems: 'center', gap: '2rem', listStyle: 'none' }}>
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <li key={item.name} style={{ position: 'relative' }}>
                  <a
                    href={item.href}
                    style={{
                      textDecoration: 'none',
                      fontSize: '0.92rem',
                      fontWeight: isActive ? '600' : '500',
                      color: isActive ? '#00E5FF' : '#94A3B8',
                      transition: 'color 0.2s ease',
                      padding: '0.4rem 0',
                      display: 'inline-block',
                    }}
                    onMouseEnter={(e) => (e.target.style.color = '#00E5FF')}
                    onMouseLeave={(e) => {
                      if (!isActive) e.target.style.color = '#94A3B8';
                    }}
                  >
                    {item.name}
                  </a>
                  {isActive && (
                    <motion.div
                      layoutId="activeUnderline"
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '2px',
                        background: 'linear-gradient(90deg, #00E5FF, #2563EB)',
                        boxShadow: '0 0 8px #00E5FF',
                        borderRadius: '2px',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Action Button & Mobile Hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a
            href="#contact"
            className="btn btn-outline nav-cta"
            style={{
              padding: '0.55rem 1.25rem',
              fontSize: '0.85rem',
              borderColor: 'rgba(0, 229, 255, 0.4)',
              display: 'none',
            }}
          >
            Hire Me
          </a>

          {/* Hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            style={{
              background: 'rgba(14, 20, 44, 0.8)',
              border: '1px solid rgba(0, 229, 255, 0.3)',
              borderRadius: '10px',
              padding: '0.55rem',
              color: '#F8FAFC',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            className="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X size={22} color="#00E5FF" /> : <Menu size={22} color="#00E5FF" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(8, 11, 26, 0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(0, 229, 255, 0.25)',
              overflow: 'hidden',
              padding: '1.5rem 0',
            }}
          >
            <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      textDecoration: 'none',
                      color: isActive ? '#00E5FF' : '#F8FAFC',
                      fontSize: '1.05rem',
                      fontWeight: isActive ? '700' : '500',
                      padding: '0.5rem 0',
                      borderLeft: isActive ? '3px solid #00E5FF' : '3px solid transparent',
                      paddingLeft: '0.75rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>{item.name}</span>
                    {isActive && (
                      <span style={{ fontSize: '0.75rem', color: '#00E5FF', fontFamily: 'JetBrains Mono, monospace' }}>
                        ● Active
                      </span>
                    )}
                  </a>
                );
              })}
              <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn btn-primary"
                  style={{ width: '100%', textAlign: 'center' }}
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 900px) {
          .desktop-nav {
            display: block !important;
          }
          .nav-cta {
            display: inline-flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
