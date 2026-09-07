import React, { useContext, useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, Target, Lightbulb, Zap, BarChart2 } from 'lucide-react';
import { LangContext } from '../App';
import { WordReveal } from './Interactive';

/* ——— Animated counter — renders the final value by default, only counts
   up from 0 if the intersection animation actually fires (never stuck at 0
   for reduced-motion users, fast scrollers, or link-preview bots) ——— */
function Counter({ to, suffix = '', duration = 1.8 }) {
  const [count, setCount] = useState(to);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        setCount(0);
        const start = Date.now();
        const tick = () => {
          const elapsed = (Date.now() - start) / 1000;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(ease * to));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ——— Scroll text reveal — word by word ——— */
function TextReveal({ text }) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start 0.85', 'start 0.2'],
  });
  const words = text.split(' ');

  return (
    <p ref={container} style={{
      display: 'flex', flexWrap: 'wrap', gap: '0.3em',
      fontFamily: 'Manrope, sans-serif',
      fontSize: 'clamp(1.1rem, 2.2vw, 1.3rem)',
      lineHeight: 1.85,
      maxWidth: '680px',
    }}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return <RevealWord key={i} progress={scrollYProgress} range={[start, end]}>{word}</RevealWord>;
      })}
    </p>
  );
}

function RevealWord({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity, color: '#f5f5f7' }}>
      {children}
    </motion.span>
  );
}

const STEPS_META = [
  { Icon: Search,    accent: '#FF5E3A', bg: 'rgba(255,94,58,0.07)',   border: 'rgba(255,94,58,0.22)',   glow: '255,94,58'   },
  { Icon: Target,    accent: '#818cf8', bg: 'rgba(129,140,248,0.07)', border: 'rgba(129,140,248,0.22)', glow: '129,140,248' },
  { Icon: Lightbulb, accent: '#f59e0b', bg: 'rgba(245,158,11,0.07)',  border: 'rgba(245,158,11,0.22)',  glow: '245,158,11'  },
  { Icon: Zap,       accent: '#4ade80', bg: 'rgba(74,222,128,0.07)',  border: 'rgba(74,222,128,0.22)',  glow: '74,222,128'  },
  { Icon: BarChart2, accent: '#60a5fa', bg: 'rgba(96,165,250,0.07)',  border: 'rgba(96,165,250,0.22)',  glow: '96,165,250'  },
];

/* Scroll-driven connector line — draws as user scrolls past the step */
function ConnectorLine({ border }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.35'] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <motion.div
      ref={ref}
      style={{
        flex: 1, width: '1px', minHeight: '32px',
        background: `linear-gradient(to bottom, ${border}, rgba(255,255,255,0.03))`,
        transformOrigin: 'top',
        scaleY,
        margin: '6px 0',
      }}
    />
  );
}

function StepCard({ step, index, isLast }) {
  const [on, setOn] = useState(false);
  const { Icon, accent, bg, border, glow } = STEPS_META[index];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: '0' }}>

      {/* ── Timeline column ── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '20px' }}>

        {/* Dot + ripple ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: index * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
          style={{
            position: 'relative',
            width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0, zIndex: 1,
            background: on ? accent : bg,
            border: `1.5px solid ${border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '13px',
            color: on ? '#fff' : accent,
            transition: 'background 0.28s ease, color 0.28s ease, box-shadow 0.28s ease, transform 0.28s ease',
            transform: on ? 'scale(1.15)' : 'scale(1)',
            boxShadow: on ? `0 0 22px rgba(${glow},0.55)` : 'none',
          }}
        >
          {/* Ripple ring — always animating, accent color */}
          <div style={{
            position: 'absolute', inset: '-6px', borderRadius: '50%',
            border: `1px solid rgba(${glow},0.45)`,
            animation: 'dot-ripple 2.6s ease-out infinite',
            animationDelay: `${index * 0.38}s`,
            pointerEvents: 'none',
          }} />
          {index + 1}
        </motion.div>

        {/* Scroll-driven connector */}
        {!isLast && <ConnectorLine border={border} />}
      </div>

      {/* ── Card ── */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.07 + 0.1 }}
        data-testid={`process-step-${step.number}`}
        onMouseEnter={() => setOn(true)}
        onMouseLeave={() => setOn(false)}
        style={{
          marginLeft: '12px',
          marginBottom: isLast ? 0 : '12px',
          padding: '24px 28px',
          borderRadius: '16px',
          background: on ? bg : 'rgba(255,255,255,0.025)',
          /* accent left border — always visible, brightens on hover */
          borderTop: `1px solid ${on ? border : 'rgba(255,255,255,0.06)'}`,
          borderRight: `1px solid ${on ? border : 'rgba(255,255,255,0.06)'}`,
          borderBottom: `1px solid ${on ? border : 'rgba(255,255,255,0.06)'}`,
          borderLeft: `2px solid ${on ? accent : `rgba(${glow},0.35)`}`,
          display: 'grid', gridTemplateColumns: '48px 1fr', gap: '20px', alignItems: 'start',
          cursor: 'default', overflow: 'hidden', position: 'relative',
          transition: 'all 0.28s ease',
          transform: on ? 'translateX(5px)' : 'translateX(0)',
          boxShadow: on ? `0 12px 40px rgba(${glow},0.16)` : 'none',
        }}
      >
        {/* Icon */}
        <div style={{
          width: '48px', height: '48px', borderRadius: '12px', flexShrink: 0,
          background: on ? accent : `rgba(${glow},0.1)`,
          border: `1px solid ${on ? 'transparent' : border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background 0.28s ease, border-color 0.28s ease',
        }}>
          <Icon size={20} strokeWidth={1.8} color={on ? '#fff' : accent} style={{ transition: 'color 0.28s ease' }} />
        </div>

        {/* Text */}
        <div>
          <h3 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 700,
            fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
            color: '#f5f5f7', letterSpacing: '-0.02em',
            lineHeight: 1.2, marginBottom: '8px',
          }}>
            {step.title}
          </h3>
          {/* #2 — description legible en reposo */}
          <p style={{
            fontFamily: 'Manrope, sans-serif', fontSize: '13.5px',
            color: on ? '#86868b' : '#6e6e73',
            lineHeight: 1.7, margin: 0,
            transition: 'color 0.28s ease',
          }}>
            {step.desc}
          </p>
        </div>
      </motion.div>

    </div>
  );
}

export default function About() {
  const { lang, t } = useContext(LangContext);
  const { about } = t;

  const stats = [
    { value: 5,  suffix: '',   label: lang === 'fr' ? 'Projets livrés' : 'Projects delivered' },
    { value: 3,  suffix: '+',  label: lang === 'fr' ? 'Ans d\'expérience' : 'Years exp.' },
    { value: 3,  suffix: '',   label: lang === 'fr' ? 'Langues' : 'Languages' },
    { value: 1,  suffix: 'er', label: lang === 'fr' ? 'Prix Erasmus' : 'Erasmus Prize' },
  ];

  const heading = lang === 'fr' ? 'Automatisation, IA & données' : 'Automation, AI & data';

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">

        {/* Label + heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ marginBottom: '56px' }}
        >
          <span className="section-label">{about.sectionLabel}</span>
        </motion.div>

        <WordReveal
          text={heading}
          className="section-heading"
          style={{ marginBottom: '56px', maxWidth: '760px' }}
        />

        {/* ——— Scroll text reveal ——— */}
        <div style={{ marginBottom: '80px' }}>
          <TextReveal text={about.text} />
        </div>

        {/* ——— Editorial stats — no boxes ——— */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          marginBottom: '96px',
        }}
          className="stats-grid"
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                padding: '40px 0',
                paddingLeft: i > 0 ? '32px' : '0',
                borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              }}
            >
              <div style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 800,
                fontSize: 'clamp(3rem, 5.5vw, 5.5rem)',
                color: '#f5f5f7', letterSpacing: '-0.05em', lineHeight: 1,
                marginBottom: '10px',
              }}>
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div style={{
                fontFamily: 'Manrope, sans-serif', fontSize: '11px',
                fontWeight: 500, color: '#48484a',
                letterSpacing: '0.07em', textTransform: 'uppercase',
              }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ——— Process steps ——— */}
        <div>
          <WordReveal
            text={about.processTitle}
            className=""
            style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 800,
              fontSize: 'clamp(1.4rem, 2.8vw, 2rem)',
              color: '#f5f5f7', letterSpacing: '-0.03em',
              marginBottom: '10px', display: 'block',
            }}
          />
          <p style={{
            fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 500,
            color: '#3a3a3c', letterSpacing: '0.08em', textTransform: 'uppercase',
            marginBottom: '40px',
          }}>
            {lang === 'fr' ? '5 étapes · du problème à l\'impact' : '5 steps · from problem to impact'}
          </p>
          <div>
            {about.steps.map((step, i) => (
              <StepCard
                key={step.number}
                step={step}
                index={i}
                isLast={i === about.steps.length - 1}
              />
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes dot-ripple {
          0%   { transform: scale(1);   opacity: 0.5; }
          100% { transform: scale(2.1); opacity: 0;   }
        }
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .stats-grid > div { padding: 28px 0 !important; padding-left: 0 !important; }
        }
      `}</style>
    </div>
  );
}
