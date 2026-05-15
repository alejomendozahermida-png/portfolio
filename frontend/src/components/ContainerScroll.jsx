import React, { useRef, useState, useEffect } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

export function ContainerScroll({ titleComponent, children }) {
  const containerRef = useRef(null);
  // offset: animation runs while the section top moves from 90% → 20% of the viewport
  // → tight window, animation is clearly visible on entry, not spread over 72rem of scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'start 0.15'],
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const rotate    = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale     = useTransform(scrollYProgress, [0, 1], isMobile ? [0.75, 0.95] : [1.05, 1]);
  const translate = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div
      ref={containerRef}
      style={{
        height: isMobile ? '52rem' : '72rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
      }}
    >
      <div style={{
        paddingTop: isMobile ? '40px' : '120px',
        paddingBottom: isMobile ? '40px' : '120px',
        width: '100%', position: 'relative',
        perspective: '1200px',
      }}>
        {/* Title */}
        <motion.div
          style={{ translateY: translate, textAlign: 'center', maxWidth: '800px', margin: '0 auto', marginBottom: '0' }}
        >
          {titleComponent}
        </motion.div>

        {/* Card */}
        <motion.div
          style={{
            rotateX: rotate,
            scale,
            marginTop: '-32px',
            maxWidth: '900px',
            marginLeft: 'auto', marginRight: 'auto',
            height: isMobile ? '360px' : '520px',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '6px',
            background: 'linear-gradient(145deg, #1a1a1e 0%, #111114 100%)',
            borderRadius: '20px',
            boxShadow: `
              0 0 0 1px rgba(255,255,255,0.06),
              0 20px 60px rgba(0,0,0,0.7),
              0 60px 120px rgba(0,0,0,0.5),
              0 120px 160px rgba(0,0,0,0.25)
            `,
            transformOrigin: 'top center',
          }}
        >
          {/* Inner screen */}
          <div style={{
            height: '100%', width: '100%',
            overflow: 'hidden', borderRadius: '14px',
            background: '#07070c', position: 'relative',
          }}>
            {children}

            {/* Screen glare */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(155deg, rgba(255,255,255,0.025) 0%, transparent 50%)',
              pointerEvents: 'none', zIndex: 10,
            }} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
