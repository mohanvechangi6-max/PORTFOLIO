import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Award, GraduationCap, Briefcase, ChevronRight } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const timelineEvents = [
  {
    type: 'achievement',
    title: 'AAROHAN Hackathon Winner / Finalist',
    organization: 'ITDA Paderu',
    period: 'September 2026',
    location: 'Paderu, Andhra Pradesh',
    description:
      'Developed innovative civic and healthcare digital solutions for tribal area development. Honored for rapid prototyping, robust system architecture, and community-centric impact.',
    tags: ['Hackathon Finalist', 'Tribal Healthcare & Civic Tech', 'Prototype to MVP'],
    icon: <Award size={20} color="#00E5FF" />,
  },
  {
    type: 'fellowship',
    title: 'AAROHAN AI Fellowship 2026',
    organization: 'AAROHAN Foundation',
    period: '2026',
    location: 'Andhra Pradesh, India',
    description:
      'Intensive fellowship focused on advanced full-stack software development, modern machine learning workflows with Python, and architecting scalable web applications with MERN stack.',
    tags: ['AI Fellowship', 'MERN Stack', 'Applied Machine Learning', 'Peer Mentorship'],
    icon: <Briefcase size={20} color="#8B5CF6" />,
  },
  {
    type: 'education',
    title: 'Master of Commerce (M.Com)',
    organization: 'Dr. B.R. Ambedkar University',
    period: 'Sep 2023 – May 2025',
    location: 'Srikakulam / AP, India',
    description:
      'Rigorous postgraduate program emphasizing business mathematics, quantitative research, statistical analysis, and organizational systems, bridging commercial logic with modern software solutions.',
    tags: ['Quantitative Analysis', 'Statistical Modeling', 'Business Management'],
    icon: <GraduationCap size={20} color="#2563EB" />,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="section-subtitle">Chronology</span>
          <h2 className="section-title">
            Education & <span className="gradient-text">Milestones</span>
          </h2>
          <p className="section-desc">
            An overview of my academic foundation, competitive hackathon recognitions, and engineering fellowship trajectory.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div
          style={{
            position: 'relative',
            maxWidth: '850px',
            margin: '0 auto',
            padding: '1rem 0',
          }}
        >
          {/* Central neon glowing spine */}
          <div
            style={{
              position: 'absolute',
              top: '15px',
              bottom: '15px',
              left: '26px',
              width: '2px',
              background: 'linear-gradient(180deg, #00E5FF 0%, #2563EB 50%, #8B5CF6 100%)',
              boxShadow: '0 0 12px rgba(0, 229, 255, 0.4)',
            }}
            className="timeline-spine"
          />

          {/* Timeline Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {timelineEvents.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                style={{
                  display: 'flex',
                  gap: '2rem',
                  alignItems: 'flex-start',
                  position: 'relative',
                }}
              >
                {/* Node Orb */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    minWidth: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: '#080B1A',
                    border: '2px solid rgba(0, 229, 255, 0.5)',
                    boxShadow: '0 0 20px rgba(0, 229, 255, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.icon}
                </div>

                {/* Timeline Card */}
                <div
                  className="glass-card"
                  style={{
                    flex: 1,
                    padding: '1.75rem',
                  }}
                >
                  {/* Meta row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.8rem',
                        fontFamily: 'JetBrains Mono, monospace',
                        color: '#00E5FF',
                        background: 'rgba(0, 229, 255, 0.08)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '999px',
                        border: '1px solid rgba(0, 229, 255, 0.25)',
                      }}
                    >
                      <Calendar size={13} />
                      {item.period}
                    </span>

                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.82rem',
                        color: '#64748B',
                      }}
                    >
                      <MapPin size={14} />
                      {item.location}
                    </span>
                  </div>

                  {/* Title & Organization */}
                  <h3
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: '700',
                      color: '#F8FAFC',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: '#93C5FD',
                      fontWeight: '600',
                      marginBottom: '1rem',
                    }}
                  >
                    {item.organization}
                  </p>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: '#94A3B8',
                      lineHeight: '1.65',
                      marginBottom: '1.25rem',
                    }}
                  >
                    {item.description}
                  </p>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.75rem',
                          fontFamily: 'JetBrains Mono, monospace',
                          color: '#C4B5FD',
                          background: 'rgba(139, 92, 246, 0.1)',
                          border: '1px solid rgba(139, 92, 246, 0.25)',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '6px',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
