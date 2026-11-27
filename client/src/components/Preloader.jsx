import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';

const Preloader = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onLoaded(), 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 8;
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onLoaded]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#080B1A',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background ambient glow */}
      <div
        style={{
          position: 'absolute',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.25) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Animated Logo Hexagon Icon */}
        <div style={{ position: 'relative' }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{
              width: '84px',
              height: '84px',
              borderRadius: '24px',
              border: '2px dashed #00E5FF',
              position: 'absolute',
              top: '-6px',
              left: '-6px',
            }}
          />
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.4), rgba(139, 92, 246, 0.4))',
              border: '1px solid rgba(0, 229, 255, 0.5)',
              boxShadow: '0 0 30px rgba(0, 229, 255, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontSize: '1.8rem',
                fontWeight: '800',
                fontFamily: 'JetBrains Mono, monospace',
                color: '#00E5FF',
                textShadow: '0 0 12px rgba(0, 229, 255, 0.8)',
              }}
            >
              M
            </span>
          </div>
        </div>

        {/* Text */}
        <div style={{ textAlign: 'center' }}>
          <h2
            style={{
              fontSize: '1.35rem',
              fontWeight: '700',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#F8FAFC',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              marginBottom: '0.25rem',
            }}
          >
            Mohan Vechangi
          </h2>
          <p
            style={{
              color: '#94A3B8',
              fontSize: '0.85rem',
              fontFamily: 'JetBrains Mono, monospace',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
            }}
          >
            <Sparkles size={14} color="#00E5FF" /> Initializing Full-Stack Environment...
          </p>
        </div>

        {/* Progress Bar */}
        <div
          style={{
            width: '260px',
            height: '6px',
            background: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '999px',
            overflow: 'hidden',
            border: '1px solid rgba(0, 229, 255, 0.2)',
            marginTop: '0.5rem',
          }}
        >
          <motion.div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #2563EB, #00E5FF, #8B5CF6)',
              boxShadow: '0 0 15px #00E5FF',
              width: `${Math.min(progress, 100)}%`,
              transition: 'width 0.15s ease-out',
            }}
          />
        </div>

        {/* Numeric Counter */}
        <span
          style={{
            fontSize: '0.85rem',
            color: '#00E5FF',
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: '600',
          }}
        >
          {Math.min(progress, 100)}%
        </span>
      </motion.div>
    </motion.div>
  );
};

export default Preloader;
