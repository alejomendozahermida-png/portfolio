import React, { useContext, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { LangContext } from '../App';

const FLOATS = [
  { src: '/assets/ghost/ghost-dashboard.png', style: { top: '14%', left: '4%', width: 'clamp(120px, 16vw, 230px)', aspectRatio: '4 / 3' }, speed: -140, rotate: -6, delay: 0.5 },
  { src: '/assets/wander/wander-home-discover.png', style: { top: '9%', right: '10%', width: 'clamp(80px, 9vw, 130px)', aspectRatio: '9 / 19' }, speed: -220, rotate: 8, delay: 0.65, hideSm: true },
  { src: '/assets/adiccion/dia-de-muertos-decorated-bottle.png', style: { bottom: '12%', left: '9%', width: 'clamp(90px, 11vw, 160px)', aspectRatio: '3 / 4' }, speed: -80, rotate: 5, delay: 0.8, hideSm: true },
  { src: '/assets/ali/ali-home-emotional-sanctuary.png', style: { bottom: '10%', right: '5%', width: 'clamp(90px, 10vw, 145px)', aspectRatio: '9 / 19' }, speed: -180, rotate: -7, delay: 0.95 },
  { src: '/assets/profile/alejandro-profile-photo.jpeg', style: { top: '44%', right: '2%', width: 'clamp(70px, 7vw, 104px)', aspectRatio: '1 / 1' }, speed: -60, rotate: 4, delay: 1.1, hideSm: true },
];

function Float({ item, progress, reduce }) {
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : item.speed]);
  return (
    <motion.div
      className={`float ${item.hideSm ? 'hide-sm' : ''}`}
      style={{ ...item.style, y, rotate: item.rotate }}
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

  return (
    <section id="hero" ref={ref} className="hero">
      {FLOATS.map((item) => (
        <Float key={item.src} item={item} progress={scrollYProgress} reduce={reduce} />
      ))}

      <motion.div className="wrap" style={{ y: titleY, opacity: titleOpacity }}>
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Alejandro Mendoza <em>— {t.hero.title.toLowerCase()}</em>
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
          <span className="chip"><span className="live" aria-hidden="true" />{t.hero.badge}</span>
          <span className="chip">{t.hero.languages}</span>
        </motion.div>
      </motion.div>

      <div className="hero-scroll" aria-hidden="true">
        <span className="eyebrow">{t.hero.scroll}</span>
        <span className="bar" />
      </div>
    </section>
  );
}
