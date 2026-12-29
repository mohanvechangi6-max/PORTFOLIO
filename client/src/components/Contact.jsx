import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  AlertCircle,
  Mail,
  MapPin,
  Clock,
  Github,
  Linkedin,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { Reveal, RiseTitle, riseIn } from './Motion';
import { personalData } from '../data/portfolioData';

const Contact = () => {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage({ type: '', text: '' });

    try {
      const response = await fetch(`${apiBaseUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to send your message. Please try again.');
      }

      setStatusMessage({ type: 'success', text: 'Thanks! Your message has been received.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatusMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Unable to send your message. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <Reveal as="span" className="section-subtitle" {...riseIn} transition={{ duration: 0.6 }}>Get In Touch</Reveal>
          <RiseTitle>
            Let's Build Something <span className="gradient-text">Exceptional</span>
          </RiseTitle>
          <Reveal as="p" className="section-desc" {...riseIn}>
            Have an open role, an engineering project, or want to discuss full-stack software development? Reach out via the form below or connect through social channels.
          </Reveal>
        </div>

        {/* Contact Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
          }}
          className="contact-layout"
        >
          {/* Left Column: Direct Info & Social Cards */}
          <Reveal
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div
              className="glass-card"
              style={{
                padding: '2rem',
                background: 'linear-gradient(145deg, rgba(0, 229, 255, 0.13), rgba(37, 99, 235, 0.06))',
                border: '1px solid rgba(0, 229, 255, 0.38)',
              }}
            >
              <h3 style={{ fontSize: '1.35rem', fontWeight: '700', color: '#F8FAFC', marginBottom: '1.25rem' }}>
                Contact Information
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* Location */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: 'rgba(0, 229, 255, 0.1)',
                      border: '1px solid rgba(0, 229, 255, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={20} color="#00E5FF" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: '#64748B', fontFamily: 'JetBrains Mono, monospace' }}>
                      LOCATION
                    </span>
                    <p style={{ color: '#E2E8F0', fontWeight: '600', fontSize: '0.95rem' }}>
                      Visakhapatnam, Andhra Pradesh, India
                    </p>
                  </div>
                </div>

                {/* Status */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: 'rgba(37, 99, 235, 0.1)',
                      border: '1px solid rgba(37, 99, 235, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Clock size={20} color="#38BDF8" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: '#64748B', fontFamily: 'JetBrains Mono, monospace' }}>
                      AVAILABILITY
                    </span>
                    <p style={{ color: '#E2E8F0', fontWeight: '600', fontSize: '0.95rem' }}>
                      Open to Full-Time Developer Roles (Immediate)
                    </p>
                  </div>
                </div>

                {/* Fellowship */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: 'rgba(139, 92, 246, 0.1)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Sparkles size={20} color="#A78BFA" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: '#64748B', fontFamily: 'JetBrains Mono, monospace' }}>
                      PROGRAM
                    </span>
                    <p style={{ color: '#E2E8F0', fontWeight: '600', fontSize: '0.95rem' }}>
                      AAROHAN AI Fellowship 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Network Glass Card */}
            <div
              className="glass-card"
              style={{
                padding: '1.75rem 2rem',
                background: 'linear-gradient(145deg, rgba(139, 92, 246, 0.14), rgba(192, 132, 252, 0.06))',
                border: '1px solid rgba(192, 132, 252, 0.38)',
              }}
            >
              <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#F8FAFC', marginBottom: '0.75rem' }}>
                Connect on Professional Channels
              </h4>
              <p style={{ color: '#94A3B8', fontSize: '0.88rem', marginBottom: '1.25rem' }}>
                Direct links to explore code repositories, commits, or connect professionally on LinkedIn.
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ flex: 1, minWidth: '140px' }}
                >
                  <Github size={18} color="#00E5FF" />
                  <span>GitHub</span>
                </a>

                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ flex: 1, minWidth: '140px', borderColor: 'rgba(37, 99, 235, 0.4)' }}
                >
                  <Linkedin size={18} color="#38BDF8" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-card"
            style={{
              padding: '2.5rem',
              background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.14), rgba(52, 211, 153, 0.06))',
              border: '1px solid rgba(52, 211, 153, 0.38)',
            }}
          >
            <div style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ fontSize: '1.45rem', fontWeight: '700', color: '#F8FAFC', marginBottom: '0.4rem' }}>
                Send a Direct Message
              </h3>
              <p style={{ color: '#94A3B8', fontSize: '0.9rem' }}>
                Send a message directly through the portfolio contact form.
              </p>
            </div>

            {/* Notification alert */}
            {statusMessage.text && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  padding: '1rem 1.25rem',
                  borderRadius: '12px',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  backgroundColor: statusMessage.type === 'error' ? 'rgba(248, 113, 113, 0.1)' : 'rgba(52, 211, 153, 0.1)',
                  border: `1px solid ${statusMessage.type === 'error' ? 'rgba(248, 113, 113, 0.4)' : 'rgba(52, 211, 153, 0.4)'}`,
                  color: statusMessage.type === 'error' ? '#FCA5A5' : '#6EE7B7',
                  fontSize: '0.9rem',
                }}
                role="status"
                aria-live="polite"
              >
                <AlertCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{statusMessage.text}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  style={{
                    display: 'block',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: '#E2E8F0',
                    marginBottom: '0.5rem',
                  }}
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Priya Sharma"
                  value={formData.name}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1.1rem',
                    borderRadius: '10px',
                    background: 'rgba(8, 11, 26, 0.7)',
                    border: '1px solid rgba(0, 229, 255, 0.35)',
                    color: '#F8FAFC',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00E5FF';
                    e.target.style.boxShadow = '0 0 12px rgba(0, 229, 255, 0.25)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(0, 229, 255, 0.35)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="email"
                  style={{
                    display: 'block',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: '#E2E8F0',
                    marginBottom: '0.5rem',
                  }}
                >
                  Your Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="e.g. priya@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1.1rem',
                    borderRadius: '10px',
                    background: 'rgba(8, 11, 26, 0.7)',
                    border: '1px solid rgba(52, 211, 153, 0.35)',
                    color: '#F8FAFC',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#34D399';
                    e.target.style.boxShadow = '0 0 12px rgba(52, 211, 153, 0.25)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(52, 211, 153, 0.35)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  style={{
                    display: 'block',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: '#E2E8F0',
                    marginBottom: '0.5rem',
                  }}
                >
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="e.g. Full-Stack Developer Opportunity / Collaboration"
                  value={formData.subject}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1.1rem',
                    borderRadius: '10px',
                    background: 'rgba(8, 11, 26, 0.7)',
                    border: '1px solid rgba(192, 132, 252, 0.35)',
                    color: '#F8FAFC',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#C084FC';
                    e.target.style.boxShadow = '0 0 12px rgba(192, 132, 252, 0.25)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(192, 132, 252, 0.35)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  style={{
                    display: 'block',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: '#E2E8F0',
                    marginBottom: '0.5rem',
                  }}
                >
                  Message Content *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  placeholder="Hello Mohan, I came across your portfolio and wanted to discuss..."
                  value={formData.message}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1.1rem',
                    borderRadius: '10px',
                    background: 'rgba(8, 11, 26, 0.7)',
                    border: '1px solid rgba(251, 191, 36, 0.35)',
                    color: '#F8FAFC',
                    fontSize: '0.95rem',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#FBBF24';
                    e.target.style.boxShadow = '0 0 12px rgba(251, 191, 36, 0.25)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(251, 191, 36, 0.35)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{
                  width: '100%',
                  padding: '0.95rem',
                  fontSize: '1rem',
                  marginTop: '0.5rem',
                  opacity: isSubmitting ? 0.7 : 1,
                  cursor: isSubmitting ? 'wait' : 'pointer',
                }}
              >
                <Send size={18} />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
