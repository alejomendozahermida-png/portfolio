import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Target, Pen, Zap, Check } from 'lucide-react';
import { LangContext } from '../App';

const iconMap = { TrendingUp, Target, Pen, Zap };

const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut', delay },
});

export default function Skills() {
  const { t } = useContext(LangContext);
  const { skills } = t;

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">

        <motion.div {...fadeInUp(0)} style={{ marginBottom: '48px' }}>
          <span className="section-label">{skills.sectionLabel}</span>
          <h2 className="section-heading">{skills.sectionTitle}</h2>
        </motion.div>

        {/* 4-category bento grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '20px' }} className="skills-grid">
          {skills.categories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Zap;
            return (
              <motion.div
                key={cat.title}
                {...fadeInUp(i * 0.08)}
                data-testid={`skill-category-${i}`}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '20px',
                  padding: '32px',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                }}
                whileHover={{ y: -4, borderColor: `${cat.color}30`, boxShadow: `0 20px 50px rgba(0,0,0,0.3), 0 0 0 1px ${cat.color}20` }}
              >
                {/* Icon + Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: `${cat.color}15`, border: `1px solid ${cat.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={18} color={cat.color} />
                  </div>
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '16px', color: '#FFFFFF', letterSpacing: '-0.01em' }}>
                    {cat.title}
                  </h3>
                </div>

                {/* Skills list */}
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {cat.items.map(item => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: '#A39EBD' }}>
                      <Check size={12} color={cat.color} style={{ flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Languages */}
        <motion.div
          {...fadeInUp(0.3)}
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '20px',
            padding: '28px 32px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '15px', color: 'rgba(255,255,255,0.5)', minWidth: '80px' }}>
            {skills.languagesTitle}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {skills.languages.map(({ lang, level }) => (
              <div key={lang} data-testid={`language-${lang}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 20px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px' }}>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '14px', color: '#FFFFFF' }}>{lang}</span>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '12px', color: '#FF5E3A', background: 'rgba(255,94,58,0.1)', padding: '2px 8px', borderRadius: '100px' }}>{level}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
