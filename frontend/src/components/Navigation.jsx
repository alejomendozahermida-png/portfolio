import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LangContext } from '../App';

export default function Navigation() {
  const { lang, setLang, t } = useContext(LangContext);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const navLinks = [
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    { id: 'experience', label: t.nav.experience },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <>
      <motion.nav
        data-testid="navigation"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          padding: '0 24px', height: '68px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: scrolled ? 'rgba(5,5,10,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
          transition: 'all 0.4s ease',
        }}
      >
        {/* Logo */}
        <button
          data-testid="nav-logo"
          onClick={() => scrollTo('hero')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '20px', color: '#fff', letterSpacing: '-0.02em' }}
        >
          <span style={{ color: '#FF5E3A' }}>A</span>MH
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex" style={{ alignItems: 'center', gap: '36px' }}>
          {navLinks.map(({ id, label }) => (
            <button
              key={id}
              data-testid={`nav-${id}`}
              onClick={() => scrollTo(id)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '14px', color: 'rgba(255,255,255,0.65)', transition: 'color 0.2s ease', padding: '4px 0' }}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.65)'}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Language toggle */}
          <div data-testid="lang-toggle" style={{ display: 'flex', alignItems: 'center', gap: '2px', background: 'rgba(255,255,255,0.05)', borderRadius: '100px', padding: '3px', border: '1px solid rgba(255,255,255,0.09)' }}>
            {['fr', 'en'].map(l => (
              <button
                key={l}
                data-testid={`lang-${l}`}
                onClick={() => setLang(l)}
                style={{ background: lang === l ? '#FF5E3A' : 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '10px', color: lang === l ? '#fff' : 'rgba(255,255,255,0.45)', padding: '4px 10px', borderRadius: '100px', transition: 'all 0.2s ease', letterSpacing: '0.08em', textTransform: 'uppercase' }}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          {/* CTA */}
          <button
            data-testid="nav-cta"
            onClick={() => scrollTo('contact')}
            className="hidden md:block"
            style={{ background: '#FF5E3A', border: 'none', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '13px', color: '#fff', padding: '9px 22px', borderRadius: '100px', transition: 'all 0.25s ease' }}
            onMouseEnter={e => { e.target.style.background = '#ff7358'; e.target.style.boxShadow = '0 0 25px rgba(255,94,58,0.4)'; }}
            onMouseLeave={e => { e.target.style.background = '#FF5E3A'; e.target.style.boxShadow = 'none'; }}
          >
            {t.nav.cta}
          </button>

          {/* Mobile hamburger */}
          <button
            data-testid="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            style={{ background: 'none', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', cursor: 'pointer', padding: '7px 11px', color: '#fff', fontSize: '16px', lineHeight: 1 }}
          >
            {menuOpen ? '✕' : '≡'}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{ position: 'fixed', top: '68px', left: 0, right: 0, zIndex: 99, background: 'rgba(5,5,10,0.97)', backdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: '4px' }}
          >
            {navLinks.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Outfit, sans-serif', fontWeight: 500, fontSize: '22px', color: '#fff', textAlign: 'left', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('contact')}
              style={{ background: '#FF5E3A', border: 'none', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '15px', color: '#fff', padding: '14px', borderRadius: '100px', marginTop: '16px', width: '100%' }}
            >
              {t.nav.cta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
