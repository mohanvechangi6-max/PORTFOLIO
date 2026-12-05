import React from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  Code2,
  Layout,
  Smartphone,
  Server,
  Cpu,
  Database,
  FileSpreadsheet,
  Terminal,
  Layers,
  Grid,
  Brain,
  GitBranch,
  Network,
  Zap,
  Cloud,
} from 'lucide-react';
import { personalData } from '../data/portfolioData';

const iconMap = {
  Atom: <Atom size={18} color="#00E5FF" />,
  Code2: <Code2 size={18} color="#00E5FF" />,
  Layout: <Layout size={18} color="#00E5FF" />,
  Smartphone: <Smartphone size={18} color="#00E5FF" />,
  Server: <Server size={18} color="#34D399" />,
  Cpu: <Cpu size={18} color="#34D399" />,
  Database: <Database size={18} color="#34D399" />,
  FileSpreadsheet: <FileSpreadsheet size={18} color="#34D399" />,
  Terminal: <Terminal size={18} color="#C084FC" />,
  Layers: <Layers size={18} color="#C084FC" />,
  Grid: <Grid size={18} color="#C084FC" />,
  Brain: <Brain size={18} color="#C084FC" />,
  GitBranch: <GitBranch size={18} color="#FBBF24" />,
  Network: <Network size={18} color="#FBBF24" />,
  Zap: <Zap size={18} color="#FBBF24" />,
  Cloud: <Cloud size={18} color="#FBBF24" />,
};

const categoryColors = [
  {
    accent: '#00E5FF',
    background: 'linear-gradient(145deg, rgba(0, 229, 255, 0.16), rgba(37, 99, 235, 0.08))',
    border: 'rgba(0, 229, 255, 0.4)',
    soft: 'rgba(0, 229, 255, 0.12)',
    progress: 'linear-gradient(90deg, #2563EB, #00E5FF)',
    glow: 'rgba(0, 229, 255, 0.4)',
  },
  {
    accent: '#34D399',
    background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.17), rgba(20, 184, 166, 0.07))',
    border: 'rgba(52, 211, 153, 0.4)',
    soft: 'rgba(52, 211, 153, 0.12)',
    progress: 'linear-gradient(90deg, #059669, #34D399)',
    glow: 'rgba(52, 211, 153, 0.38)',
  },
  {
    accent: '#C084FC',
    background: 'linear-gradient(145deg, rgba(139, 92, 246, 0.18), rgba(192, 132, 252, 0.07))',
    border: 'rgba(192, 132, 252, 0.42)',
    soft: 'rgba(192, 132, 252, 0.12)',
    progress: 'linear-gradient(90deg, #7C3AED, #C084FC)',
    glow: 'rgba(192, 132, 252, 0.38)',
  },
  {
    accent: '#FBBF24',
    background: 'linear-gradient(145deg, rgba(245, 158, 11, 0.17), rgba(234, 179, 8, 0.07))',
    border: 'rgba(251, 191, 36, 0.42)',
    soft: 'rgba(251, 191, 36, 0.12)',
    progress: 'linear-gradient(90deg, #D97706, #FBBF24)',
    glow: 'rgba(251, 191, 36, 0.38)',
  },
];

const inventoryColors = [
  { background: 'rgba(0, 229, 255, 0.12)', border: 'rgba(0, 229, 255, 0.35)', text: '#67E8F9' },
  { background: 'rgba(52, 211, 153, 0.12)', border: 'rgba(52, 211, 153, 0.35)', text: '#6EE7B7' },
  { background: 'rgba(192, 132, 252, 0.12)', border: 'rgba(192, 132, 252, 0.35)', text: '#D8B4FE' },
  { background: 'rgba(251, 191, 36, 0.12)', border: 'rgba(251, 191, 36, 0.35)', text: '#FDE68A' },
  { background: 'rgba(248, 113, 113, 0.12)', border: 'rgba(248, 113, 113, 0.35)', text: '#FCA5A5' },
];

const Skills = () => {
  return (
    <section id="skills" className="section" style={{ position: 'relative' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="section-subtitle">Technical Proficiency</span>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Core Technologies</span>
          </h2>
          <p className="section-desc">
            Equipped with modern full-stack web technologies, database architectures, and computational data analysis tools.
          </p>
        </div>

        {/* 4 Categorized Skill Panels */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {personalData.skills.map((categoryGroup, catIndex) => {
            const color = categoryColors[catIndex % categoryColors.length];

            return (
              <motion.div
                key={categoryGroup.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.12 }}
                className="glass-card"
                style={{
                  padding: '1.75rem',
                  background: color.background,
                  border: `1px solid ${color.border}`,
                }}
              >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.5rem',
                  paddingBottom: '0.85rem',
                  borderBottom: `1px solid ${color.border}`,
                }}
              >
                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#F8FAFC' }}>
                  {categoryGroup.category}
                </h3>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontFamily: 'JetBrains Mono, monospace',
                    color: color.accent,
                    background: color.soft,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    border: `1px solid ${color.border}`,
                  }}
                >
                  {categoryGroup.items.length} Techs
                </span>
              </div>

              {/* Skill Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {categoryGroup.items.map((skill) => (
                  <div key={skill.name}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <div
                          style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '8px',
                            background: color.soft,
                            border: `1px solid ${color.border}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {iconMap[skill.icon] || <Code2 size={16} color="#00E5FF" />}
                        </div>
                        <span style={{ fontSize: '0.92rem', fontWeight: '600', color: '#E2E8F0' }}>
                          {skill.name}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: '0.82rem',
                          fontFamily: 'JetBrains Mono, monospace',
                          color: color.accent,
                          fontWeight: '500',
                        }}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar Container */}
                    <div
                      style={{
                        width: '100%',
                        height: '7px',
                        backgroundColor: color.soft,
                        borderRadius: '999px',
                        overflow: 'hidden',
                        position: 'relative',
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                        style={{
                          height: '100%',
                          background: color.progress,
                          boxShadow: `0 0 10px ${color.glow}`,
                          borderRadius: '999px',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              </motion.div>
            );
          })}
        </div>

        {/* Skill Badges Quick Shelf */}
        <div
          style={{
            marginTop: '3.5rem',
            padding: '1.75rem',
            background: 'rgba(14, 20, 44, 0.5)',
            border: '1px solid rgba(37, 99, 235, 0.2)',
            borderRadius: '16px',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontSize: '0.85rem',
              color: '#94A3B8',
              fontFamily: 'JetBrains Mono, monospace',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            // Comprehensive Skill Inventory
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', justifyContent: 'center' }}>
            {[
              'HTML5',
              'CSS3',
              'JavaScript (ES6+)',
              'React.js',
              'Node.js',
              'Express.js',
              'MongoDB',
              'Mongoose',
              'Python',
              'SQL',
              'Pandas',
              'NumPy',
              'Git & GitHub',
              'ML Basics',
              'RESTful APIs',
              'JWT Auth',
              'Tailwind CSS',
              'Vite',
              'Responsive Design',
            ].map((badgeText, index) => {
              const color = inventoryColors[index % inventoryColors.length];

              return (
                <span
                  key={badgeText}
                  className="badge"
                  style={{
                    background: color.background,
                    borderColor: color.border,
                    color: color.text,
                  }}
                >
                  {badgeText}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
