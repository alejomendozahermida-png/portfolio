import React, { useContext, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { WordReveal } from './Interactive';
import { PhotoGallery } from './PhotoGallery';
import { LangContext } from '../App';
import { IPhoneMockup } from './Mockups';
import ContentPipeline from './ContentPipeline';
import { ContainerScroll } from './ContainerScroll';
import {
  Layers, Zap, TrendingUp, Pen, Edit3, Users, Target,
  BarChart2, BookOpen, Monitor, Briefcase, Camera, Lightbulb,
  Cpu, MessageSquare, FlaskConical,
} from 'lucide-react';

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

/* ——— Staggered duo composition ——— */
// Flow-based layout: no absolute positioning, no overflow bleed.
// Overlap via negative marginLeft, vertical offset via marginBottom on the back phone.
// framer-motion composes rotateX/Y/Z with the animated `y` correctly.
const PHONE_ROTATE = { rotateX: 7, rotateY: 13, rotateZ: -3 };

function PhoneDuo({ front, back }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
    }}>
      {/* Front phone — left, full size, lower */}
      <div style={{ zIndex: 2, flexShrink: 0 }}>
        <IPhoneMockup
          screenshots={front}
          delay={0}
          extraStyle={PHONE_ROTATE}
        />
      </div>

      {/* Back phone — right, smaller, shifted up, overlapping */}
      <div className="phone-duo-back" style={{
        zIndex: 1,
        flexShrink: 0,
        marginLeft: '-44px',
        marginBottom: '36px',
        filter: 'brightness(0.48)',
      }}>
        <IPhoneMockup
          screenshots={back}
          delay={1.2}
          extraStyle={{ ...PHONE_ROTATE, scale: 0.84 }}
        />
      </div>
    </div>
  );
}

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
    }} />
  );
}

/* ——— Learning block ——— */
function LearningBlock({ text, label }) {
  if (!text) return null;
  return (
    <div style={{
      marginTop: '28px',
      padding: '16px 20px',
      background: 'rgba(255,94,58,0.04)',
      borderLeft: '2px solid rgba(255,94,58,0.35)',
      borderRadius: '0 10px 10px 0',
    }}>
      <p style={{
        fontFamily: 'Manrope, sans-serif', fontSize: '10px', fontWeight: 700,
        color: '#FF5E3A', letterSpacing: '0.1em', textTransform: 'uppercase',
        marginBottom: '7px',
      }}>
        {label}
      </p>
      <p style={{
        fontFamily: 'Manrope, sans-serif', fontSize: '13.5px',
        color: '#86868b', lineHeight: 1.75, margin: 0,
      }}>
        {text}
      </p>
    </div>
  );
}

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

const T1 = '#f5f5f7';
const T2 = '#86868b';
const DIV = '1px solid rgba(255,255,255,0.07)';

/* Badge variants — muted on dark bg, cycling per index */
/* ——— Skill icon resolver ——— */
function resolveSkillIcon(text) {
  const t = text.toLowerCase();
  if (/ia|ai|claude|gpt|llm|auto|n8n|cpu|workflow/.test(t))   return Zap;
  if (/produit|product|ux|design|layers|interface/.test(t))    return Layers;
  if (/marketing|growth|kpi|ctr|cpc|acquisition|roas/.test(t)) return TrendingUp;
  if (/brand|branding|direction|identit|visuel/.test(t))       return Pen;
  if (/copy|rédac|writ|écrit|message/.test(t))                 return Edit3;
  if (/utilisat|user|cible|frein|personas/.test(t))            return Users;
  if (/valeur|proposition|offre|convers/.test(t))              return Target;
  if (/mesur|analys|data|kpi|métrique|test|learn/.test(t))     return BarChart2;
  if (/story|culturel|récit|narrat/.test(t))                   return BookOpen;
  if (/landing|web|page|site/.test(t))                         return Monitor;
  if (/prospect|b2b|vente|sales|commerc/.test(t))              return Briefcase;
  if (/photo|visuel|image|campagn/.test(t))                    return Camera;
  if (/réflexion|thinking|stratégi|problem/.test(t))           return Lightbulb;
  if (/cohéren|consist|recherch/.test(t))                      return FlaskConical;
  if (/communic|slack|message|conversation/.test(t))           return MessageSquare;
  return Cpu;
}

const BADGE_VARIANTS = [
  { bg: '#FF5E3A', color: '#fff' },
  { bg: '#5865F2', color: '#fff' },
  { bg: '#1a9e5f', color: '#fff' },
  { bg: '#b07d10', color: '#fff' },
  { bg: '#0886a8', color: '#fff' },
  { bg: '#8344c5', color: '#fff' },
  { bg: '#2a2a2e', color: '#aeaeb2' },
  { bg: '#b52a2a', color: '#fff' },
];

function Badge({ children, variantIndex = 0 }) {
  const v = BADGE_VARIANTS[variantIndex % BADGE_VARIANTS.length];
  const Icon = resolveSkillIcon(children);
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '5px',
      padding: '5px 12px 5px 9px',
      background: v.bg,
      borderRadius: '100px',
      fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 600,
      color: v.color, letterSpacing: '0.01em',
      whiteSpace: 'nowrap',
    }}>
      <Icon size={11} strokeWidth={2.2} style={{ flexShrink: 0, opacity: 0.85 }} />
      {children}
    </span>
  );
}

function SkillPills({ skills, label }) {
  const { t } = useContext(LangContext);
  const heading = label || t.projects.skillsLabel;

  return (
    <div style={{ marginTop: '32px' }}>
      <p style={{
        fontFamily: 'Manrope, sans-serif', fontSize: '10px', fontWeight: 600,
        color: '#3a3a3c', letterSpacing: '0.12em', textTransform: 'uppercase',
        marginBottom: '14px',
      }}>
        {heading}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {skills.map((s, i) => (
          <Badge key={s} variantIndex={i}>{s}</Badge>
        ))}
      </div>
    </div>
  );
}

/* ——— App project — text + mockup ——— */
function AppProject({ project, visual, index, reversed = false }) {
  const { t } = useContext(LangContext);
  return (
    <motion.section
      {...fadeIn(0)}
      data-testid={`project-card-${project.id}`}
      style={{ padding: '56px 0' }}
    >
      <AnimatedDivider />
      <div style={{ paddingTop: '52px' }} />
      <div className={`proj-row ${reversed ? 'proj-reversed' : ''}`}
        style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px', alignItems: 'start' }}
      >
        {/* Text */}
        <div className="proj-text" style={{ order: reversed ? 2 : 1 }}>
          {/* Index + tag */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '11px', fontWeight: 400, color: '#3a3a3c' }}>
              {String(index).padStart(2, '0')}
            </span>
            <span style={{ width: '16px', height: '1px', background: 'rgba(255,255,255,0.1)' }} />
            <span style={{
              fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 500,
              color: T2, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>
              {project.tag}
            </span>
            {project.status && (
              <span style={{
                padding: '3px 10px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '100px',
                fontFamily: 'Manrope, sans-serif', fontSize: '10px', fontWeight: 600,
                color: '#aeaeb2', letterSpacing: '0.06em', textTransform: 'uppercase',
              }}>
                {project.status}
              </span>
            )}
          </div>

          {/* Title */}
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 700,
            fontSize: 'clamp(2.2rem, 4vw, 3rem)',
            color: T1, letterSpacing: '-0.04em', lineHeight: 1.0, marginBottom: '14px',
          }}>
            {project.title}
          </h2>

          {/* Subtitle */}
          <p style={{
            fontFamily: 'Manrope, sans-serif', fontSize: '1rem',
            color: T2, marginBottom: '32px', fontWeight: 400,
          }}>
            {project.subtitle}
          </p>

          {/* Description */}
          <p style={{
            fontFamily: 'Manrope, sans-serif', fontSize: '14.5px',
            color: '#6e6e73', lineHeight: 1.95, maxWidth: '420px',
          }}>
            {project.description}
          </p>

          <LearningBlock text={project.learning} label={t.projects.learningLabel} />

          <SkillPills skills={project.skills} label={null} />
        </div>

        {/* Visual */}
        <div className="proj-visual"
          style={{
            order: reversed ? 1 : 2,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
            paddingTop: '40px',
          }}
        >
          {visual}
        </div>
      </div>
    </motion.section>
  );
}

/* ——— Editorial project — full-width images below text ——— */
function EditorialProject({ project, images, index }) {
  const { t } = useContext(LangContext);
  return (
    <motion.section
      {...fadeIn(0)}
      data-testid={`project-card-${project.id}`}
      style={{ padding: '56px 0 0' }}
    >
      {/* Header row */}
      <div className="proj-editorial-header"
        style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', marginBottom: '56px' }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '20px' }}>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '11px', fontWeight: 400, color: '#3a3a3c', letterSpacing: '0.04em' }}>
              {String(index).padStart(2, '0')}
            </span>
            <span style={{
              fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 500,
              color: T2, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>
              {project.tag}
            </span>
          </div>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 700,
            fontSize: 'clamp(2.2rem, 4vw, 3rem)',
            color: T1, letterSpacing: '-0.04em', lineHeight: 1.0, marginBottom: '8px',
          }}>
            {project.title}
          </h2>
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1rem', color: T2 }}>
            {project.subtitle}
          </p>
        </div>
        <div style={{ alignSelf: 'end' }}>
          <p style={{
            fontFamily: 'Manrope, sans-serif', fontSize: '14.5px',
            color: '#6e6e73', lineHeight: 1.9, maxWidth: '480px',
          }}>
            {project.description}
          </p>
          <LearningBlock text={project.learning} label={t.projects.learningLabel} />
        </div>
      </div>

      {/* Full-width images */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${images.length}, 1fr)`,
        gap: '3px',
        borderRadius: '16px',
        overflow: 'hidden',
      }}>
        {images.map((src, i) => (
          <div key={src} style={{ aspectRatio: '3/4', overflow: 'hidden', background: '#111' }}>
            <img
              src={src}
              alt={`${project.title} ${i + 1}`}
              style={{
                width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'center',
                display: 'block',
                transition: 'transform 0.7s cubic-bezier(0.23,1,0.32,1)',
              }}
              onMouseEnter={e => e.target.style.transform = 'scale(1.04)'}
              onMouseLeave={e => e.target.style.transform = 'scale(1)'}
            />
          </div>
        ))}
      </div>

      {/* Skills below images */}
      <SkillPills skills={project.skills} />
      <div style={{ paddingBottom: '16px' }} />
    </motion.section>
  );
}

/* ——— Animated metric number ——— */
function AnimatedMetric({ value }) {
  const ref = useRef(null);
  const started = useRef(false);
  // Parse numeric + suffix: "12+" → {num: 12, suffix: "+"}, "85%" → {num: 85, suffix: "%"}
  const match = String(value).match(/^(\d+)(.*)$/);
  const num = match ? parseInt(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1400;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(eased * num));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [num]);

  return <span ref={ref}>{display}{suffix}</span>;
}

/* ——— Content Engine — workflow ——— */
function WorkflowProject({ project, index }) {
  const { t } = useContext(LangContext);
  const metrics = project.metrics || [];

  return (
    <motion.section
      {...fadeIn(0)}
      data-testid={`project-card-${project.id}`}
      style={{ padding: '40px 0' }}
    >
      {/* ——— Header ——— */}
      <div style={{ marginBottom: '56px' }}>
        {/* Index + tag + live */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '11px', fontWeight: 400, color: '#3a3a3c' }}>
            {String(index).padStart(2, '0')}
          </span>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 500, color: T2, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {project.tag}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '3px 10px', background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.18)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '10px', fontWeight: 600, color: '#4ade80', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#4ade80', animation: 'live-pulse 2s ease-in-out infinite' }} />
            Workflow live
          </span>
        </div>

        {/* Title + description two-col */}
        <div className="proj-editorial-header" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', alignItems: 'start' }}>
          <div>
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 'clamp(2.4rem, 4.5vw, 3.4rem)', color: T1, letterSpacing: '-0.04em', lineHeight: 1.0, marginBottom: '10px' }}>
              {project.title}
            </h2>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1.05rem', color: T2, fontWeight: 400 }}>
              {project.subtitle}
            </p>
          </div>
          <div style={{ alignSelf: 'end' }}>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14.5px', color: '#6e6e73', lineHeight: 1.9 }}>
              {project.description}
            </p>
            <LearningBlock text={project.learning} label={t.projects.learningLabel} />
          </div>
        </div>
      </div>

      {/* ——— Pipeline diagram ——— */}
      <motion.div {...fadeIn(0.1)} style={{ marginBottom: '32px' }}>
        <ContentPipeline metrics={metrics} />
      </motion.div>

      <SkillPills skills={project.skills} />

      <style>{`
        @keyframes live-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.3;transform:scale(.7)} }
      `}</style>
    </motion.section>
  );
}

/* ——— Adicción Tequila — two campaigns, one section with tab switcher ——— */
const ADICCION_CAMPAIGNS = [
  {
    key: 'ddm',
    label: 'Día de Muertos',
    images: [
      '/assets/adiccion/dia-de-muertos-clay-prototype.jpeg',
      '/assets/adiccion/dia-de-muertos-decorated-bottle.png',
    ],
  },
  {
    key: 'summer',
    label: 'Collection Été',
    images: [
      '/assets/adiccion/summer-campaign-beach-product.png',
      '/assets/adiccion/summer-product-on-shore.png',
    ],
  },
];

function AdiccionProject({ projectDdm, projectSummer, index }) {
  const { t } = useContext(LangContext);
  const [active, setActive] = useState(0);
  const campaign = ADICCION_CAMPAIGNS[active];
  const project  = active === 0 ? projectDdm : projectSummer;

  return (
    <motion.section
      {...fadeIn(0)}
      data-testid="project-card-adiccion"
      style={{ padding: '56px 0 0' }}
    >
      <AnimatedDivider />
      {/* Header */}
      <div className="proj-editorial-header"
        style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', marginBottom: '48px' }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '20px' }}>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '11px', fontWeight: 400, color: '#3a3a3c', letterSpacing: '0.04em' }}>
              {String(index).padStart(2, '0')}
            </span>
            <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 500, color: T2, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Branding · Direction artistique
            </span>
          </div>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(2.2rem, 4vw, 3rem)', color: T1, letterSpacing: '-0.04em', lineHeight: 1.0, marginBottom: '8px' }}>
            Adicción Tequila
          </h2>
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1rem', color: T2 }}>
            Direction artistique · Deux campagnes
          </p>
        </div>

        {/* Campaign tabs */}
        <div style={{ alignSelf: 'end' }}>
          <div style={{ display: 'inline-flex', gap: '2px', padding: '3px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '8px' }}>
            {ADICCION_CAMPAIGNS.map((c, i) => (
              <button
                key={c.key}
                onClick={() => setActive(i)}
                style={{
                  padding: '6px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '12px', fontWeight: 500,
                  transition: 'all 0.2s ease',
                  background: active === i ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: active === i ? T1 : T2,
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign content — animated */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Description */}
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14.5px', color: '#6e6e73', lineHeight: 1.9, maxWidth: '520px' }}>
            {project.description}
          </p>

          <LearningBlock text={project.learning} label={t.projects.learningLabel} />

          {/* Two galleries side by side */}
          <div className="adiccion-galleries" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '48px' }}>
            {ADICCION_CAMPAIGNS.map(c => (
              <div key={c.key}>
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 500, color: T2, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}>
                  {c.label}
                </p>
                <PhotoGallery
                  photoWidth={180}
                  photoHeight={240}
                  photos={c.images.map(src => ({ src, alt: c.label }))}
                />
              </div>
            ))}
          </div>

          <SkillPills skills={project.skills} />

          <style>{`
            @media (max-width: 768px) {
              .adiccion-galleries { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </motion.div>
      </AnimatePresence>

      <div style={{ paddingBottom: '16px' }} />
    </motion.section>
  );
}

/* ——— Automa — ContainerScroll full-width ——— */
function AutomaProject({ project, index }) {
  const { t } = useContext(LangContext);
  return (
    <motion.section
      {...fadeIn(0)}
      data-testid={`project-card-${project.id}`}
      style={{ borderTop: DIV }}
    >
      {/* Text header */}
      <div
        className="proj-editorial-header"
        style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', padding: '40px 0 0' }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '20px' }}>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '11px', fontWeight: 400, color: '#3a3a3c', letterSpacing: '0.04em' }}>
              {String(index).padStart(2, '0')}
            </span>
            <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 500, color: T2, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {project.tag}
            </span>
          </div>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(2.2rem, 4vw, 3rem)', color: T1, letterSpacing: '-0.04em', lineHeight: 1.0, marginBottom: '8px' }}>
            {project.title}
          </h2>
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1rem', color: T2 }}>
            {project.subtitle}
          </p>
        </div>
        <div style={{ alignSelf: 'end' }}>
          <p style={{
            fontFamily: 'Manrope, sans-serif', fontSize: '14.5px',
            color: '#6e6e73', lineHeight: 1.9, maxWidth: '480px',
          }}>
            {project.description}
          </p>
          <LearningBlock text={project.learning} label={t.projects.learningLabel} />
        </div>
      </div>

      {/* ContainerScroll with the landing page */}
      <ContainerScroll
        titleComponent={null}
      >
        <iframe
          src="/assets/automa/automa-landing-v2.html"
          title="Automa Landing Page"
          style={{
            width: '1280px',
            height: '900px',
            transform: 'scale(0.695)',
            transformOrigin: 'top left',
            border: 'none',
            pointerEvents: 'none',
          }}
        />
      </ContainerScroll>

      {/* Highlights — bullets de résultats */}
      {project.highlights && project.highlights.length > 0 && (
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '28px', marginBottom: '8px',
          display: 'flex', flexDirection: 'column', gap: '12px',
        }}>
          {project.highlights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}
            >
              <div style={{
                width: '5px', height: '5px', borderRadius: '50%',
                background: '#FF5E3A', marginTop: '9px', flexShrink: 0,
                boxShadow: '0 0 6px rgba(255,94,58,0.6)',
              }} />
              <span style={{
                fontFamily: 'Manrope, sans-serif', fontSize: '14px',
                color: '#86868b', lineHeight: 1.7,
              }}>{h}</span>
            </motion.div>
          ))}
        </div>
      )}

      <SkillPills skills={project.skills} />
      <div style={{ paddingBottom: '16px' }} />
    </motion.section>
  );
}

/* ——— Immo Pilot — short-form, text-only project ——— */
function SimpleProject({ project, index }) {
  const { t } = useContext(LangContext);
  return (
    <motion.section
      {...fadeIn(0)}
      data-testid={`project-card-${project.id}`}
      style={{ padding: '56px 0' }}
    >
      <AnimatedDivider />
      <div style={{ paddingTop: '52px' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '11px', fontWeight: 400, color: '#3a3a3c' }}>
          {String(index).padStart(2, '0')}
        </span>
        <span style={{ width: '16px', height: '1px', background: 'rgba(255,255,255,0.1)' }} />
        <span style={{
          fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 500,
          color: T2, letterSpacing: '0.1em', textTransform: 'uppercase',
        }}>
          {project.tag}
        </span>
      </div>

      <h2 style={{
        fontFamily: 'Outfit, sans-serif', fontWeight: 700,
        fontSize: 'clamp(2.2rem, 4vw, 3rem)',
        color: T1, letterSpacing: '-0.04em', lineHeight: 1.0, marginBottom: '14px',
      }}>
        {project.title}
      </h2>

      <p style={{
        fontFamily: 'Manrope, sans-serif', fontSize: '1rem',
        color: T2, marginBottom: '32px', fontWeight: 400,
      }}>
        {project.subtitle}
      </p>

      <p style={{
        fontFamily: 'Manrope, sans-serif', fontSize: '14.5px',
        color: '#6e6e73', lineHeight: 1.95, maxWidth: '620px',
      }}>
        {project.description}
      </p>

      <LearningBlock text={project.learning} label={t.projects.learningLabel} />

      <SkillPills skills={project.skills} label={null} />
    </motion.section>
  );
}

export default function Projects() {
  const { t } = useContext(LangContext);
  const items = t.projects.items;

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">

        {/* Section header */}
        <motion.div {...fadeIn(0)} style={{ marginBottom: '88px' }}>
          <span className="section-label">{t.projects.sectionLabel}</span>
          <WordReveal
            text={t.projects.sectionLabel === 'Projets' ? "Ce que j'ai construit" : "What I've built"}
            className="section-heading"
          />
        </motion.div>

        {/* Content Engine — meilleure preuve, premier écran après le hero */}
        {items[5] && <WorkflowProject project={items[5]} index={1} />}

        {/* Automa */}
        <AutomaProject project={items[4]} index={2} />

        {/* Immo Pilot */}
        {items[6] && <SimpleProject project={items[6]} index={3} />}

        {/* Ali */}
        <AppProject
          project={items[0]} index={4}
          visual={<PhoneDuo front={aliScreenshots.slice(0, 3)} back={aliScreenshots.slice(2)} />}
        />

        {/* Wander */}
        <AppProject
          project={items[1]} index={5} reversed
          visual={<PhoneDuo front={wanderScreenshots.slice(0, 2)} back={wanderScreenshots.slice(2)} />}
        />

        {/* Adicción Tequila — ambas campañas unificadas */}
        <AdiccionProject projectDdm={items[2]} projectSummer={items[3]} index={6} />

        {/* Bottom divider */}
        <div style={{ borderTop: DIV }} />
      </div>

      <style>{`
        @media (min-width: 900px) {
          .proj-row { grid-template-columns: 1fr 1fr !important; }
          .proj-reversed .proj-text { order: 2 !important; }
          .proj-reversed .proj-visual { order: 1 !important; }
          .proj-editorial-header { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  );
}
