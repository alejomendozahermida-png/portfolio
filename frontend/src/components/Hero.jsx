import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Globe, GraduationCap, ArrowDown, ChevronRight } from 'lucide-react';
import { LangContext } from '../App';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: 'easeOut', delay },
});

export default function Hero() {
  const { t } = useContext(LangContext);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px', paddingBottom: '80px', position: 'relative', zIndex: 10 }}>
      <div className="container-main" style={{ width: '100%' }}>
        <div className="hero-grid" style={{ display: 'grid', gap: '48px', alignItems: 'center' }}>

          {/* Left: Text content */}
          <div>
            {/* Badge */}
            <motion.div {...fadeUp(0.1)} style={{ marginBottom: '28px' }}>
              <span
                data-testid="hero-badge"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '8px 18px', borderRadius: '100px',
                  background: 'rgba(255,94,58,0.1)', border: '1px solid rgba(255,94,58,0.25)',
                  fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '13px', color: '#FF5E3A',
                }}
              >
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#FF5E3A', display: 'inline-block', animation: 'pulse 2s ease-in-out infinite' }} />
                {t.hero.badge}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              data-testid="hero-name"
              {...fadeUp(0.2)}
              style={{ fontFamily: 'Outfit, sans-serif', lineHeight: 1.05, letterSpacing: '-0.04em', marginBottom: '24px' }}
            >
              <span style={{ display: 'block', fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 300, color: '#FFFFFF' }}>{t.hero.name1}</span>
              <span style={{ display: 'block', fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 700, background: 'linear-gradient(135deg, #FFFFFF 0%, #A39EBD 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{t.hero.name2}</span>
              <span style={{ display: 'block', fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 700, color: '#FF5E3A' }}>{t.hero.name3}</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              data-testid="hero-title"
              {...fadeUp(0.35)}
              style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: 'rgba(255,255,255,0.75)', marginBottom: '8px', fontWeight: 500 }}
            >
              {t.hero.title}
            </motion.p>

            {/* Subtitle */}
            <motion.p
              {...fadeUp(0.4)}
              style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#A39EBD', marginBottom: '32px', letterSpacing: '0.02em' }}
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Info chips */}
            <motion.div {...fadeUp(0.5)} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '40px' }}>
              {[
                { icon: <MapPin size={13} />, text: t.hero.location },
                { icon: <Globe size={13} />, text: t.hero.languages },
                { icon: <GraduationCap size={13} />, text: t.hero.school },
              ].map(({ icon, text }) => (
                <span key={text} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#A39EBD', whiteSpace: 'nowrap' }}>
                  {icon} {text}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div {...fadeUp(0.6)} style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <button
                data-testid="hero-cta-projects"
                className="btn-primary"
                onClick={() => scrollTo('projects')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '15px 32px', background: '#FF5E3A', color: '#fff', border: 'none', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '14px', cursor: 'pointer', transition: 'all 0.25s ease' }}
              >
                {t.hero.cta1} <ChevronRight size={16} />
              </button>
              <button
                data-testid="hero-cta-contact"
                onClick={() => scrollTo('contact')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '15px 32px', background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '14px', cursor: 'pointer', transition: 'all 0.25s ease' }}
              >
                {t.hero.cta2}
              </button>
            </motion.div>
          </div>

          {/* Right: Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.4 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div style={{ position: 'relative' }}>
              {/* Glow */}
              <div style={{ position: 'absolute', inset: '-20px', borderRadius: '32px', background: 'radial-gradient(ellipse at center, rgba(255,94,58,0.15), transparent 70%)', filter: 'blur(20px)', zIndex: 0 }} />

              {/* Photo card */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                style={{ position: 'relative', zIndex: 1 }}
              >
                <div style={{
                  width: 'clamp(240px, 35vw, 340px)',
                  height: 'clamp(300px, 45vw, 420px)',
                  borderRadius: '28px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.1)',
                  boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05)',
                  background: '#1a1a2e',
                }}>
                  <img
                    data-testid="profile-photo"
                    src="/assets/profile/alejandro-profile-photo.jpeg"
                    alt="Alejandro Mendoza Hermida"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                  />
                </div>

                {/* Floating badges */}
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ position: 'absolute', top: '-18px', right: '-16px', background: 'rgba(10,10,20,0.9)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '100px', padding: '7px 14px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 600, color: '#FF5E3A', whiteSpace: 'nowrap', boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}
                >
                  Product Marketing
                </motion.div>

                <motion.div
                  animate={{ y: [4, -4, 4] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  style={{ position: 'absolute', bottom: '24px', left: '-20px', background: 'rgba(10,10,20,0.9)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '100px', padding: '7px 14px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 600, color: '#A39EBD', whiteSpace: 'nowrap', boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}
                >
                  IA & Automation
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{ marginTop: '60px', display: 'flex', justifyContent: 'center' }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', color: '#6C6885', cursor: 'pointer' }}
            onClick={() => scrollTo('about')}
          >
            <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>scroll</span>
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.85); }
        }
        .hero-grid { grid-template-columns: 1fr; }
        @media (min-width: 1024px) {
          .hero-grid { grid-template-columns: 3fr 2fr; }
        }
      `}</style>
    </div>
  );
}
