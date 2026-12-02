import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion
} from 'framer-motion';
import { NATURAL_EASE } from '../../utils/motionConfig';

/**
 * Top scroll progress bar that smoothly tracks reading progress across all pages.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, var(--brand-blue), var(--brand-cyan), var(--brand-violet))',
        transformOrigin: '0% 50%',
        scaleX,
        zIndex: 1100,
        pointerEvents: 'none'
      }}
    />
  );
}

/**
 * Scroll-linked page container: as the user scrolls down, each section
 * naturally scales, lifts, and unfolds into view like a modern interactive page.
 */
export function PageSection({ id, children, style = {}, className = '' }) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.96', 'start 0.38']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.5
  });

  const opacity = useTransform(smoothProgress, [0, 1], [0.15, 1]);
  const y = useTransform(smoothProgress, [0, 1], [48, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.955, 1]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={className}
      style={{
        position: 'relative',
        padding: '96px 20px',
        backgroundColor: 'transparent',
        scrollMarginTop: '72px',
        ...style
      }}
    >
      <motion.div
        style={
          shouldReduceMotion
            ? { width: '100%' }
            : {
                opacity,
                y,
                scale,
                transformOrigin: '50% 18%',
                willChange: 'transform, opacity',
                width: '100%'
              }
        }
      >
        {children}
      </motion.div>
    </section>
  );
}

/**
 * Natural staggered entrance for headings, cards, and grid items when scrolled into view.
 */
export function RevealItem({
  children,
  delay = 0,
  y = 24,
  className = '',
  style = {}
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay,
        ease: NATURAL_EASE
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive floating chapter rail on desktop for instant page-to-page navigation.
 */
export function ChapterRail({ chapters, activeId, onSelect }) {
  return (
    <nav
      aria-label="Page sections"
      className="chapter-rail"
    >
      {chapters.map((chapter) => {
        const isActive = chapter.id === activeId;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            onClick={() => onSelect?.(chapter.id)}
            className={`chapter-rail-item ${isActive ? 'active' : ''}`}
            title={chapter.label}
          >
            <span className="chapter-rail-label">{chapter.label}</span>
            <span className="chapter-rail-dot" />
          </a>
        );
      })}
    </nav>
  );
}
