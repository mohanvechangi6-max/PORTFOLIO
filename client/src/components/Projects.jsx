import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles, Layers, ArrowUpRight } from 'lucide-react';
import { personalData } from '../data/portfolioData';

// 3D Tilt Card Component
const ProjectCard = ({ project, index }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateXValue = ((y - centerY) / centerY) * -9;
    const rotateYValue = ((x - centerX) / centerX) * 9;
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{
        perspective: 1000,
        height: '100%',
      }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: 'transform 0.15s ease-out, box-shadow 0.3s ease, border-color 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflow: 'hidden',
          border: '1px solid rgba(37, 99, 235, 0.25)',
        }}
      >
        {/* Project Image Preview Container */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '210px',
            overflow: 'hidden',
            backgroundColor: '#0F172A',
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
            }}
            onMouseEnter={(e) => (e.target.style.transform = 'scale(1.08)')}
            onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
          />

          {/* Image Overlay Gradient */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(8, 11, 26, 0.1) 0%, rgba(8, 11, 26, 0.85) 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* Tag Pill */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              padding: '0.3rem 0.75rem',
              borderRadius: '999px',
              background: 'rgba(8, 11, 26, 0.85)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(0, 229, 255, 0.4)',
              color: '#00E5FF',
              fontSize: '0.72rem',
              fontWeight: '600',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            {project.tag || 'Full Stack'}
          </div>

          {/* Index Counter */}
          <div
            style={{
              position: 'absolute',
              bottom: '12px',
              left: '16px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.8rem',
              color: '#00E5FF',
              fontWeight: '700',
              textShadow: '0 0 8px rgba(0, 229, 255, 0.8)',
            }}
          >
            0{index + 1} //
          </div>
        </div>

        {/* Content Body */}
        <div
          style={{
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h3
              style={{
                fontSize: '1.35rem',
                fontWeight: '700',
                color: '#F8FAFC',
                marginBottom: '0.75rem',
                letterSpacing: '-0.01em',
              }}
            >
              {project.title}
            </h3>

            <p
              style={{
                color: '#94A3B8',
                fontSize: '0.92rem',
                lineHeight: '1.6',
                marginBottom: '1.25rem',
              }}
            >
              {project.description}
            </p>

            {/* Tech Badges */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.45rem',
                marginBottom: '1.75rem',
              }}
            >
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: '0.75rem',
                    fontFamily: 'JetBrains Mono, monospace',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    border: '1px solid rgba(37, 99, 235, 0.25)',
                    color: '#93C5FD',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons: GitHub & Live Demo */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.85rem',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{
                padding: '0.55rem 0.95rem',
                fontSize: '0.82rem',
                borderRadius: '10px',
                width: '100%',
              }}
            >
              <Github size={16} />
              <span>Source</span>
            </a>

            <a
              href={project.liveDemoUrl || project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{
                padding: '0.55rem 0.95rem',
                fontSize: '0.82rem',
                borderRadius: '10px',
                width: '100%',
              }}
            >
              <span>Demo</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [projectsList, setProjectsList] = useState(personalData.projects);
  const [loading, setLoading] = useState(false);
  const [sourceNote, setSourceNote] = useState('');

  useEffect(() => {
    // Attempt to fetch fresh project records from Backend REST API
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/projects');
        if (res.ok) {
          const json = await res.json();
          if (json.data && json.data.length > 0) {
            setProjectsList(json.data);
            setSourceNote(json.source === 'database' ? 'Synchronized with MongoDB' : 'Loaded via API');
          }
        }
      } catch (err) {
        console.log('Using pre-populated portfolio project records');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="section-subtitle">Portfolio Showcase</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Engineering Projects</span>
          </h2>
          <p className="section-desc">
            Explore scalable full-stack web applications, healthcare management suites, and civic empowerment platforms engineered with the MERN stack.
          </p>

          {sourceNote && (
            <div
              style={{
                marginTop: '1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.25rem 0.75rem',
                borderRadius: '999px',
                background: 'rgba(0, 229, 255, 0.08)',
                border: '1px solid rgba(0, 229, 255, 0.2)',
                fontSize: '0.78rem',
                fontFamily: 'JetBrains Mono, monospace',
                color: '#00E5FF',
              }}
            >
              <Sparkles size={12} />
              <span>{sourceNote}</span>
            </div>
          )}
        </div>

        {/* 2x2 Responsive Grid with 3D Tilt Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
          }}
          className="projects-grid"
        >
          {projectsList.map((project, idx) => (
            <ProjectCard key={project._id || project.title} project={project} index={idx} />
          ))}
        </div>

        {/* GitHub Repository CTA Banner */}
        <div
          style={{
            marginTop: '3.5rem',
            textAlign: 'center',
          }}
        >
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{ padding: '0.85rem 2rem' }}
          >
            <Github size={18} />
            <span>Explore More Repositories on GitHub</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
