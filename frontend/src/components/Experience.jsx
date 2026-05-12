import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, MapPin } from 'lucide-react';
import { LangContext } from '../App';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Experience() {
  const { t } = useContext(LangContext);
  const { experience } = t;

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{ marginBottom: '56px' }}
        >
          <span className="section-label">{experience.sectionLabel}</span>
          <h2 className="section-heading">{experience.sectionTitle}</h2>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: '32px' }}>
          {/* Vertical line */}
          <div className="timeline-line" />

          {experience.items.map((item, i) => {
            const Icon = item.type === 'education' ? GraduationCap : Briefcase;
            const isLast = i === experience.items.length - 1;

            return (
              <motion.div
                key={`${item.title}-${i}`}
                data-testid={`timeline-item-${i}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{ position: 'relative', marginBottom: isLast ? 0 : '40px', paddingLeft: '24px' }}
              >
                {/* Dot */}
                <div className={`timeline-dot ${item.current ? '' : 'timeline-dot-inactive'}`} />

                {/* Card */}
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${item.current ? 'rgba(255,94,58,0.2)' : 'rgba(255,255,255,0.07)'}`,
                  borderRadius: '16px',
                  padding: '24px 28px',
                  transition: 'all 0.3s ease',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = item.current ? 'rgba(255,94,58,0.2)' : 'rgba(255,255,255,0.07)'}
                >
                  {/* Top row */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 600, color: '#FF5E3A', background: 'rgba(255,94,58,0.1)', padding: '3px 10px', borderRadius: '100px' }}>
                      {item.year}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 600, color: item.type === 'education' ? '#8B5CF6' : '#06B6D4', background: item.type === 'education' ? 'rgba(139,92,246,0.1)' : 'rgba(6,182,212,0.1)', padding: '3px 10px', borderRadius: '100px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      <Icon size={11} />
                      {experience.types[item.type]}
                    </span>
                    {item.current && (
                      <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 700, color: '#10B981', background: 'rgba(16,185,129,0.1)', padding: '3px 10px', borderRadius: '100px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        En cours
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '18px', color: '#FFFFFF', marginBottom: '4px', letterSpacing: '-0.01em' }}>
                    {item.title}
                  </h3>

                  {/* Org + location */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: '#A39EBD', fontWeight: 500 }}>
                      {item.organization}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#6C6885' }}>
                      <MapPin size={11} /> {item.location}
                    </span>
                  </div>

                  {/* Description */}
                  <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: '#6C6885', lineHeight: 1.7 }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
