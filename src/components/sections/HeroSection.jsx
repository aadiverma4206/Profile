import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { soundFx } from '../../utils/audioEffects';
import { NATURAL_EASE } from '../../utils/motionConfig';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const cueOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const cueY = useTransform(scrollYProgress, [0, 0.45], [0, 24]);

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        paddingTop: '90px',
        paddingBottom: '36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'center',
        overflow: 'hidden',
        cursor: 'grab'
      }}
    >
      <motion.div
        style={
          shouldReduceMotion
            ? { position: 'relative', zIndex: 10 }
            : {
                position: 'relative',
                zIndex: 10,
                opacity: cueOpacity,
                y: cueY
              }
        }
      >
        <motion.a
          href="#about"
          onClick={() => soundFx.playChirp(620)}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: NATURAL_EASE }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-mono)',
            fontSize: '11.5px',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            textDecoration: 'none',
            padding: '8px 18px',
            borderRadius: '9999px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-medium)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            boxShadow: 'var(--card-shadow)'
          }}
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.span
            animate={shouldReduceMotion ? {} : { y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ display: 'inline-flex', alignItems: 'center' }}
          >
            <ChevronDown size={14} color="var(--brand-cyan)" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}
