import React, { useContext, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { LangContext } from '../App';
import { Magnetic, TextLoop } from './motion/primitives';

const FLOATS = [
  { src: '/assets/ghost/ghost-accueil.png', style: { top: '14%', left: '4%', width: 'clamp(120px, 16vw, 230px)', aspectRatio: '4 / 3' }, speed: -140, rotate: -6, delay: 0.5 },
  { src: '/assets/wander/wander-home-discover.webp', style: { top: '9%', right: '10%', width: 'clamp(80px, 9vw, 130px)', aspectRatio: '9 / 19' }, speed: -220, rotate: 8, delay: 0.65, hideSm: true },
  { src: '/assets/kivora/kivora-workflow.png', style: { bottom: '12%', left: '6%', width: 'clamp(140px, 17vw, 250px)', aspectRatio: '16 / 9' }, speed: -80, rotate: 5, delay: 0.8, hideSm: true },
  { src: '/assets/ali/ali-home-emotional-sanctuary.webp', style: { bottom: '10%', right: '5%', width: 'clamp(90px, 10vw, 145px)', aspectRatio: '9 / 19' }, speed: -180, rotate: -7, delay: 0.95 },
];

function Float({ item, progress, reduce, pointer }) {
  const scrollY = useTransform(progress, [0, 1], [0, reduce ? 0 : item.speed]);
  const depth = reduce ? 0 : item.speed / 5;
  const px = useTransform(pointer.x, (v) => v * depth);
  const py = useTransform(pointer.y, (v) => v * depth);
  const y = useTransform([scrollY, py], ([a, b]) => a + b);
  return (
    <motion.div
      className={`float ${item.hideSm ? 'hide-sm' : ''}`}
      style={{ ...item.style, x: px, y, rotate: item.rotate }}
      whileHover={{ scale: 1.06, rotate: 0, zIndex: 3 }}
      initial={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 1.2, delay: item.delay, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <img src={item.src} alt="" loading="eager" />
    </motion.div>
  );
}

const lineVariants = {
  hidden: { y: '100%', opacity: 0 },
  show: (i) => ({ y: '0%', opacity: 1, transition: { duration: 1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] } }),
};

export default function Hero() {
  const { t } = useContext(LangContext);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [l1, l2, l3] = t.hero.headline;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const pointer = { x: useSpring(mx, { stiffness: 60, damping: 18 }), y: useSpring(my, { stiffness: 60, damping: 18 }) };

  const onPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section id="hero" ref={ref} className="hero" onMouseMove={onPointerMove}>
      {FLOATS.map((item) => (
        <Float key={item.src} item={item} progress={scrollYProgress} reduce={reduce} pointer={pointer} />
      ))}

      <motion.div className="wrap" style={{ y: titleY, opacity: titleOpacity }}>
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Alejandro Mendoza <em>—</em>{' '}
          <TextLoop className="hero-loop" interval={2.4} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
            {t.hero.subtitle.split(' · ').map((part) => <span key={part}>{part}</span>)}
          </TextLoop>
        </motion.p>

        <h1 className="hero-title serif">
          {[l1, l2, l3].map((line, i) => (
            <span key={line} style={{ overflow: 'hidden', paddingBottom: '0.06em' }}>
              <motion.span custom={i} variants={lineVariants} initial="hidden" animate="show" style={{ display: 'block' }}>
                {i === 2 ? <em>{line}</em> : line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="hero-meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <Magnetic intensity={0.4} range={120}>
            <a className="chip" href="#work">{t.nav.projects} ↓</a>
          </Magnetic>
          <Magnetic intensity={0.4} range={120}>
            <span className="chip">{t.hero.languages}</span>
          </Magnetic>
        </motion.div>
      </motion.div>

      <div className="hero-scroll" aria-hidden="true">
        <span className="eyebrow">{t.hero.scroll}</span>
        <span className="bar" />
      </div>
    </section>
  );
}
