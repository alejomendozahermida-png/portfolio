/*
 * Composants Motion Primitives (https://motion-primitives.com, licence MIT, ibelick)
 * portés en JavaScript et branchés sur framer-motion (même moteur que `motion/react`).
 * Adaptations : TextEffect accepte `inView` (se déclenche au scroll), Spotlight prend ses
 * couleurs du thème du site.
 */
import React, { Children, useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cn } from '../../lib/utils';

/* ---------- TextEffect ---------- */

const STAGGER = { char: 0.03, word: 0.05, line: 0.1 };

const containerBase = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  exit: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
};

const PRESETS = {
  blur: {
    hidden: { opacity: 0, filter: 'blur(12px)' },
    visible: { opacity: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, filter: 'blur(12px)' },
  },
  'fade-in-blur': {
    hidden: { opacity: 0, y: 20, filter: 'blur(12px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
    exit: { opacity: 0, y: 20, filter: 'blur(12px)' },
  },
  scale: {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  },
  slide: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
  },
};

const withTransition = (variants, transition) => ({
  ...variants,
  visible: { ...variants.visible, transition: { ...(variants.visible?.transition || {}), ...transition } },
});

const Segment = React.memo(({ segment, variants, per }) => {
  if (per === 'line') return <motion.span variants={variants} className="block">{segment}</motion.span>;
  if (per === 'word') {
    return <motion.span aria-hidden="true" variants={variants} className="inline-block whitespace-pre">{segment}</motion.span>;
  }
  return (
    <span className="inline-block whitespace-pre">
      {segment.split('').map((char, i) => (
        <motion.span key={`c-${i}`} aria-hidden="true" variants={variants} className="inline-block whitespace-pre">{char}</motion.span>
      ))}
    </span>
  );
});
Segment.displayName = 'Segment';

export function TextEffect({
  children,
  per = 'word',
  as = 'p',
  className,
  preset = 'fade',
  delay = 0,
  speedReveal = 1,
  speedSegment = 1,
  inView = false,
  style,
}) {
  const segments = per === 'line' ? children.split('\n') : children.split(/(\s+)/);
  const MotionTag = motion[as] || motion.p;
  const container = withTransition(containerBase, {
    staggerChildren: STAGGER[per] / speedReveal,
    delayChildren: delay,
  });
  const item = withTransition(PRESETS[preset] || PRESETS.fade, { duration: 0.3 / speedSegment });
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'visible', viewport: { once: true, margin: '-8% 0px' } }
    : { initial: 'hidden', animate: 'visible' };

  return (
    <MotionTag {...trigger} variants={container} className={className} style={style}>
      {per !== 'line' && <span className="sr-only">{children}</span>}
      {segments.map((segment, i) => (
        <Segment key={`${per}-${i}-${segment}`} segment={segment} variants={item} per={per} />
      ))}
    </MotionTag>
  );
}

/* ---------- AnimatedNumber ---------- */

export function AnimatedNumber({ value, className, springOptions, as = 'span' }) {
  const MotionComponent = motion[as] || motion.span;
  const spring = useSpring(value, springOptions);
  const display = useTransform(spring, (current) => Math.round(current).toLocaleString('fr-FR'));

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <MotionComponent className={cn('tabular-nums', className)}>{display}</MotionComponent>;
}

/* ---------- Magnetic ---------- */

const MAGNETIC_SPRING = { stiffness: 26.7, damping: 4.1, mass: 0.2 };

export function Magnetic({ children, intensity = 0.6, range = 100, actionArea = 'self', springOptions = MAGNETIC_SPRING, className }) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, springOptions);
  const springY = useSpring(y, springOptions);

  useEffect(() => {
    const onMove = (e) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const distance = Math.sqrt(dx ** 2 + dy ** 2);
      if (isHovered && distance <= range) {
        const scale = 1 - distance / range;
        x.set(dx * intensity * scale);
        y.set(dy * intensity * scale);
      } else {
        x.set(0);
        y.set(0);
      }
    };
    document.addEventListener('mousemove', onMove);
    return () => document.removeEventListener('mousemove', onMove);
  }, [isHovered, intensity, range, x, y]);

  useEffect(() => {
    if (actionArea === 'parent' && ref.current?.parentElement) {
      const parent = ref.current.parentElement;
      const enter = () => setIsHovered(true);
      const leave = () => setIsHovered(false);
      parent.addEventListener('mouseenter', enter);
      parent.addEventListener('mouseleave', leave);
      return () => {
        parent.removeEventListener('mouseenter', enter);
        parent.removeEventListener('mouseleave', leave);
      };
    }
    if (actionArea === 'global') setIsHovered(true);
    return undefined;
  }, [actionArea]);

  return (
    <motion.div
      ref={ref}
      className={cn('inline-block', className)}
      onMouseEnter={actionArea === 'self' ? () => setIsHovered(true) : undefined}
      onMouseLeave={actionArea === 'self' ? () => { setIsHovered(false); x.set(0); y.set(0); } : undefined}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Tilt ---------- */

export function Tilt({ children, className, style, rotationFactor = 15, isReverse = false, springOptions }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, springOptions);
  const ySpring = useSpring(y, springOptions);
  const rotateX = useTransform(ySpring, [-0.5, 0.5], isReverse ? [rotationFactor, -rotationFactor] : [-rotationFactor, rotationFactor]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], isReverse ? [-rotationFactor, rotationFactor] : [rotationFactor, -rotationFactor]);
  const transform = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const onMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ transformStyle: 'preserve-3d', ...style, transform }}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- TextLoop ---------- */

const LOOP_VARIANTS = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -20, opacity: 0 },
};

export function TextLoop({ children, className, interval = 2, transition = { duration: 0.3 }, variants, mode = 'popLayout' }) {
  const [index, setIndex] = useState(0);
  const items = Children.toArray(children);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % items.length), interval * 1000);
    return () => clearInterval(timer);
  }, [items.length, interval]);

  return (
    <span className={cn('relative inline-block whitespace-nowrap', className)}>
      <AnimatePresence mode={mode} initial={false}>
        <motion.span
          key={index}
          className="inline-block"
          initial="initial"
          animate="animate"
          exit="exit"
          transition={transition}
          variants={variants || LOOP_VARIANTS}
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ---------- ScrollProgress ---------- */

export function ScrollProgress({ className, springOptions }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 50, restDelta: 0.001, ...(springOptions || {}) });
  return <motion.div className={cn('origin-left', className)} style={{ scaleX }} />;
}

/* ---------- Spotlight ---------- */

export function Spotlight({ className, size = 220, springOptions = { bounce: 0 } }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [parent, setParent] = useState(null);
  const mouseX = useSpring(0, springOptions);
  const mouseY = useSpring(0, springOptions);
  const left = useTransform(mouseX, (v) => `${v - size / 2}px`);
  const top = useTransform(mouseY, (v) => `${v - size / 2}px`);

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (el) {
      el.style.position = 'relative';
      el.style.overflow = 'hidden';
      setParent(el);
    }
  }, []);

  const onMove = useCallback((e) => {
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }, [mouseX, mouseY, parent]);

  useEffect(() => {
    if (!parent) return undefined;
    const ctrl = new AbortController();
    parent.addEventListener('mousemove', onMove, { signal: ctrl.signal });
    parent.addEventListener('mouseenter', () => setHovered(true), { signal: ctrl.signal });
    parent.addEventListener('mouseleave', () => setHovered(false), { signal: ctrl.signal });
    return () => ctrl.abort();
  }, [parent, onMove]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={cn('spotlight', className)}
      style={{ width: size, height: size, left, top, opacity: hovered ? 1 : 0 }}
    />
  );
}

/* ---------- BorderTrail ---------- */

export function BorderTrail({ className, size = 60, transition, style }) {
  return (
    <div className="border-trail" aria-hidden="true">
      <motion.div
        className={cn('border-trail-dot', className)}
        style={{ width: size, offsetPath: `rect(0 auto auto 0 round ${size}px)`, ...style }}
        animate={{ offsetDistance: ['0%', '100%'] }}
        transition={transition || { repeat: Infinity, duration: 5, ease: 'linear' }}
      />
    </div>
  );
}

/* ---------- InView (helper) ---------- */

export function useOnceInView(margin = '-10% 0px') {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin });
  return [ref, inView];
}
