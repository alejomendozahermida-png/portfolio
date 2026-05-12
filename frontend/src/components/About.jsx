import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LangContext } from '../App';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function About() {
  const { t } = useContext(LangContext);
  const { about } = t;

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">

        {/* Section header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <span className="section-label">{about.sectionLabel}</span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px', marginBottom: '80px' }} className="about-grid">
            <p
              data-testid="about-text"
              style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: '#A39EBD', lineHeight: 1.85, maxWidth: '680px' }}
            >
              {about.text}
            </p>
          </div>
        </motion.div>

        {/* Process */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', color: '#FFFFFF', marginBottom: '40px', letterSpacing: '-0.03em' }}>
            {about.processTitle}
          </h2>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {about.steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="process-step"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-testid={`process-step-${step.number}`}
              >
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '28px', color: '#FF5E3A', marginBottom: '10px', lineHeight: 1 }}>
                  {step.number}
                </div>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '15px', color: '#FFFFFF', marginBottom: '6px', lineHeight: 1.3 }}>
                  {step.title}
                </div>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#6C6885', lineHeight: 1.6 }}>
                  {step.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
