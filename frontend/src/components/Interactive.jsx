import React, { useState, useEffect } from 'react';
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

/* ——— Cursor follower — soft glowing dot that trails the mouse on desktop only ——— */
export function CursorFollower() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enlarged, setEnlarged] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Disable on touch devices for performance & UX
    if (window.matchMedia('(hover: none)').matches || window.innerWidth < 900) return;

    let raf = null;
    let targetX = 0, targetY = 0, curX = 0, curY = 0;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target;
      const interactive = target && target.closest && target.closest('button, a, [data-testid="profile-photo"], [data-testid^="project-card-"], [data-testid^="workflow-node-"]');
      setEnlarged(Boolean(interactive));
    };
    const onLeave = () => setVisible(false);

    const animate = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      setPos({ x: curX, y: curY });
      raf = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [visible]);

  return (
    <div
      data-testid="cursor-follower"
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        transform: `translate3d(${pos.x - (enlarged ? 24 : 8)}px, ${pos.y - (enlarged ? 24 : 8)}px, 0)`,
        width: enlarged ? '48px' : '16px',
        height: enlarged ? '48px' : '16px',
        borderRadius: '50%',
        background: enlarged ? 'rgba(255,94,58,0.12)' : 'rgba(255,94,58,0.6)',
        border: enlarged ? '1px solid rgba(255,94,58,0.5)' : 'none',
        boxShadow: enlarged ? '0 0 20px rgba(255,94,58,0.3)' : '0 0 14px rgba(255,94,58,0.6)',
        mixBlendMode: 'screen',
        transition: 'width 0.28s ease, height 0.28s ease, background 0.28s ease, border 0.28s ease, opacity 0.3s ease',
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: visible ? 1 : 0,
      }}
    />
  );
}
