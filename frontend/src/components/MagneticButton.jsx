import React, { useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Apple-style magnetic button.
 * The button content gently follows the cursor when hovered, then snaps back.
 * Uses transform on a ref directly — no React re-renders during movement.
 */
export default function MagneticButton({
  as: Tag = 'button',
  href,
  onClick,
  strength = 0.35,
  children,
  className,
  style,
  testid,
  ...rest
}) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);

  const handleMove = (e) => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    inner.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    const inner = innerRef.current;
    if (inner) inner.style.transform = 'translate3d(0, 0, 0)';
  };

  const Inner = (
    <span
      ref={innerRef}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
    >
      {children}
    </span>
  );

  if (Tag === 'a' || href) {
    return (
      <motion.a
        ref={wrapRef}
        href={href}
        data-testid={testid}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onClick}
        className={className}
        style={style}
        {...rest}
      >
        {Inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={wrapRef}
      type="button"
      data-testid={testid}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={className}
      style={style}
      {...rest}
    >
      {Inner}
    </motion.button>
  );
}
