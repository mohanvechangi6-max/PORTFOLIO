import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Sparkles, MapPin, Award, CheckCircle2 } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = personalData.rolesTyped;
    const currentRole = roles[currentRoleIndex];
    let timeout;

    if (!isDeleting && displayedText !== currentRole) {
      // Typing
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 70);
    } else if (!isDeleting && displayedText === currentRole) {
      // Pause at full word
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedText !== '') {
      // Deleting
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 40);
    } else if (isDeleting && displayedText === '') {
      // Switch to next
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '8.5rem', paddingBottom: '4rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3.5rem', alignItems: 'center' }} className="hero-grid">
          
          {/* Left Column: Intro */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {/* Status Pill */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.4rem 0.95rem',
                  background: 'rgba(0, 229, 255, 0.08)',
                  border: '1px solid rgba(0, 229, 255, 0.3)',
                  borderRadius: '999px',
                  fontSize: '0.82rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  color: '#00E5FF',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#10B981',
                    boxShadow: '0 0 10px #10B981',
                    display: 'inline-block',
                  }}
                />
                {personalData.status}
              </span>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.4rem 0.95rem',
                  background: 'rgba(139, 92, 246, 0.1)',
                  border: '1px solid rgba(139, 92, 246, 0.3)',
                  borderRadius: '999px',
                  fontSize: '0.82rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  color: '#C4B5FD',
                }}
              >
                <Award size={14} color="#8B5CF6" />
                {personalData.fellowship}
              </span>
            </div>

            {/* Main Greeting */}
            <div>
              <p style={{ color: '#94A3B8', fontSize: '1.15rem', fontWeight: '500', marginBottom: '0.5rem' }}>
                👋 Hi there, I'm
              </p>
              <h1
                style={{
                  fontSize: '3.1rem',
                  fontWeight: '800',
                  lineHeight: '1.1',
                  letterSpacing: '-0.03em',
                  color: '#F8FAFC',
                }}
                className="hero-name"
              >
                Mohan <span className="gradient-text">Vechangi</span>
              </h1>
            </div>

            {/* Typing dynamic banner */}
            <div
              style={{
                background: 'rgba(14, 20, 44, 0.65)',
                border: '1px solid rgba(37, 99, 235, 0.3)',
                padding: '0.85rem 1.25rem',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                minHeight: '52px',
              }}
            >
              <span style={{ color: '#00E5FF', fontFamily: 'JetBrains Mono, monospace', fontSize: '1.1rem' }}>&gt;</span>
              <p
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '1.05rem',
                  fontWeight: '600',
                  color: '#F8FAFC',
                  margin: 0,
                }}
              >
                {displayedText}
                <span
                  style={{
                    display: 'inline-block',
                    width: '2px',
                    height: '1.1em',
                    backgroundColor: '#00E5FF',
                    marginLeft: '3px',
                    verticalAlign: 'middle',
                    animation: 'blink 1s infinite',
                  }}
                />
              </p>
            </div>

            {/* Short Bio */}
            <p style={{ color: '#94A3B8', fontSize: '1.08rem', lineHeight: '1.7', maxWidth: '580px' }}>
              Specialized in building end-to-end full-stack web applications with <strong style={{ color: '#F8FAFC' }}>React.js</strong>, <strong style={{ color: '#F8FAFC' }}>Node.js</strong>, <strong style={{ color: '#F8FAFC' }}>Express</strong>, and <strong style={{ color: '#F8FAFC' }}>MongoDB</strong>. Based in Visakhapatnam, crafting scalable architectures with seamless user experiences.
            </p>

            {/* Location */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748B', fontSize: '0.9rem' }}>
              <MapPin size={16} color="#00E5FF" />
              <span>{personalData.location}</span>
            </div>

            {/* Dual Glowing Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn btn-primary">
                <span>View My Projects</span>
                <ArrowRight size={18} />
              </a>

              <a href="#contact" className="btn btn-outline">
                <Mail size={18} />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo with animated gradient border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
          >
            {/* Outer Glow Halo */}
            <div
              style={{
                position: 'absolute',
                inset: '-28px',
                borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(0, 229, 255, 0.3) 0%, rgba(37, 99, 235, 0.2) 42%, rgba(139, 92, 246, 0.12) 62%, transparent 76%)',
                filter: 'blur(24px)',
                opacity: 0.9,
                zIndex: 0,
              }}
            />

            {/* Animated Gradient Border Box */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                padding: '3px',
                borderRadius: '32px',
                background: 'linear-gradient(135deg, #00E5FF, #2563EB, #8B5CF6, #00E5FF)',
                backgroundSize: '300% 300%',
                animation: 'gradientShift 8s ease infinite',
                boxShadow: '0 20px 70px rgba(0, 0, 0, 0.4), 0 0 32px rgba(0, 229, 255, 0.25)',
              }}
            >
              <div
                style={{
                  background: 'linear-gradient(160deg, rgba(14, 20, 44, 0.98), #080B1A 72%)',
                  borderRadius: '28px',
                  padding: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    width: '340px',
                    height: '450px',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    position: 'relative',
                    background: 'linear-gradient(145deg, #12304b 0%, #0b1428 55%, #160e2c 100%)',
                  }}
                  className="hero-avatar-box"
                >
                  <img
                    src="/mohan.jpeg"
                    alt="Mohan Vechangi"
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'block',
                      objectFit: 'cover',
                      objectPosition: 'center 24%',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(5, 10, 25, 0.08) 45%, rgba(5, 10, 25, 0.68) 100%), linear-gradient(135deg, rgba(0, 229, 255, 0.1), transparent 42%, rgba(139, 92, 246, 0.12))',
                      pointerEvents: 'none',
                    }}
                  />
                  <div style={{ position: 'absolute', left: 18, bottom: 18, color: '#F8FAFC', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', letterSpacing: '0.04em' }}>
                    MOHAN VECHANGI
                  </div>
                </div>

                {/* Floating pill badge */}
                <div
                  style={{
                    marginTop: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'rgba(37, 99, 235, 0.15)',
                    padding: '0.4rem 1rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(0, 229, 255, 0.3)',
                  }}
                >
                  <Sparkles size={14} color="#00E5FF" />
                  <span style={{ fontSize: '0.82rem', fontFamily: 'JetBrains Mono, monospace', color: '#F8FAFC' }}>
                    Full-Stack MERN Specialist
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
        @media (max-width: 768px) {
          .hero-name {
            font-size: 2.4rem !important;
          }
          .hero-avatar-box {
            width: min(300px, calc(100vw - 5rem)) !important;
            height: min(400px, calc((100vw - 5rem) * 1.33)) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
