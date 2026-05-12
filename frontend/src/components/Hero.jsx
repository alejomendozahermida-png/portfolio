import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Globe, GraduationCap, ArrowDown, ChevronRight } from 'lucide-react';
import { LangContext } from '../App';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

export default function Hero() {
  const { t } = useContext(LangContext);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '90px', paddingBottom: '80px', position: 'relative', zIndex: 10 }}>
      <div className="container-main" style={{ width: '100%' }}>
        <div className="hero-grid" style={{ display: 'grid', gap: '60px', alignItems: 'center' }}>

          {/* ——— LEFT: Text ——— */}
          <div>
            {/* Badge */}
            <motion.div {...fadeUp(0.05)} style={{ marginBottom: '32px' }}>
              <span
                data-testid="hero-badge"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '9px 20px', borderRadius: '100px', background: 'rgba(255,94,58,0.08)', border: '1px solid rgba(255,94,58,0.22)', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '13px', color: '#FF5E3A' }}
              >
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#FF5E3A', display: 'inline-block', animation: 'hero-pulse 2s ease-in-out infinite' }} />
                {t.hero.badge}
              </span>
            </motion.div>

            {/* Name — each word animates separately for a dramatic 3D entrance */}
            <div data-testid="hero-name" style={{ fontFamily: 'Outfit, sans-serif', lineHeight: 1.0, letterSpacing: '-0.045em', marginBottom: '28px', overflow: 'hidden' }}>
              <motion.span
                initial={{ opacity: 0, x: -70, skewX: -8 }}
                animate={{ opacity: 1, x: 0, skewX: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ display: 'block', fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 300, color: '#FFFFFF' }}
              >
                {t.hero.name1}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ display: 'block', fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 800, background: 'linear-gradient(135deg, #FFFFFF 0%, #c8c0de 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              >
                {t.hero.name2}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 70, skewX: 8 }}
                animate={{ opacity: 1, x: 0, skewX: 0 }}
                transition={{ duration: 0.9, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ display: 'block', fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 800, color: '#FF5E3A', textShadow: '0 0 40px rgba(255,94,58,0.35)' }}
              >
                {t.hero.name3}
              </motion.span>
            </div>

            {/* Title */}
            <motion.p data-testid="hero-title" {...fadeUp(0.55)} style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: 'rgba(255,255,255,0.8)', marginBottom: '8px', fontWeight: 500 }}>
              {t.hero.title}
            </motion.p>

            {/* Subtitle */}
            <motion.p {...fadeUp(0.62)} style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#A39EBD', marginBottom: '36px', letterSpacing: '0.02em' }}>
              {t.hero.subtitle}
            </motion.p>

            {/* Info chips */}
            <motion.div {...fadeUp(0.7)} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '44px' }}>
              {[
                { icon: <MapPin size={13} />, text: t.hero.location },
                { icon: <Globe size={13} />, text: t.hero.languages },
                { icon: <GraduationCap size={13} />, text: t.hero.school },
              ].map(({ icon, text }) => (
                <span key={text} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 15px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#A39EBD', whiteSpace: 'nowrap', backdropFilter: 'blur(8px)' }}>
                  {icon} {text}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div {...fadeUp(0.8)} style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <motion.button
                data-testid="hero-cta-projects"
                whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(255,94,58,0.5)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('projects')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '15px 34px', background: '#FF5E3A', color: '#fff', border: 'none', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '14px', cursor: 'pointer', transition: 'background 0.2s ease' }}
              >
                {t.hero.cta1} <ChevronRight size={16} />
              </motion.button>
              <motion.button
                data-testid="hero-cta-contact"
                whileHover={{ scale: 1.04, borderColor: 'rgba(255,255,255,0.45)', background: 'rgba(255,255,255,0.06)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('contact')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '15px 34px', background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '14px', cursor: 'pointer' }}
              >
                {t.hero.cta2}
              </motion.button>
            </motion.div>
          </div>

          {/* ——— RIGHT: Circular profile photo with 3D ring ——— */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <div style={{ position: 'relative', width: '340px', height: '340px' }}>

              {/* Outer pulsing glow halo */}
              <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ position: 'absolute', inset: '-50px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,94,58,0.18) 0%, rgba(139,92,246,0.1) 45%, transparent 70%)', filter: 'blur(16px)', pointerEvents: 'none' }}
              />

              {/* Orbit ring 1 — solid */}
              <div style={{ position: 'absolute', inset: '-14px', borderRadius: '50%', border: '1px solid rgba(255,94,58,0.18)', animation: 'orbit-ring-cw 14s linear infinite', pointerEvents: 'none' }}>
                {/* Orbit dot */}
                <div style={{ position: 'absolute', top: '-3px', left: '50%', transform: 'translateX(-50%)', width: '6px', height: '6px', borderRadius: '50%', background: '#FF5E3A', boxShadow: '0 0 10px rgba(255,94,58,0.8)' }} />
              </div>

              {/* Orbit ring 2 — dashed, counter-rotate */}
              <div style={{ position: 'absolute', inset: '-26px', borderRadius: '50%', border: '1px dashed rgba(139,92,246,0.2)', animation: 'orbit-ring-ccw 20s linear infinite', pointerEvents: 'none' }}>
                <div style={{ position: 'absolute', bottom: '-3px', left: '30%', width: '5px', height: '5px', borderRadius: '50%', background: '#8B5CF6', boxShadow: '0 0 8px rgba(139,92,246,0.8)' }} />
              </div>

              {/* Spinning gradient ring */}
              <div className="photo-ring-gradient" />

              {/* Photo — floats gently */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                style={{ position: 'absolute', inset: '3px', borderRadius: '50%', overflow: 'hidden', background: '#0d0d1e', boxShadow: '0 30px 70px rgba(0,0,0,0.85)' }}
              >
                <img
                  data-testid="profile-photo"
                  src="/assets/profile/alejandro-profile-photo.jpeg"
                  alt="Alejandro Mendoza Hermida"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 8%', display: 'block' }}
                />
              </motion.div>

              {/* Badge 1 — Product Marketing */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3, duration: 0.5 }}
              >
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ position: 'absolute', top: '-6px', right: '-40px', background: 'rgba(5,5,15,0.92)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,94,58,0.28)', borderRadius: '100px', padding: '9px 18px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 700, color: '#FF5E3A', whiteSpace: 'nowrap', boxShadow: '0 8px 30px rgba(0,0,0,0.5), 0 0 20px rgba(255,94,58,0.12)', zIndex: 10 }}
                >
                  Product Marketing
                </motion.div>
              </motion.div>

              {/* Badge 2 — IA & Automation */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
              >
                <motion.div
                  animate={{ y: [4, -4, 4] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  style={{ position: 'absolute', bottom: '12px', left: '-44px', background: 'rgba(5,5,15,0.92)', backdropFilter: 'blur(20px)', border: '1px solid rgba(139,92,246,0.28)', borderRadius: '100px', padding: '9px 18px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 700, color: '#8B5CF6', whiteSpace: 'nowrap', boxShadow: '0 8px 30px rgba(0,0,0,0.5), 0 0 20px rgba(139,92,246,0.12)', zIndex: 10 }}
                >
                  IA & Automation
                </motion.div>
              </motion.div>

              {/* Badge 3 — Growth B2B */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.7, duration: 0.5 }}
              >
                <motion.div
                  animate={{ y: [-3, 6, -3] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                  style={{ position: 'absolute', top: '42%', right: '-48px', background: 'rgba(5,5,15,0.92)', backdropFilter: 'blur(20px)', border: '1px solid rgba(6,182,212,0.28)', borderRadius: '100px', padding: '9px 18px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 700, color: '#06B6D4', whiteSpace: 'nowrap', boxShadow: '0 8px 30px rgba(0,0,0,0.5), 0 0 20px rgba(6,182,212,0.12)', zIndex: 10 }}
                >
                  Growth B2B
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          style={{ marginTop: '64px', display: 'flex', justifyContent: 'center' }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', color: '#6C6885', cursor: 'pointer' }}
            onClick={() => scrollTo('about')}
          >
            <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>scroll</span>
            <ArrowDown size={15} />
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @keyframes hero-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
        @keyframes orbit-ring-cw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-ring-ccw {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .hero-grid { grid-template-columns: 1fr; }
        @media (min-width: 1024px) {
          .hero-grid { grid-template-columns: 3fr 2fr; }
        }
      `}</style>
    </div>
  );
}
