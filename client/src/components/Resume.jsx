import React, { useState } from 'react';
import { FileText, Download, CheckCircle, Eye, Sparkles, ExternalLink } from 'lucide-react';
import { Reveal, RiseTitle, riseIn } from './Motion';
import { personalData } from '../data/portfolioData';

const Resume = () => {
  const [downloading, setDownloading] = useState(false);

  // Generates and downloads an ATS-friendly, comprehensive resume in PDF format dynamically
  const handleDownloadPdf = () => {
    setDownloading(true);

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow popups to download the resume');
      setDownloading(false);
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Mohan_Vechangi_Resume</title>
        <style>
          body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            color: #1a202c;
            line-height: 1.5;
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          h1 { margin-bottom: 2px; color: #0f172a; font-size: 24px; text-transform: uppercase; }
          .subtitle { font-size: 14px; font-weight: bold; color: #2563eb; margin-bottom: 8px; }
          .contact-bar { font-size: 12px; color: #475569; margin-bottom: 20px; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; }
          h2 { font-size: 15px; text-transform: uppercase; border-bottom: 1px solid #2563eb; color: #1e293b; padding-bottom: 4px; margin-top: 20px; margin-bottom: 10px; }
          .item-header { display: flex; justify-content: space-between; font-weight: bold; font-size: 13px; margin-top: 8px; }
          .item-sub { display: flex; justify-content: space-between; font-style: italic; font-size: 12px; color: #64748b; margin-bottom: 4px; }
          p, ul { font-size: 12px; color: #334155; margin-top: 4px; }
          ul { padding-left: 18px; margin-bottom: 8px; }
          li { margin-bottom: 3px; }
          .skill-cat { font-weight: bold; font-size: 12px; color: #0f172a; margin-top: 4px; }
          @media print {
            body { padding: 20px; }
          }
        </style>
      </head>
      <body>
        <h1>Mohan Vechangi</h1>
        <div class="subtitle">Aspiring Full-Stack Developer (MERN Stack)</div>
        <div class="contact-bar">
          Visakhapatnam, Andhra Pradesh, India | Languages: Telugu, English, Hindi | 
          LinkedIn: linkedin.com/in/mohan-vechangi-b7270b437 | GitHub: github.com/mohanvechangi6-max
        </div>

        <h2>Executive Summary</h2>
        <p>
          Aspiring Full-Stack Software Engineer with robust foundational knowledge in the MERN stack (MongoDB, Express.js, React.js, Node.js), Python, and modern data analytics. AAROHAN AI Fellow 2026 and Hackathon Winner at ITDA Paderu. Combines quantitative modeling precision from a Master of Commerce background with modern web development architectures to build high-performance, user-centric web applications.
        </p>

        <h2>Core Technical Skills</h2>
        <div class="skill-cat">Frontend: <span style="font-weight: normal;">React.js, JavaScript (ES6+), HTML5, CSS3, Vite, Framer Motion, Responsive UI/UX</span></div>
        <div class="skill-cat">Backend: <span style="font-weight: normal;">Node.js, Express.js, RESTful API Design, JWT Authentication, Rate Limiting, Middleware</span></div>
        <div class="skill-cat">Databases: <span style="font-weight: normal;">MongoDB, Mongoose ODM, SQL, Relational Database Fundamentals</span></div>
        <div class="skill-cat">Programming & Data: <span style="font-weight: normal;">Python, Pandas, NumPy, Machine Learning Basics</span></div>
        <div class="skill-cat">Tools & Platforms: <span style="font-weight: normal;">Git, GitHub, Postman, Vercel, Render, VS Code</span></div>

        <h2>Key Featured Projects</h2>
        <div class="item-header">
          <span>Parking Slot Booking System</span>
          <span>MERN Stack</span>
        </div>
        <div class="item-sub"><span>Source: github.com/mohanvechangi6-max/ITDA.git</span></div>
        <ul>
          <li>Developed full-stack reservation system enabling real-time discovery and booking of parking spots.</li>
          <li>Built administrative control panel for monitoring revenue, parking capacity, reservations, and authentications.</li>
        </ul>

        <div class="item-header">
          <span>Aarogya Drishti – Healthcare Management Suite</span>
          <span>React, Node, Express, MongoDB, Python</span>
        </div>
        <div class="item-sub"><span>Source: github.com/mohanvechangi6-max/Aarogya-Drishti.git</span></div>
        <ul>
          <li>Architected unified clinical portal connecting patients with healthcare services, appointments, and digitized medical histories.</li>
          <li>Integrated Python & Pandas modules for processing and interpreting regional diagnostic trends and predictive health metrics.</li>
        </ul>

        <div class="item-header">
          <span>EcoWear Marketplace</span>
          <span>React, Node, Express, MongoDB</span>
        </div>
        <ul>
          <li>Engineered sustainable commerce platform featuring eco-impact metrics and automated order handling.</li>
        </ul>

        <div class="item-header">
          <span>Civic Pulse</span>
          <span>React, Node, Express, MongoDB</span>
        </div>
        <ul>
          <li>Designed citizen grievance reporting platform with status workflows and transparent resolution channels.</li>
        </ul>

        <h2>Education</h2>
        <div class="item-header">
          <span>Dr. B.R. Ambedkar University</span>
          <span>Sep 2023 – May 2025</span>
        </div>
        <div class="item-sub"><span>Master of Commerce (M.Com)</span><span>Andhra Pradesh, India</span></div>
        <p>Advanced studies in quantitative methods, data analysis, commercial systems, and strategic management.</p>

        <h2>Fellowships & Honors</h2>
        <div class="item-header">
          <span>AAROHAN Hackathon Winner</span>
          <span>September 2026</span>
        </div>
        <div class="item-sub"><span>ITDA Paderu</span></div>
        <ul>
          <li>Recognized for creating digital healthcare and civic engagement platforms addressing tribal community development needs.</li>
        </ul>

        <div class="item-header">
          <span>AAROHAN AI Fellowship</span>
          <span>2026</span>
        </div>
        <div class="item-sub"><span>Competitive Software Engineering & AI Fellowship</span></div>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
      setDownloading(false);
    }, 600);
  };

  return (
    <section className="section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <Reveal as="span" className="section-subtitle" {...riseIn} transition={{ duration: 0.6 }}>Curriculum Vitae</Reveal>
          <RiseTitle>
            Professional <span className="gradient-text">Resume & Dossier</span>
          </RiseTitle>
          <Reveal as="p" className="section-desc" {...riseIn}>
            Download or view my complete technical credentials, academic records, project accomplishments, and fellowship recognitions.
          </Reveal>
        </div>

        {/* Resume Glass Container */}
        <Reveal
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-card"
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            padding: '3rem 2.5rem',
            background: 'linear-gradient(145deg, rgba(139, 92, 246, 0.14), rgba(37, 99, 235, 0.08))',
            border: '1px solid rgba(167, 139, 250, 0.4)',
            boxShadow: '0 20px 50px rgba(8, 11, 26, 0.8), 0 0 35px rgba(139, 92, 246, 0.2)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '1.5rem',
            }}
          >
            {/* Document Emblem */}
            <div
              style={{
                width: '74px',
                height: '74px',
                borderRadius: '22px',
                background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.25), rgba(0, 229, 255, 0.25))',
                border: '1px solid rgba(0, 229, 255, 0.5)',
                boxShadow: '0 0 25px rgba(0, 229, 255, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FileText size={36} color="#00E5FF" />
            </div>

            <div>
              <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#F8FAFC', marginBottom: '0.5rem' }}>
                Mohan Vechangi — Full-Stack Developer
              </h3>
              <p style={{ color: '#94A3B8', fontSize: '1rem', maxWidth: '620px', margin: '0 auto' }}>
                ATS-optimized format highlighting MERN stack proficiencies, real-world full-stack projects, Dr. B.R. Ambedkar University education, and AAROHAN fellowship recognitions.
              </p>
            </div>

            {/* Quick Spec Highlights */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                justifyContent: 'center',
                margin: '0.5rem 0',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.85rem',
                  color: '#00E5FF',
                  background: 'rgba(0, 229, 255, 0.08)',
                  padding: '0.35rem 0.95rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(0, 229, 255, 0.25)',
                }}
              >
                <CheckCircle size={15} />
                <span>Verified ATS Ready</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.85rem',
                  color: '#A78BFA',
                  background: 'rgba(139, 92, 246, 0.08)',
                  padding: '0.35rem 0.95rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(139, 92, 246, 0.25)',
                }}
              >
                <Sparkles size={15} />
                <span>MERN + Python + Data</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.85rem',
                  color: '#93C5FD',
                  background: 'rgba(37, 99, 235, 0.08)',
                  padding: '0.35rem 0.95rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(37, 99, 235, 0.25)',
                }}
              >
                <CheckCircle size={15} />
                <span>Instant PDF Print / Save</span>
              </div>
            </div>

            {/* Dual Action Buttons */}
            <div style={{ display: 'flex', gap: '1.25rem', marginTop: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="btn btn-primary"
                style={{ padding: '0.85rem 2.2rem', fontSize: '1rem' }}
              >
                <Download size={18} />
                <span>{downloading ? 'Preparing Document...' : 'Download Resume (PDF)'}</span>
              </button>

              <button
                onClick={handleDownloadPdf}
                className="btn btn-outline"
                style={{ padding: '0.85rem 1.8rem', fontSize: '1rem' }}
              >
                <Eye size={18} />
                <span>Print / Quick Preview</span>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Resume;
