import React, { useContext, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Briefcase, Plus, Minus } from 'lucide-react';
import { LangContext } from '../App';
import { WordReveal } from './Interactive';

/* ——— Animated divider — draws left to right on scroll ——— */
function AnimatedDivider() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.96', 'start 0.72'] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <motion.div ref={ref} style={{
      height: '1px',
      background: 'rgba(255,255,255,0.07)',
      scaleX,
      transformOrigin: 'left center',
      marginBottom: '28px',
    }} />
  );
}

/* ——— Entry row ——— */
function ExperienceEntry({ item, index, lang, isLast }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      data-testid={`timeline-item-${item.type}-${index}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <AnimatedDivider />

      <div className="exp-row" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '40px', alignItems: 'start' }}>

        {/* Left: year + status */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 600,
            fontSize: '11px', color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.02em', lineHeight: 1.4, wordBreak: 'break-word',
          }}>
            {item.year}
          </div>

          {item.upcoming && (
            <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', fontStyle: 'italic', color: '#c084fc' }}>
              {lang === 'fr' ? 'À venir' : 'Upcoming'}
            </div>
          )}
          {item.current && !item.upcoming && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontFamily: 'Manrope, sans-serif', fontSize: '10px', color: '#FF5E3A' }}>
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#FF5E3A', flexShrink: 0, animation: 'exp-pulse 2s ease-in-out infinite' }} />
              {lang === 'fr' ? 'En cours' : 'Current'}
            </div>
          )}
          {item.title.includes('Erasmus') && (
            <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', color: '#fbbf24', fontStyle: 'italic' }}>
              1er Prix
            </div>
          )}
        </div>

        {/* Right: content */}
        <div>
          <h3 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 700,
            fontSize: 'clamp(1.05rem, 2vw, 1.3rem)',
            color: '#f5f5f7', letterSpacing: '-0.025em', lineHeight: 1.2, marginBottom: '5px',
          }}>
            {item.title}
          </h3>

          <p style={{
            fontFamily: 'Manrope, sans-serif', fontSize: '13px',
            color: '#86868b', fontWeight: 400, marginBottom: '14px',
          }}>
            {item.organization}
            <span style={{ margin: '0 7px', opacity: 0.3 }}>·</span>
            <span style={{ opacity: 0.6 }}>{item.location}</span>
          </p>

          <button
            onClick={() => setOpen(o => !o)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              background: open ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${open ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.07)'}`,
              borderRadius: '6px',
              padding: '5px 12px',
              cursor: 'pointer',
              fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 600,
              color: open ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.45)',
              letterSpacing: '0.05em', textTransform: 'uppercase',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.85)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = open ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)';
              e.currentTarget.style.color = open ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.45)';
              e.currentTarget.style.borderColor = open ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.07)';
            }}
          >
            {open
              ? <><Minus size={10} strokeWidth={2.5} />{lang === 'fr' ? 'Réduire' : 'Collapse'}</>
              : <><Plus size={10} strokeWidth={2.5} />{lang === 'fr' ? 'Détails' : 'Details'}</>
            }
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.32, ease: [0.04, 0.62, 0.23, 0.98] }}
                style={{ overflow: 'hidden', marginTop: '14px' }}
              >
                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '13px', color: '#86868b', lineHeight: 1.8,
                }}>
                  {item.description}
                </p>

                {/* Marketing insight pill */}
                {item.marketingInsight && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.3 }}
                    style={{ marginTop: '12px' }}
                  >
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: '7px',
                      padding: '6px 14px',
                      background: 'rgba(255,94,58,0.07)',
                      border: '1px solid rgba(255,94,58,0.18)',
                      borderRadius: '100px',
                      fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 600,
                      color: '#ff8a6b', letterSpacing: '0.01em',
                    }}>
                      <span style={{ opacity: 0.7 }}>↳</span>
                      {item.marketingInsight}
                    </span>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div style={{ marginBottom: isLast ? 0 : '28px' }} />
    </motion.div>
  );
}

function Column({ title, Icon, items, lang }) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '40px' }}
      >
        <Icon size={13} color="#3a3a3c" strokeWidth={2} />
        <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 600, color: '#3a3a3c', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          {title}
        </span>
      </motion.div>

      {items.map((item, i) => (
        <ExperienceEntry key={`${item.title}-${i}`} item={item} index={i} lang={lang} isLast={i === items.length - 1} />
      ))}
      <AnimatedDivider />
    </div>
  );
}

export default function Experience() {
  const { lang, t } = useContext(LangContext);
  const { experience } = t;
  const jobs       = experience.items.filter(it => it.type === 'job');
  const formations = experience.items.filter(it => it.type === 'education');

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}
          style={{ marginBottom: '72px' }}
        >
          <span className="section-label">{experience.sectionLabel}</span>
          <WordReveal text={experience.sectionTitle} className="section-heading" />
        </motion.div>

        <div className="experience-grid">
          <Column title={experience.jobsTitle} Icon={Briefcase} items={jobs} lang={lang} />
          <Column title={experience.educationTitle} Icon={GraduationCap} items={formations} lang={lang} />
        </div>
      </div>

      <style>{`
        @keyframes exp-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.75)} }
        .experience-grid { display: grid; grid-template-columns: 1fr; gap: 72px; }
        @media (min-width: 1024px) { .experience-grid { grid-template-columns: 1fr 1fr; gap: 80px; } }
        @media (max-width: 640px) { .exp-row { grid-template-columns: 72px 1fr !important; gap: 20px !important; } }
      `}</style>
    </div>
  );
}
