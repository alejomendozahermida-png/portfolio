import React, { useContext, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowUpRight } from 'lucide-react';
import { LangContext } from '../App';
import { IPhoneMockup, LaptopMockup } from './Mockups';
import N8nWorkflow from './N8nWorkflow';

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

/* ——— 3D Tilt hook ——— */
function useTilt(intensity = 5) {
  const ref = useRef(null);

  const onMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el || window.innerWidth < 900) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    const rotX = (y - 0.5) * -intensity;
    const rotY = (x - 0.5) * intensity;
    el.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.012, 1.012, 1.012)`;
    el.style.transition = 'transform 0.08s ease';
  }, [intensity]);

  const onMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
    ref.current.style.transition = 'transform 0.7s cubic-bezier(0.23,1,0.32,1)';
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}

const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

/* ——— Project accent colors per project ——— */
const PROJECT_COLORS = {
  'ali': { accent: '#8B5CF6', glow: 'rgba(139,92,246,0.08)' },
  'wander': { accent: '#06B6D4', glow: 'rgba(6,182,212,0.08)' },
  'adiccion-ddm': { accent: '#F59E0B', glow: 'rgba(245,158,11,0.08)' },
  'adiccion-summer': { accent: '#F97316', glow: 'rgba(249,115,22,0.08)' },
  'automa': { accent: '#FF5E3A', glow: 'rgba(255,94,58,0.08)' },
  'content-engine': { accent: '#10B981', glow: 'rgba(16,185,129,0.1)' },
};

/* ——— Standard project card ——— */
function ProjectCard({ project, visual, reversed = false }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(4);
  const colors = PROJECT_COLORS[project.id] || PROJECT_COLORS['automa'];

  return (
    <motion.div
      {...fadeInUp(0)}
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-testid={`project-card-${project.id}`}
      style={{
        marginBottom: '24px',
        overflow: 'hidden',
        background: 'rgba(255,255,255,0.03)',
        border: `1px solid rgba(255,255,255,0.08)`,
        borderRadius: '24px',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        position: 'relative',
        transition: `border-color 0.35s ease, box-shadow 0.35s ease`,
      }}
      whileHover={{ borderColor: `${colors.accent}25`, boxShadow: `0 30px 70px rgba(0,0,0,0.4), 0 0 0 1px ${colors.accent}18` }}
    >
      {/* Top accent line */}
      <div style={{ position: 'absolute', top: 0, left: '40px', right: '40px', height: '1px', background: `linear-gradient(to right, transparent, ${colors.accent}50, transparent)` }} />

      <div
        className={`project-inner ${reversed ? 'project-reversed' : ''}`}
        style={{ display: 'grid', gridTemplateColumns: '1fr', alignItems: 'stretch', minHeight: '500px' }}
      >
        {/* Text side */}
        <div style={{ padding: '52px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center', order: reversed ? 2 : 1 }} className="project-text">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <span style={{ padding: '5px 14px', background: `${colors.accent}15`, border: `1px solid ${colors.accent}30`, borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 700, color: colors.accent, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {project.tag}
            </span>
          </div>

          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: '#FFFFFF', letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: '10px' }}>
            {project.title}
          </h2>
          <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 400, fontSize: 'clamp(1rem, 1.8vw, 1.15rem)', color: '#A39EBD', marginBottom: '22px', letterSpacing: '-0.01em' }}>
            {project.subtitle}
          </h3>
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#9891B0', lineHeight: 1.85, marginBottom: '28px', maxWidth: '460px' }}>
            {project.description}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {project.skills.map(skill => (
              <span key={skill} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '5px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#A39EBD', fontWeight: 500 }}>
                <CheckCircle size={9} color={colors.accent} />
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Visual side */}
        <div
          className="project-visual"
          style={{
            background: `radial-gradient(ellipse at center, ${colors.glow} 0%, rgba(0,0,0,0.3) 70%)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '52px 36px', minHeight: '400px',
            order: reversed ? 1 : 2,
            position: 'relative', overflow: 'hidden',
          }}
        >
          {/* Grid lines decoration */}
          <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${colors.accent}06 1px, transparent 1px), linear-gradient(90deg, ${colors.accent}06 1px, transparent 1px)`, backgroundSize: '40px 40px', pointerEvents: 'none' }} />
          {visual}
        </div>
      </div>
    </motion.div>
  );
}

/* ——— Editorial card ——— */
function EditorialCard({ project, images }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(3);
  const colors = PROJECT_COLORS[project.id] || PROJECT_COLORS['adiccion-ddm'];

  return (
    <motion.div
      {...fadeInUp(0)}
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-testid={`project-card-${project.id}`}
      style={{ marginBottom: '24px', overflow: 'hidden', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', transformStyle: 'preserve-3d', willChange: 'transform', position: 'relative' }}
      whileHover={{ borderColor: `${colors.accent}25`, boxShadow: `0 30px 70px rgba(0,0,0,0.4)` }}
    >
      {/* Accent line */}
      <div style={{ position: 'absolute', top: 0, left: '40px', right: '40px', height: '1px', background: `linear-gradient(to right, transparent, ${colors.accent}50, transparent)` }} />

      {/* Header */}
      <div style={{ padding: '44px 44px 28px' }}>
        <span style={{ display: 'inline-block', padding: '5px 14px', background: `${colors.accent}15`, border: `1px solid ${colors.accent}30`, borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 700, color: colors.accent, marginBottom: '18px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {project.tag}
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: '#FFFFFF', letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: '8px' }}>
              {project.title}
            </h2>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 400, fontSize: 'clamp(1rem, 1.8vw, 1.15rem)', color: '#A39EBD' }}>
              {project.subtitle}
            </h3>
          </div>
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#9891B0', lineHeight: 1.85, maxWidth: '400px' }}>
            {project.description}
          </p>
        </div>
      </div>

      {/* Images */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${images.length}, 1fr)`, gap: '4px', margin: '0 4px 4px', borderRadius: '0 0 20px 20px', overflow: 'hidden' }}>
        {images.map((src, i) => (
          <motion.div
            key={src}
            style={{ aspectRatio: '4/5', overflow: 'hidden', background: '#0a0a16' }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            <img
              src={src}
              alt={`${project.title} ${i + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block', transition: 'transform 0.6s cubic-bezier(0.23,1,0.32,1)' }}
              onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
              onMouseLeave={e => e.target.style.transform = 'scale(1)'}
            />
          </motion.div>
        ))}
      </div>

      {/* Skills */}
      <div style={{ padding: '24px 44px 36px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {project.skills.map(skill => (
          <span key={skill} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '5px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#A39EBD', fontWeight: 500 }}>
            <CheckCircle size={9} color={colors.accent} />
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/* ——— Special full-bleed card for the Content Engine project ——— */
function ContentEngineCard({ project }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(2);
  const colors = PROJECT_COLORS['content-engine'];

  return (
    <motion.div
      {...fadeInUp(0)}
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-testid={`project-card-${project.id}`}
      style={{
        marginBottom: '24px',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(16,185,129,0.04) 0%, rgba(8,8,18,0.7) 50%, rgba(139,92,246,0.04) 100%)',
        border: '1px solid rgba(16,185,129,0.15)',
        borderRadius: '24px',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        position: 'relative',
        transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
      }}
      whileHover={{
        borderColor: `${colors.accent}40`,
        boxShadow: `0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px ${colors.accent}25, 0 0 60px ${colors.accent}15`,
      }}
    >
      {/* Glowing top accent */}
      <div style={{
        position: 'absolute', top: 0, left: '40px', right: '40px', height: '1px',
        background: `linear-gradient(to right, transparent, ${colors.accent}80, transparent)`,
      }} />

      {/* Decorative floating dots in corners */}
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '24px', right: '28px',
          width: '6px', height: '6px', borderRadius: '50%',
          background: colors.accent, boxShadow: `0 0 12px ${colors.accent}`,
        }}
      />
      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{
          position: 'absolute', bottom: '40px', left: '32px',
          width: '4px', height: '4px', borderRadius: '50%',
          background: '#8B5CF6', boxShadow: '0 0 10px #8B5CF6',
        }}
      />

      {/* Header */}
      <div style={{ padding: '48px 44px 8px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <span style={{
            padding: '5px 14px',
            background: `${colors.accent}18`,
            border: `1px solid ${colors.accent}40`,
            borderRadius: '100px',
            fontFamily: 'Manrope, sans-serif',
            fontSize: '11px', fontWeight: 700,
            color: colors.accent,
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>
            {project.tag}
          </span>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '5px',
            padding: '4px 10px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '100px',
            fontFamily: 'Manrope, sans-serif',
            fontSize: '10px', fontWeight: 600,
            color: '#9891B0',
          }}>
            <span style={{
              width: '5px', height: '5px', borderRadius: '50%',
              background: '#10B981', boxShadow: '0 0 6px #10B981',
              animation: 'live-pulse 1.5s ease-in-out infinite',
            }} />
            Workflow live
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', alignItems: 'flex-start' }} className="content-engine-header">
          <div>
            <h2 style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              color: '#FFFFFF',
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
              marginBottom: '10px',
            }}>
              {project.title}
            </h2>
            <h3 style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 400,
              fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
              color: '#A39EBD',
              letterSpacing: '-0.01em',
            }}>
              {project.subtitle}
            </h3>
          </div>
          <p style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '14px',
            color: '#9891B0',
            lineHeight: 1.85,
            maxWidth: '480px',
          }}>
            {project.description}
          </p>
        </div>
      </div>

      {/* Workflow visualization */}
      <div style={{ padding: '24px 28px 28px', position: 'relative', zIndex: 2 }}>
        <N8nWorkflow metrics={project.metrics || []} />
      </div>

      {/* Skills */}
      <div style={{
        padding: '6px 44px 36px',
        display: 'flex', flexWrap: 'wrap', gap: '7px',
        position: 'relative', zIndex: 2,
      }}>
        {project.skills.map(skill => (
          <span key={skill} style={{
            display: 'inline-flex', alignItems: 'center', gap: '5px',
            padding: '5px 12px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '100px',
            fontFamily: 'Manrope, sans-serif',
            fontSize: '12px',
            color: '#A39EBD',
            fontWeight: 500,
          }}>
            <CheckCircle size={9} color={colors.accent} />
            {skill}
          </span>
        ))}
      </div>

      <style>{`
        @media (min-width: 768px) {
          .content-engine-header {
            grid-template-columns: 1fr 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </motion.div>
  );
}

export default function Projects() {
  const { t } = useContext(LangContext);
  const items = t.projects.items;

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">
        <motion.div {...fadeInUp(0)} style={{ marginBottom: '60px' }}>
          <span className="section-label">{t.projects.sectionLabel}</span>
          <h2 className="section-heading" style={{ maxWidth: '500px' }}>
            {t.projects.sectionLabel === 'Projets' ? 'Ce que j\'ai construit' : 'What I\'ve built'}
          </h2>
        </motion.div>

        {/* Ali */}
        <ProjectCard
          project={items[0]}
          reversed={false}
          visual={
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center', justifyContent: 'center' }}>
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
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center', justifyContent: 'center' }}>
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
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px' }}>
              <img
                src="/assets/automa/automa-logo.png"
                alt="Automa logo"
                style={{ height: '56px', objectFit: 'contain', filter: 'brightness(1.1) drop-shadow(0 0 16px rgba(255,94,58,0.3))' }}
              />
              <LaptopMockup />
            </div>
          }
        />

        {/* Content Engine — special full-width interactive workflow */}
        {items[5] && <ContentEngineCard project={items[5]} />}
      </div>

      <style>{`
        @media (min-width: 900px) {
          .project-inner { grid-template-columns: 1fr 1fr !important; }
          .project-reversed .project-text { order: 2 !important; }
          .project-reversed .project-visual { order: 1 !important; }
        }
        @media (max-width: 899px) {
          .project-text { order: 1 !important; }
          .project-visual { order: 2 !important; min-height: 260px !important; }
        }
      `}</style>
    </div>
  );
}
