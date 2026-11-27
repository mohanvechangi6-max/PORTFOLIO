import React from 'react';
import { Terminal, Github, Linkedin, ArrowUp, Heart, Sparkles } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(37, 99, 235, 0.2)',
        backgroundColor: '#050711',
        padding: '3.5rem 0 2rem 0',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2.5rem',
          }}
        >
          {/* Top Row: Brand & Back to top */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            {/* Brand */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.3), rgba(0, 229, 255, 0.2))',
                  border: '1px solid rgba(0, 229, 255, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Terminal size={18} color="#00E5FF" />
              </div>
              <div>
                <span style={{ fontWeight: '800', fontSize: '1.15rem', color: '#F8FAFC' }}>
                  Mohan Vechangi
                </span>
                <p style={{ fontSize: '0.78rem', color: '#64748B', fontFamily: 'JetBrains Mono, monospace' }}>
                  MERN Stack Developer • Visakhapatnam, AP, India
                </p>
              </div>
            </div>

            {/* Social Icons & Back to top */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mohan Vechangi on GitHub"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(14, 20, 44, 0.8)',
                  border: '1px solid rgba(0, 229, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94A3B8',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#00E5FF';
                  e.currentTarget.style.borderColor = '#00E5FF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#94A3B8';
                  e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.3)';
                }}
              >
                <Github size={18} />
              </a>

              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mohan Vechangi on LinkedIn"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(14, 20, 44, 0.8)',
                  border: '1px solid rgba(37, 99, 235, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94A3B8',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#38BDF8';
                  e.currentTarget.style.borderColor = '#38BDF8';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#94A3B8';
                  e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.3)';
                }}
              >
                <Linkedin size={18} />
              </a>

              <button
                onClick={scrollToTop}
                aria-label="Scroll to top of page"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(0, 229, 255, 0.1)',
                  border: '1px solid rgba(0, 229, 255, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00E5FF',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <ArrowUp size={18} />
              </button>
            </div>
          </div>

          {/* Bottom Row: Copyright & Technologies */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              paddingTop: '1.75rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              fontSize: '0.85rem',
              color: '#64748B',
            }}
          >
            <div>
              © {new Date().getFullYear()} Mohan Vechangi. All rights reserved.
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span>Architected with</span>
              <span style={{ color: '#00E5FF', fontWeight: '600' }}>React (Vite)</span>
              <span>+</span>
              <span style={{ color: '#38BDF8', fontWeight: '600' }}>Node & Express</span>
              <span>+</span>
              <span style={{ color: '#10B981', fontWeight: '600' }}>MongoDB</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
