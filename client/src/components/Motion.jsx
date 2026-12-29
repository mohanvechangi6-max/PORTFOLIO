import React, { Children, createContext, isValidElement, useContext, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import ParticleBackground from './ParticleBackground';

const PanelContext = createContext(null);
const ease = [0.22, 1, 0.36, 1];

// Bottom edge of the panel that is sliding away above this one.
const curtainEdge = (panelRef) =>
  panelRef?.current?.previousElementSibling?.getBoundingClientRect().bottom ?? -Infinity;

// Runs `check` on scroll and resize. Stops once `check` returns true.
const useScrollCheck = (check, enabled = true) => {
  useEffect(() => {
    if (!enabled) return undefined;
    const stop = () => {
      window.removeEventListener('scroll', run);
      window.removeEventListener('resize', run);
    };
    const run = () => check() && stop();
    window.addEventListener('scroll', run, { passive: true });
    window.addEventListener('resize', run);
    run();
    return stop;
  }, [enabled]);
};

// Full-width section that lifts like a curtain to uncover the next one.
// The next panel waits underneath with position: sticky, see .panel in index.css.
export const Panel = ({ id, order, children }) => {
  const ref = useRef(null);
  return (
    <PanelContext.Provider value={ref}>
      <div className="panel" ref={ref} style={{ zIndex: 50 - order }}>
        <span id={id} className="panel-anchor" />
        <div className="panel-inner">
          <div className="bg-grid-pattern" />
          <div className="bg-glow-orb-1" />
          <div className="bg-glow-orb-2" />
          <ParticleBackground />
          <div className="panel-content">{children}</div>
        </div>
      </div>
    </PanelContext.Provider>
  );
};

// True once the element is on screen and the curtain above has cleared it.
const useUncovered = (ref) => {
  const panel = useContext(PanelContext);
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(false);
  useScrollCheck(() => {
    const rect = ref.current.getBoundingClientRect();
    const line = rect.top + Math.min(rect.height * 0.25, 120);
    const visible = line < window.innerHeight * 0.95 && curtainEdge(panel) < line;
    if (visible) setShown(true);
    return visible;
  }, !reduceMotion);
  return shown || reduceMotion;
};

// Drop-in for motion elements with whileInView, aware of the curtain.
export const Reveal = ({ as = 'div', initial, whileInView, className = '', ...rest }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const shown = useUncovered(ref);
  const Tag = motion[as];
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      data-shown={shown || undefined}
      initial={reduceMotion ? false : initial}
      animate={shown ? whileInView : initial}
      {...rest}
    />
  );
};

export const riseIn = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.25, ease },
};

// Section title whose words rise out of a mask one after another.
export const RiseTitle = ({ children }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const shown = useUncovered(ref);
  const parts = Children.toArray(children).flatMap((child) =>
    isValidElement(child) ? [child] : child.split(/\s+/).filter(Boolean)
  );
  return (
    <h2 className="section-title" ref={ref}>
      {parts.map((part, i) => (
        <React.Fragment key={i}>
          <span className="rise-mask">
            <motion.span
              className="rise-word"
              initial={reduceMotion ? false : { y: '115%' }}
              animate={{ y: shown ? 0 : '115%' }}
              transition={{ duration: 0.95, delay: i * 0.08, ease }}
            >
              {part}
            </motion.span>
          </span>{' '}
        </React.Fragment>
      ))}
    </h2>
  );
};

// Vertical line that draws itself as its container scrolls past.
export const DrawLine = ({ style, className }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const scaleY = useSpring(progress, { stiffness: 120, damping: 28 });
  useScrollCheck(() => {
    const rect = ref.current.parentElement.getBoundingClientRect();
    progress.set(Math.max(0, Math.min(1, (window.innerHeight * 0.7 - rect.top) / rect.height)));
    return false;
  }, !reduceMotion);
  return (
    <motion.div ref={ref} className={className} style={{ ...style, transformOrigin: 'top', scaleY: reduceMotion ? 1 : scaleY }} />
  );
};

// Tells .btn::before where the pointer came in, so the fill grows from there.
export const useButtonFill = () => {
  useEffect(() => {
    const track = (e) => {
      const btn = e.target.closest?.('.btn');
      if (!btn || btn.contains(e.relatedTarget)) return;
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--fill-x', `${e.clientX - rect.left}px`);
      btn.style.setProperty('--fill-y', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('pointerover', track);
    document.addEventListener('pointerout', track);
    return () => {
      document.removeEventListener('pointerover', track);
      document.removeEventListener('pointerout', track);
    };
  }, []);
};
