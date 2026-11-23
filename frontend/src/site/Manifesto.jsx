import React, { useContext, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { LangContext } from '../App';

function Word({ children, progress, range, reduce }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const blurPx = useTransform(progress, range, [6, 0]);
  const filter = useTransform(blurPx, (v) => `blur(${v}px)`);
  return (
    <motion.span className="w" style={reduce ? undefined : { opacity, filter }}>
      {children}
    </motion.span>
  );
}

export default function Manifesto() {
  const { t } = useContext(LangContext);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = t.about.text.split(' ');

  return (
    <section id="about" className="section" ref={ref}>
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{t.about.sectionLabel}</span>
        </div>
        <p className="manifesto-text serif">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]} reduce={reduce}>
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </section>
  );
}
