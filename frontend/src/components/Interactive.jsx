import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/* ——— Top scroll progress bar ——— */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 22, restDelta: 0.001 });

  return (
    <motion.div
      data-testid="scroll-progress"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        height: '2px',
        background: '#FF5E3A',
        transformOrigin: '0%',
        scaleX,
        zIndex: 200,
        pointerEvents: 'none',
      }}
    />
  );
}

/* ——— Cursor follower ——— */
export function CursorFollower() {
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(hover: none)').matches || window.innerWidth < 900) return;
    setEnabled(true);

    const dot = dotRef.current;
    if (!dot) return;

    let raf = 0;
    let targetX = -100, targetY = -100;
    let curX = -100, curY = -100;
    let enlarged = false;
    let visible = false;

    const apply = () => {
      const size = enlarged ? 40 : 8;
      const half = size / 2;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.transform = `translate3d(${curX - half}px, ${curY - half}px, 0)`;
      dot.style.opacity = visible ? '1' : '0';
      dot.style.background = enlarged ? 'transparent' : 'rgba(255,255,255,0.7)';
      dot.style.border = enlarged ? '1px solid rgba(255,255,255,0.25)' : '1px solid transparent';
    };

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      const size = enlarged ? 40 : 8;
      const half = size / 2;
      dot.style.transform = `translate3d(${curX - half}px, ${curY - half}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = e => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) { visible = true; apply(); }
      const isInteractive = !!(e.target?.closest?.('button, a, [role="button"]'));
      if (isInteractive !== enlarged) { enlarged = isInteractive; apply(); }
    };

    const onLeave = () => { visible = false; apply(); };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);
    apply();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      data-testid="cursor-follower"
      style={{
        position: 'fixed', left: 0, top: 0,
        width: '8px', height: '8px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.7)',
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: 0,
        willChange: 'transform',
        transition: 'width 0.25s ease, height 0.25s ease, background 0.25s ease, border-color 0.25s ease, opacity 0.3s ease',
      }}
    />
  );
}

/* ——— Word-by-word scroll reveal for section headings ——— */
function RevealWord({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.07, 1]);
  const y = useTransform(progress, range, [16, 0]);
  return (
    <motion.span style={{ opacity, y, display: 'inline-block', marginRight: '0.26em' }}>
      {children}
    </motion.span>
  );
}

export function WordReveal({ text, className, style }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'start 0.38'],
  });
  const words = text.split(' ');
  const n = words.length;
  const overlap = 2;

  return (
    <h2 ref={ref} className={className} style={{ display: 'block', ...style }}>
      {words.map((w, i) => {
        const start = i / (n + overlap - 1);
        const end = Math.min((i + overlap) / (n + overlap - 1), 1);
        return (
          <RevealWord key={i} progress={scrollYProgress} range={[start, end]}>
            {w}
          </RevealWord>
        );
      })}
    </h2>
  );
}
