import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/* ——— Top scroll progress bar ——— */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 22, restDelta: 0.001 });

  return (
    <motion.div
      data-testid="scroll-progress"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(to right, #FF5E3A 0%, #8B5CF6 50%, #06B6D4 100%)',
        transformOrigin: '0%',
        scaleX,
        zIndex: 100,
        boxShadow: '0 0 12px rgba(255,94,58,0.5)',
        pointerEvents: 'none',
      }}
    />
  );
}

/* ——— Cursor follower —
   Uses a DOM ref + requestAnimationFrame to update transform directly.
   Zero React re-renders during mouse movement. */
export function CursorFollower() {
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Disable on touch / small screens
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

    const SMALL = 16;
    const LARGE = 48;

    const apply = () => {
      const size = enlarged ? LARGE : SMALL;
      const half = size / 2;
      dot.style.transform = `translate3d(${curX - half}px, ${curY - half}px, 0)`;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.opacity = visible ? '1' : '0';
      dot.style.background = enlarged ? 'rgba(255,94,58,0.12)' : 'rgba(255,94,58,0.6)';
      dot.style.border = enlarged ? '1px solid rgba(255,94,58,0.5)' : '1px solid transparent';
      dot.style.boxShadow = enlarged
        ? '0 0 20px rgba(255,94,58,0.3)'
        : '0 0 14px rgba(255,94,58,0.6)';
    };

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      const size = enlarged ? LARGE : SMALL;
      const half = size / 2;
      dot.style.transform = `translate3d(${curX - half}px, ${curY - half}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        apply();
      }
      const target = e.target;
      const isInteractive = !!(target && target.closest && target.closest('button, a, [data-testid="profile-photo"], [data-testid^="project-card-"], [data-testid^="workflow-node-"]'));
      if (isInteractive !== enlarged) {
        enlarged = isInteractive;
        apply();
      }
    };

    const onLeave = () => {
      visible = false;
      apply();
    };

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
        position: 'fixed',
        left: 0,
        top: 0,
        width: '16px',
        height: '16px',
        borderRadius: '50%',
        background: 'rgba(255,94,58,0.6)',
        mixBlendMode: 'screen',
        transition: 'width 0.28s ease, height 0.28s ease, background 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease, opacity 0.3s ease',
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: 0,
        willChange: 'transform',
      }}
    />
  );
}
