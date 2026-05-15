import React, { useContext, useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { LangContext } from '../App';

function BlurText({ text, delay = 80, direction = 'top', style }) {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return (
    <span ref={ref} style={{ display: 'inline-flex', flexWrap: 'nowrap', ...style }}>
      {text.split('').map((char, i) => (
        <span key={i} style={{
          display: 'inline-block',
          filter: inView ? 'blur(0px)' : 'blur(14px)',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : `translateY(${direction === 'top' ? '-24px' : '24px'})`,
          transition: `filter 0.6s ease-out ${i * delay}ms, opacity 0.6s ease-out ${i * delay}ms, transform 0.6s ease-out ${i * delay}ms`,
        }}>
          {char}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { t, lang } = useContext(LangContext);
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const { scrollY } = useScroll();
  const nameY = useTransform(scrollY, [0, 600], [0, -70]);
  const nameOpacity = useTransform(scrollY, [0, 350], [1, 0.15]);

  return (
    <div style={{
      minHeight: '100vh', position: 'relative',
      display: 'flex', flexDirection: 'column', zIndex: 10, overflow: 'hidden',
    }}>
      {/* Centered name block */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%', padding: '0 16px', textAlign: 'center', userSelect: 'none',
      }}>
      {/* Names — parallax */}
      <motion.div style={{ y: nameY, opacity: nameOpacity }}>
        <div style={{ lineHeight: 0.82, letterSpacing: '-0.05em' }}>
          <BlurText text="ALEJANDRO" delay={55} direction="top" style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 800,
            fontSize: 'clamp(52px, 13vw, 168px)', color: '#f5f5f7', justifyContent: 'center',
          }} />
        </div>
        <div style={{ lineHeight: 0.82, letterSpacing: '-0.05em' }}>
          <BlurText text="MENDOZA" delay={55} direction="top" style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 800,
            fontSize: 'clamp(52px, 13vw, 168px)', color: '#f5f5f7', justifyContent: 'center',
          }} />
        </div>
      </motion.div>

      {/* Photo — fuera del parallax wrapper para que position:absolute funcione correctamente */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 20 }}
      >
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 'clamp(68px, 8vw, 110px)', height: 'clamp(110px, 13vw, 178px)',
            borderRadius: '999px', overflow: 'hidden', cursor: 'pointer',
            boxShadow: '0 20px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08)',
          }}
          whileHover={{ scale: 1.06 }}
        >
          <img
            src="/assets/profile/alejandro-profile-photo.jpeg"
            alt="Alejandro Mendoza Hermida"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 8%', display: 'block' }}
          />
        </motion.div>
      </motion.div>
      </div>

      {/* Bottom */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '0 24px 32px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '10px 20px',
            background: 'rgba(255,94,58,0.1)',
            border: '1px solid rgba(255,94,58,0.3)',
            borderRadius: '100px',
            fontFamily: 'Manrope, sans-serif', fontSize: '14px', fontWeight: 700,
            color: '#ff8a6b', letterSpacing: '0.01em',
            boxShadow: '0 0 32px rgba(255,94,58,0.12)',
          }}
        >
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FF5E3A', flexShrink: 0, animation: 'badge-pulse 2s ease-in-out infinite', boxShadow: '0 0 8px rgba(255,94,58,0.8)' }} />
          {t.hero.badge}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.75, duration: 0.6 }}
          style={{
            fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(14px, 1.6vw, 17px)',
            fontWeight: 500, color: '#6e6e73', textAlign: 'center', letterSpacing: '0.01em',
            maxWidth: '520px',
          }}
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.6 }}
          style={{
            fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 400,
            color: '#3a3a3c', textAlign: 'center', letterSpacing: '0.07em',
            textTransform: 'uppercase',
          }}
        >
          {t.hero.school}
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }}
          onClick={() => scrollTo('about')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.28)', padding: 0 }}
        >
          <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
            <ChevronDown size={20} />
          </motion.div>
        </motion.button>
      </div>

      <style>{`
        @keyframes badge-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.75); }
        }
      `}</style>
    </div>
  );
}
