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
  Server: <Server size={18} color="#38BDF8" />,
  Cpu: <Cpu size={18} color="#38BDF8" />,
  Database: <Database size={18} color="#38BDF8" />,
  FileSpreadsheet: <FileSpreadsheet size={18} color="#38BDF8" />,
  Terminal: <Terminal size={18} color="#A78BFA" />,
  Layers: <Layers size={18} color="#A78BFA" />,
  Grid: <Grid size={18} color="#A78BFA" />,
  Brain: <Brain size={18} color="#A78BFA" />,
  GitBranch: <GitBranch size={18} color="#34D399" />,
  Network: <Network size={18} color="#34D399" />,
  Zap: <Zap size={18} color="#34D399" />,
  Cloud: <Cloud size={18} color="#34D399" />,
};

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
          {personalData.skills.map((categoryGroup, catIndex) => (
            <motion.div
              key={categoryGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.12 }}
              className="glass-card"
              style={{ padding: '1.75rem' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.5rem',
                  paddingBottom: '0.85rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#F8FAFC' }}>
                  {categoryGroup.category}
                </h3>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontFamily: 'JetBrains Mono, monospace',
                    color: '#00E5FF',
                    background: 'rgba(0, 229, 255, 0.1)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(0, 229, 255, 0.25)',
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
                            background: 'rgba(255, 255, 255, 0.04)',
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
                          color: '#94A3B8',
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
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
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
                          background:
                            catIndex === 0
                              ? 'linear-gradient(90deg, #2563EB, #00E5FF)'
                              : catIndex === 1
                              ? 'linear-gradient(90deg, #00E5FF, #38BDF8)'
                              : catIndex === 2
                              ? 'linear-gradient(90deg, #38BDF8, #8B5CF6)'
                              : 'linear-gradient(90deg, #8B5CF6, #10B981)',
                          boxShadow: '0 0 10px rgba(0, 229, 255, 0.4)',
                          borderRadius: '999px',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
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
            ].map((badgeText) => (
              <span key={badgeText} className="badge">
                {badgeText}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
