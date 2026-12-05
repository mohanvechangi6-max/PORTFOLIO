import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Mail, Sparkles, MapPin, Award, CheckCircle2 } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const roleColors = ['#4ADE80', '#F87171', '#FACC15', '#60A5FA', '#C084FC'];
const nameGradientColors = ['#00E5FF', '#22D3EE', '#38BDF8', '#3B82F6', '#6366F1', '#8B5CF6', '#A78BFA', '#C084FC'];

const renderAnimatedNameWord = (word, startIndex, gradient = false) => (
  <span className="hero-name-word">
    {Array.from(word).map((letter, index) => (
      <span
        key={`${word}-${index}`}
        className="hero-name-letter"
        style={{
          animationDelay: `${(startIndex + index) * 0.11}s`,
          ...(gradient ? { color: nameGradientColors[index % nameGradientColors.length] } : {}),
        }}
        aria-hidden="true"
      >
        {letter}
      </span>
    ))}
  </span>
);

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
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
                  fontSize: '3.5rem',
                  fontWeight: '800',
                  lineHeight: '1.1',
                  letterSpacing: '-0.03em',
                  color: '#F8FAFC',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
                className="hero-name"
                aria-label="Mohan Vechangi"
              >
                {renderAnimatedNameWord('Mohan', 0)}{' '}
                {renderAnimatedNameWord('Vechangi', 6, true)}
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
                <span style={{ color: roleColors[currentRoleIndex] }}>{displayedText}</span>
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
              Specialized in building end-to-end full-stack web applications with <strong style={{ color: '#61DAFB' }}>React.js</strong>, <strong style={{ color: '#F7DF1E' }}>JavaScript</strong>, <strong style={{ color: '#68D391' }}>Node.js</strong>, <strong style={{ color: '#FB923C' }}>Express</strong>, <strong style={{ color: '#4ADE80' }}>MongoDB</strong>, <strong style={{ color: '#60A5FA' }}>Python</strong>, <strong style={{ color: '#C084FC' }}>RESTful APIs</strong>, and <strong style={{ color: '#F472B6' }}>ML</strong>. Based in Visakhapatnam, crafting scalable architectures with seamless user experiences.
            </p>

            {/* Location */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748B', fontSize: '0.9rem' }}>
              <MapPin size={16} color="#F87171" className="hero-location-icon" />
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
            initial={shouldReduceMotion ? false : { opacity: 0, x: 28, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
                left: '12px',
                zIndex: 2,
                padding: '3px',
                borderRadius: '32px',
                background: 'linear-gradient(135deg, #00E5FF, #2563EB, #8B5CF6, #00E5FF)',
                backgroundSize: '300% 300%',
                boxShadow: '0 20px 70px rgba(0, 0, 0, 0.4), 0 0 32px rgba(0, 229, 255, 0.25)',
              }}
              className="hero-photo-frame"
            >
              <div
                style={{
                  background: 'linear-gradient(160deg, rgba(14, 20, 44, 0.98), #080B1A 72%)',
                  borderRadius: '28px',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: '460px',
                    height: '568px',
                    borderRadius: '26px',
                    overflow: 'hidden',
                    position: 'relative',
                    background: 'linear-gradient(145deg, #12304b 0%, #0b1428 55%, #160e2c 100%)',
                  }}
                  className="hero-avatar-box"
                >
                  <img
                    src="/mohan.jpeg?v=2"
                    alt="Mohan Vechangi"
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'block',
                      objectFit: 'cover',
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
                  <div className="hero-name-typing" style={{ position: 'absolute', left: '50%', bottom: '3.5rem', transform: 'translateX(-50%)', zIndex: 2, color: '#F8FAFC', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.84rem', letterSpacing: '0.04em', textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)' }}>
                    <span className="hero-name-typing-text">MOHAN VECHANGI</span>
                  </div>
                </div>

                {/* Floating pill badge */}
                <div
                  className="hero-specialist-badge"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: '1rem',
                    transform: 'translateX(-50%)',
                    zIndex: 3,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    whiteSpace: 'nowrap',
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
        @keyframes specialistBadgeBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.55; }
        }
        @keyframes locationPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.16); }
        }
        @keyframes nameTyping {
          0%, 6% { width: 0; }
          42%, 70% { width: 15ch; }
          100% { width: 0; }
        }
        @keyframes nameCursorBlink {
          0%, 49% { border-color: #F8FAFC; }
          50%, 100% { border-color: transparent; }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes heroPhotoFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes odeToJoyLetter {
          0%, 100% { transform: translateY(0); filter: brightness(1); }
          22% { transform: translateY(var(--name-bounce-height, -7px)); filter: brightness(1.2); }
          44% { transform: translateY(0); filter: brightness(1); }
        }
        .hero-specialist-badge {
          animation: specialistBadgeBlink 2s ease-in-out infinite;
        }
        .hero-photo-frame {
          animation: gradientShift 8s ease infinite, heroPhotoFloat 6s ease-in-out infinite;
        }
        .hero-location-icon {
          transform-origin: center;
          animation: locationPulse 1.8s ease-in-out infinite;
        }
        .hero-name-word {
          display: inline-block;
          white-space: nowrap;
        }
        .hero-name-letter {
          --name-bounce-height: -7px;
          display: inline-block;
          animation: odeToJoyLetter 2.4s ease-in-out infinite;
        }
        .hero-name-typing {
          width: 15ch;
          overflow: hidden;
          text-align: left;
          white-space: nowrap;
        }
        .hero-name-typing-text {
          display: inline-block;
          width: 0;
          overflow: hidden;
          white-space: nowrap;
          color: #F87171;
          border-right: 2px solid #F8FAFC;
          animation: nameTyping 8s steps(14, end) infinite, nameColorCycle 48s steps(1, end) infinite, nameCursorBlink 0.75s step-end infinite;
        }
        @keyframes nameColorCycle {
          0%, 16.66% { color: #F87171; }
          16.67%, 33.33% { color: #FACC15; }
          33.34%, 50% { color: #4ADE80; }
          50.01%, 66.66% { color: #38BDF8; }
          66.67%, 83.33% { color: #A78BFA; }
          83.34%, 100% { color: #F472B6; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-specialist-badge,
          .hero-photo-frame,
          .hero-location-icon {
            animation: none;
          }
          .hero-name-letter {
            --name-bounce-height: -3px;
            animation-duration: 3.6s;
          }
          .hero-name-typing-text {
            width: auto;
            color: #F8FAFC;
            border-right: 0;
            animation: none;
          }
        }
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1199px) {
          .hero-name {
            font-size: 2.8rem !important;
          }
        }
        @media (max-width: 768px) {
          .hero-name {
            font-size: clamp(1.8rem, 9vw, 2.2rem) !important;
          }
          .hero-avatar-box {
            width: min(360px, calc(100vw - 3.25rem)) !important;
            height: min(488px, calc((100vw - 3.25rem) * 1.35 + 8px)) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
