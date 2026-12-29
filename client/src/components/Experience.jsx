import React from 'react';
import { Calendar, MapPin, Award, GraduationCap, Briefcase, ChevronRight } from 'lucide-react';
import { DrawLine, Reveal, RiseTitle, riseIn } from './Motion';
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
  {
    type: 'education',
    title: 'Bachelor of Commerce (B.Com)',
    organization: 'Govt. Degree College, Chintapalli',
    period: 'Mar 2021 – Oct 2023',
    location: 'Chintapalli, Andhra Pradesh',
    description: 'Andhra University · CGPA: 6.57',
    tags: ['Commerce', 'Andhra University', 'CGPA: 6.57'],
    icon: <GraduationCap size={20} color="#34D399" />,
  },
  {
    type: 'education',
    title: 'CEC (Intermediate)',
    organization: 'Govt. Junior College, Chintapalli',
    period: 'Jul 2017 – Apr 2019',
    location: 'Chintapalli, Andhra Pradesh',
    description: 'Board of Intermediate Education · CGPA: 6.80',
    tags: ['CEC', 'Intermediate', 'CGPA: 6.80'],
    icon: <GraduationCap size={20} color="#FBBF24" />,
  },
  {
    type: 'education',
    title: 'SSC',
    organization: 'CA High School, Koyyuru',
    period: 'Mar 2017',
    location: 'Koyyuru, Andhra Pradesh',
    description: 'Board of Secondary Education · CGPA: 7.5',
    tags: ['Secondary Education', 'CGPA: 7.5'],
    icon: <GraduationCap size={20} color="#F472B6" />,
  },
];

const timelineColors = [
  {
    accent: '#22D3EE',
    background: 'linear-gradient(145deg, rgba(0, 229, 255, 0.14), rgba(37, 99, 235, 0.06))',
    soft: 'rgba(0, 229, 255, 0.1)',
    border: 'rgba(0, 229, 255, 0.38)',
    glow: 'rgba(0, 229, 255, 0.3)',
  },
  {
    accent: '#C084FC',
    background: 'linear-gradient(145deg, rgba(139, 92, 246, 0.16), rgba(192, 132, 252, 0.06))',
    soft: 'rgba(192, 132, 252, 0.1)',
    border: 'rgba(192, 132, 252, 0.38)',
    glow: 'rgba(192, 132, 252, 0.3)',
  },
  {
    accent: '#60A5FA',
    background: 'linear-gradient(145deg, rgba(37, 99, 235, 0.16), rgba(96, 165, 250, 0.06))',
    soft: 'rgba(96, 165, 250, 0.1)',
    border: 'rgba(96, 165, 250, 0.38)',
    glow: 'rgba(96, 165, 250, 0.3)',
  },
];

const Experience = () => {
  return (
    <section className="section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <Reveal as="span" className="section-subtitle" {...riseIn} transition={{ duration: 0.6 }}>Chronology</Reveal>
          <RiseTitle>
            Education & <span className="gradient-text">Milestones</span>
          </RiseTitle>
          <Reveal as="p" className="section-desc" {...riseIn}>
            An overview of my academic foundation, competitive hackathon recognitions, and engineering fellowship trajectory.
          </Reveal>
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
          <DrawLine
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
            {timelineEvents.map((item, idx) => {
              const color = timelineColors[idx % timelineColors.length];

              return (
                <Reveal
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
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
                    background: color.background,
                    border: `2px solid ${color.border}`,
                    boxShadow: `0 0 20px ${color.glow}`,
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
                    background: color.background,
                    border: `1px solid ${color.border}`,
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
                        color: color.accent,
                        background: color.soft,
                        padding: '0.25rem 0.75rem',
                        borderRadius: '999px',
                        border: `1px solid ${color.border}`,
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
                      color: color.accent,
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
                          color: color.accent,
                          background: color.soft,
                          border: `1px solid ${color.border}`,
                          padding: '0.2rem 0.6rem',
                          borderRadius: '6px',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
