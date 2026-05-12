import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, MapPin, Star } from 'lucide-react';
import { LangContext } from '../App';

function TimelineItem({ item, index, lang, experience }) {
  const Icon = item.type === 'education' ? GraduationCap : Briefcase;
  const typeColor = item.type === 'education' ? '#8B5CF6' : '#06B6D4';
  const typeBg = item.type === 'education' ? 'rgba(139,92,246,0.1)' : 'rgba(6,182,212,0.1)';

  const dotColor = item.upcoming ? '#06B6D4' : item.current ? '#FF5E3A' : 'rgba(255,255,255,0.15)';
  const dotGlow = item.upcoming ? 'rgba(6,182,212,0.6)' : item.current ? 'rgba(255,94,58,0.6)' : 'none';

  const baseBorder = item.upcoming
    ? 'rgba(6,182,212,0.2)'
    : item.current
      ? 'rgba(255,94,58,0.15)'
      : 'rgba(255,255,255,0.06)';

  return (
    <motion.div
      data-testid={`timeline-item-${item.type}-${index}`}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ position: 'relative', marginBottom: '24px', paddingLeft: '24px' }}
    >
      {/* Dot */}
      <div
        style={{
          position: 'absolute',
          left: '-5px',
          top: '18px',
          width: '11px',
          height: '11px',
          borderRadius: '50%',
          background: dotColor,
          boxShadow: dotGlow !== 'none' ? `0 0 12px ${dotGlow}` : 'none',
        }}
      />

      {/* Card */}
      <div
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: `1px solid ${baseBorder}`,
          borderRadius: '16px',
          padding: '22px 26px',
          transition: 'border-color 0.3s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.13)')}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = baseBorder)}
      >
        {/* Top badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 700, color: '#FF5E3A', background: 'rgba(255,94,58,0.1)', padding: '3px 10px', borderRadius: '100px' }}>
            {item.year}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 600, color: typeColor, background: typeBg, padding: '3px 10px', borderRadius: '100px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <Icon size={10} />
            {experience.types[item.type]}
          </span>
          {item.upcoming && (
            <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 700, color: '#06B6D4', background: 'rgba(6,182,212,0.1)', padding: '3px 10px', borderRadius: '100px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              {lang === 'fr' ? 'À venir' : 'Upcoming'}
            </span>
          )}
          {item.current && !item.upcoming && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 700, color: '#10B981', background: 'rgba(16,185,129,0.1)', padding: '3px 10px', borderRadius: '100px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />
              {lang === 'fr' ? 'En cours' : 'Current'}
            </span>
          )}
          {item.title.includes('Erasmus') && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 700, color: '#FBBF24', background: 'rgba(251,191,36,0.1)', padding: '3px 10px', borderRadius: '100px' }}>
              <Star size={10} fill="#FBBF24" /> {lang === 'fr' ? '1er Prix' : '1st Prize'}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '17px', color: '#FFFFFF', marginBottom: '4px', letterSpacing: '-0.01em', lineHeight: 1.3 }}>
          {item.title}
        </h3>

        {/* Org + location */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: '#A39EBD', fontWeight: 500 }}>
            {item.organization}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#6C6885' }}>
            <MapPin size={10} /> {item.location}
          </span>
        </div>

        {/* Description */}
        <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: '#6C6885', lineHeight: 1.75 }}>
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

function TimelineColumn({ title, accent, icon: HeaderIcon, items, lang, experience }) {
  return (
    <div>
      {/* Column header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '28px',
        }}
      >
        <div
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '10px',
            background: `${accent}18`,
            border: `1px solid ${accent}40`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <HeaderIcon size={16} color={accent} strokeWidth={2.2} />
        </div>
        <h3
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(1.2rem, 2.2vw, 1.5rem)',
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            margin: 0,
          }}
        >
          {title}
        </h3>
      </motion.div>

      {/* Timeline */}
      <div style={{ position: 'relative', paddingLeft: '32px' }}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '1px',
            background: `linear-gradient(to bottom, ${accent} 0%, rgba(255,255,255,0.06) 100%)`,
          }}
        />
        {items.map((item, i) => (
          <TimelineItem
            key={`${item.title}-${i}`}
            item={item}
            index={i}
            lang={lang}
            experience={experience}
          />
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  const { lang, t } = useContext(LangContext);
  const { experience } = t;

  const jobs = experience.items.filter((it) => it.type === 'job');
  const formations = experience.items.filter((it) => it.type === 'education');

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ marginBottom: '56px' }}
        >
          <span className="section-label">{experience.sectionLabel}</span>
          <h2 className="section-heading">{experience.sectionTitle}</h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="experience-grid">
          <TimelineColumn
            title={experience.jobsTitle}
            accent="#06B6D4"
            icon={Briefcase}
            items={jobs}
            lang={lang}
            experience={experience}
          />
          <TimelineColumn
            title={experience.educationTitle}
            accent="#8B5CF6"
            icon={GraduationCap}
            items={formations}
            lang={lang}
            experience={experience}
          />
        </div>
      </div>

      <style>{`
        .experience-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 56px;
        }
        @media (min-width: 1024px) {
          .experience-grid {
            grid-template-columns: 1fr 1fr;
            gap: 48px;
          }
        }
      `}</style>
    </div>
  );
}
