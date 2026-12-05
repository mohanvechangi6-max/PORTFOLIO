import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, Globe2, Compass, CheckCircle2, Award, Sparkles } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.15,
      ease: 'easeOut',
    },
  }),
};

const languageColors = [
  { background: 'rgba(16, 185, 129, 0.12)', border: 'rgba(52, 211, 153, 0.3)' },
  { background: 'rgba(248, 113, 113, 0.12)', border: 'rgba(248, 113, 113, 0.3)' },
  { background: 'rgba(250, 204, 21, 0.12)', border: 'rgba(250, 204, 21, 0.3)' },
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Profile & Background</span>
          <h2 className="section-title">
            Driven by Innovation, <span className="gradient-text">Grounded in Execution</span>
          </h2>
          <p className="section-desc">
            A versatile Full-Stack MERN developer blending rigorous analytical acumen with modern software engineering practices to architect responsive, high-performance web products.
          </p>
        </div>

        {/* 3 Glassmorphism Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '3rem',
          }}
        >
          {/* Card 1: Academic & Analytical Core */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="glass-card"
            style={{
              padding: '2rem',
              background: 'linear-gradient(145deg, rgba(37, 99, 235, 0.2), rgba(0, 229, 255, 0.07))',
              border: '1px solid rgba(0, 229, 255, 0.42)',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'rgba(37, 99, 235, 0.15)',
                border: '1px solid rgba(37, 99, 235, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
              }}
            >
              <GraduationCap size={26} color="#00E5FF" />
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: '700', marginBottom: '0.75rem', color: '#F8FAFC' }}>
              Academic Foundation
            </h3>
            <p style={{ color: '#00E5FF', fontWeight: '600', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
              Master of Commerce (M.Com)
            </p>
            <p style={{ color: '#94A3B8', fontSize: '0.85rem', fontFamily: 'JetBrains Mono, monospace', marginBottom: '1rem' }}>
              Dr. B.R. Ambedkar University (Sep 2023 – May 2025)
            </p>

            <p style={{ color: '#94A3B8', fontSize: '0.92rem', lineHeight: '1.65', marginBottom: '1.25rem' }}>
              Combines deep financial quantitative analysis with modern algorithmic problem-solving. This academic background equips me with unique product intuition, data modeling precision, and commercial mindset.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38BDF8', fontSize: '0.85rem' }}>
              <CheckCircle2 size={16} />
              <span>Statistical & Logical Rigor</span>
            </div>
          </motion.div>

          {/* Card 2: Career Goals & Vision */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="glass-card"
            style={{
              padding: '2rem',
              background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.2), rgba(34, 197, 94, 0.07))',
              border: '1px solid rgba(52, 211, 153, 0.42)',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'rgba(0, 229, 255, 0.15)',
                border: '1px solid rgba(0, 229, 255, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
              }}
            >
              <Target size={26} color="#00E5FF" />
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: '700', marginBottom: '0.75rem', color: '#F8FAFC' }}>
              Career Vision & Focus
            </h3>
            <p style={{ color: '#00E5FF', fontWeight: '600', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
              Aspiring Full-Stack Software Engineer
            </p>
            <p style={{ color: '#94A3B8', fontSize: '0.85rem', fontFamily: 'JetBrains Mono, monospace', marginBottom: '1rem' }}>
              Open to Full-Time Engineering Roles
            </p>

            <p style={{ color: '#94A3B8', fontSize: '0.92rem', lineHeight: '1.65', marginBottom: '1.25rem' }}>
              Dedicated to joining forward-thinking engineering teams to architect scalable microservices, resilient APIs, and seamless React frontend interfaces. Passionate about clean code, unit testing, and agile collaboration.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38BDF8', fontSize: '0.85rem' }}>
              <CheckCircle2 size={16} />
              <span>MERN Stack Production Ready</span>
            </div>
          </motion.div>

          {/* Card 3: Multilingual & Cultural Aptitude */}
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="glass-card"
            style={{
              padding: '2rem',
              background: 'linear-gradient(145deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.07))',
              border: '1px solid rgba(167, 139, 250, 0.44)',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'rgba(139, 92, 246, 0.15)',
                border: '1px solid rgba(139, 92, 246, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
              }}
            >
              <Globe2 size={26} color="#A78BFA" />
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: '700', marginBottom: '0.75rem', color: '#F8FAFC' }}>
              Communication & Languages
            </h3>
            <p style={{ color: '#A78BFA', fontWeight: '600', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
              Multilingual Communicator
            </p>
            <p style={{ color: '#94A3B8', fontSize: '0.85rem', fontFamily: 'JetBrains Mono, monospace', marginBottom: '1rem' }}>
              Effective Cross-Functional Team Member
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
              {personalData.languages.map((lang, idx) => {
                const color = languageColors[idx % languageColors.length];
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.5rem 0.85rem',
                      borderRadius: '8px',
                      background: color.background,
                      border: `1px solid ${color.border}`,
                    }}
                  >
                    <span style={{ fontSize: '0.9rem', color: '#F8FAFC' }}>{lang.split(' ')[0]}</span>
                    <span style={{ fontSize: '0.78rem', color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>
                      {lang.split(' ')[1] || 'Fluent'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#A78BFA', fontSize: '0.85rem' }}>
              <CheckCircle2 size={16} />
              <span>Visakhapatnam, Andhra Pradesh</span>
            </div>
          </motion.div>
        </div>

        {/* Highlight Banner: Fellowship & Hackathon */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card"
          style={{
            padding: '2rem 2.5rem',
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.18) 0%, rgba(234, 179, 8, 0.08) 100%)',
            border: '1px solid rgba(250, 204, 21, 0.42)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '16px',
                  background: 'rgba(0, 229, 255, 0.15)',
                  border: '1px solid #00E5FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 20px rgba(0, 229, 255, 0.3)',
                }}
              >
                <Award size={28} color="#00E5FF" />
              </div>
              <div>
                <span style={{ color: '#00E5FF', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
                  KEY MILESTONES
                </span>
                <h4 style={{ fontSize: '1.35rem', fontWeight: '700', color: '#F8FAFC' }}>
                  AAROHAN AI Fellow 2026 & Hackathon Winner at ITDA Paderu
                </h4>
                <p style={{ color: '#94A3B8', fontSize: '0.92rem', marginTop: '0.25rem' }}>
                  Recognized for impactful digital initiatives that bridge healthcare delivery and civic infrastructure for rural & tribal communities.
                </p>
              </div>
            </div>

            <a href="#experience" className="btn btn-outline" style={{ whiteSpace: 'nowrap' }}>
              <span>View Timeline</span>
              <Sparkles size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
