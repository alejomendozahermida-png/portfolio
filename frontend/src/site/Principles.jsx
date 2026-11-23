import React, { useContext, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { LangContext } from '../App';
import SectionHead from './SectionHead';

function Principle({ step }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inFocus = useInView(ref, { margin: '-38% 0px -38% 0px' });
  const sharp = reduce || inFocus;

  return (
    <motion.div
      ref={ref}
      className="principle"
      animate={{ opacity: sharp ? 1 : 0.28, filter: sharp ? 'blur(0px)' : 'blur(3px)' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.span className="num" animate={{ color: sharp ? 'var(--accent)' : 'var(--sage-dim)', x: sharp ? 6 : 0 }} transition={{ duration: 0.5 }}>{step.number}</motion.span>
      <motion.h3 className="serif" animate={{ x: sharp ? 0 : -10 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>{step.title}</motion.h3>
      <p>{step.desc}</p>
    </motion.div>
  );
}

export default function Principles() {
  const { t } = useContext(LangContext);
  return (
    <section id="principles" className="section">
      <div className="wrap">
        <SectionHead label={t.hero.principlesLabel} aside={`0${t.about.steps.length}`} />
        {t.about.steps.map((step) => (
          <Principle key={step.number} step={step} />
        ))}
      </div>
    </section>
  );
}
