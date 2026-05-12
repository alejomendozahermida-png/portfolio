import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { LangContext } from '../App';
import { IPhoneMockup, LaptopMockup } from './Mockups';

const aliScreenshots = [
  '/assets/ali/ali-home-emotional-sanctuary.png',
  '/assets/ali/ali-chat-assistant.png',
  '/assets/ali/ali-progress-tracking.png',
  '/assets/ali/ali-professional-help.png',
  '/assets/ali/ali-emotional-learning.png',
];

const wanderScreenshots = [
  '/assets/wander/wander-home-discover.png',
  '/assets/wander/wander-calendar-selection.png',
  '/assets/wander/wander-destination-detail.png',
  '/assets/wander/wander-final-three-results.png',
];

const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: 'easeOut', delay },
});

/* ---- Standard project card (left text, right visual OR reversed) ---- */
function ProjectCard({ project, visual, reversed = false }) {
  return (
    <motion.div
      {...fadeInUp(0)}
      className="glass-card project-card-wrap"
      data-testid={`project-card-${project.id}`}
      style={{ marginBottom: '24px', overflow: 'hidden' }}
    >
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '0',
        alignItems: 'stretch',
        minHeight: '480px',
      }}
        className={`project-inner ${reversed ? 'project-reversed' : ''}`}
      >
        {/* Text side */}
        <div style={{ padding: '48px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', order: reversed ? 2 : 1 }} className="project-text">
          <span style={{ display: 'inline-block', padding: '5px 14px', background: 'rgba(255,94,58,0.1)', border: '1px solid rgba(255,94,58,0.2)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 600, color: '#FF5E3A', marginBottom: '20px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {project.tag}
          </span>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#FFFFFF', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: '10px' }}>
            {project.title}
          </h2>
          <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 400, fontSize: 'clamp(1rem, 1.8vw, 1.2rem)', color: '#A39EBD', marginBottom: '20px', letterSpacing: '-0.01em' }}>
            {project.subtitle}
          </h3>
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#A39EBD', lineHeight: 1.8, marginBottom: '28px', maxWidth: '480px' }}>
            {project.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {project.skills.map(skill => (
              <span key={skill} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '5px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#A39EBD', fontWeight: 500 }}>
                <CheckCircle size={10} color="#FF5E3A" />
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Visual side */}
        <div style={{
          background: 'rgba(0,0,0,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '48px 32px',
          minHeight: '360px',
          order: reversed ? 1 : 2,
          position: 'relative',
          overflow: 'hidden',
        }} className="project-visual">
          {/* Subtle glow background */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(255,94,58,0.05), transparent 65%)', pointerEvents: 'none' }} />
          {visual}
        </div>
      </div>
    </motion.div>
  );
}

/* ---- Editorial card (for Adiccion Tequila) ---- */
function EditorialCard({ project, images, dark = false }) {
  return (
    <motion.div
      {...fadeInUp(0)}
      className="glass-card project-card-wrap"
      data-testid={`project-card-${project.id}`}
      style={{ marginBottom: '24px', overflow: 'hidden' }}
    >
      {/* Header */}
      <div style={{ padding: '40px 40px 24px' }}>
        <span style={{ display: 'inline-block', padding: '5px 14px', background: 'rgba(255,94,58,0.1)', border: '1px solid rgba(255,94,58,0.2)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 600, color: '#FF5E3A', marginBottom: '16px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {project.tag}
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#FFFFFF', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: '8px' }}>
              {project.title}
            </h2>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 400, fontSize: 'clamp(1rem, 1.8vw, 1.15rem)', color: '#A39EBD' }}>
              {project.subtitle}
            </h3>
          </div>
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#A39EBD', lineHeight: 1.8, maxWidth: '420px' }}>
            {project.description}
          </p>
        </div>
      </div>

      {/* Images grid */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${images.length}, 1fr)`, gap: '3px', margin: '0 3px 3px 3px', borderRadius: '0 0 22px 22px', overflow: 'hidden' }}>
        {images.map((src, i) => (
          <div key={src} style={{ aspectRatio: '4/5', overflow: 'hidden', background: '#0d0d1a' }}>
            <img
              src={src}
              alt={`${project.title} ${i + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block', transition: 'transform 0.5s ease' }}
              onMouseEnter={e => e.target.style.transform = 'scale(1.04)'}
              onMouseLeave={e => e.target.style.transform = 'scale(1)'}
            />
          </div>
        ))}
      </div>

      {/* Skills */}
      <div style={{ padding: '24px 40px 32px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {project.skills.map(skill => (
          <span key={skill} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '5px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#A39EBD', fontWeight: 500 }}>
            <CheckCircle size={10} color="#FF5E3A" />
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { t } = useContext(LangContext);
  const items = t.projects.items;

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">
        <motion.div {...fadeInUp(0)} style={{ marginBottom: '56px' }}>
          <span className="section-label">{t.projects.sectionLabel}</span>
        </motion.div>

        {/* Ali */}
        <ProjectCard
          project={items[0]}
          reversed={false}
          visual={
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
              <IPhoneMockup screenshots={aliScreenshots.slice(0, 3)} delay={0} />
              <IPhoneMockup screenshots={aliScreenshots.slice(2)} delay={1} />
            </div>
          }
        />

        {/* Wander */}
        <ProjectCard
          project={items[1]}
          reversed={true}
          visual={
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
              <IPhoneMockup screenshots={wanderScreenshots.slice(0, 2)} delay={0.5} />
              <IPhoneMockup screenshots={wanderScreenshots.slice(2)} delay={1.5} />
            </div>
          }
        />

        {/* Adiccion DdM */}
        <EditorialCard
          project={items[2]}
          images={[
            '/assets/adiccion/dia-de-muertos-clay-prototype.jpeg',
            '/assets/adiccion/dia-de-muertos-decorated-bottle.png',
          ]}
        />

        {/* Adiccion Summer */}
        <EditorialCard
          project={items[3]}
          images={[
            '/assets/adiccion/summer-campaign-beach-product.png',
            '/assets/adiccion/summer-product-on-shore.png',
          ]}
        />

        {/* Automa */}
        <ProjectCard
          project={items[4]}
          reversed={false}
          visual={
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
              <img
                src="/assets/automa/automa-logo.png"
                alt="Automa logo"
                style={{ height: '52px', objectFit: 'contain', filter: 'brightness(1.1)' }}
              />
              <LaptopMockup />
            </div>
          }
        />
      </div>

      <style>{`
        @media (min-width: 900px) {
          .project-inner {
            grid-template-columns: 1fr 1fr !important;
          }
          .project-reversed .project-text { order: 2 !important; }
          .project-reversed .project-visual { order: 1 !important; }
        }
        @media (max-width: 899px) {
          .project-text { order: 1 !important; }
          .project-visual { order: 2 !important; }
          .project-visual { min-height: 280px !important; }
        }
      `}</style>
    </div>
  );
}
