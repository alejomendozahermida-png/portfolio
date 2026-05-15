import React, { useState, useEffect, useContext, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { LangContext } from '../App';

export default function Navigation() {
  const { lang, setLang, t } = useContext(LangContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const handler = e => {
      if (menuOpen && menuRef.current && btnRef.current &&
          !menuRef.current.contains(e.target) && !btnRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const navItems = [
    { id: 'hero',       label: 'HOME' },
    { id: 'about',      label: lang === 'fr' ? 'À PROPOS' : 'ABOUT' },
    { id: 'projects',   label: t.nav.projects.toUpperCase() },
    { id: 'skills',     label: t.nav.skills.toUpperCase() },
    { id: 'experience', label: t.nav.experience.toUpperCase() },
    { id: 'contact',    label: t.nav.contact.toUpperCase() },
  ];

  const cvLabel = lang === 'fr' ? 'Télécharger le CV' : 'Download CV';

  return (
    <motion.header
      data-testid="navigation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      {/* Left: hamburger */}
      <div style={{ position: 'relative' }}>
        <button
          ref={btnRef}
          data-testid="mobile-menu-toggle"
          onClick={() => setMenuOpen(v => !v)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'rgba(255,255,255,0.4)', padding: '4px',
            display: 'flex', alignItems: 'center', transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#f5f5f7'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
        >
          {menuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              ref={menuRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              style={{
                position: 'absolute', top: 'calc(100% + 12px)', left: 0,
                width: '220px', background: '#0d0d0f',
                border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px',
                padding: '8px', boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
              }}
            >
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: 'Outfit, sans-serif', fontSize: '15px', fontWeight: 700,
                    letterSpacing: '-0.01em', color: 'rgba(255,255,255,0.7)',
                    padding: '10px 12px', borderRadius: '7px',
                    transition: 'color 0.15s ease, background 0.15s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#f5f5f7'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; e.currentTarget.style.background = 'none'; }}
                >
                  {item.label}
                </button>
              ))}

              {/* Divider */}
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '6px 0' }} />

              {/* CV link */}
              <a
                href="/assets/cv/alejandro-mendoza.pdf"
                download
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  width: '100%', textAlign: 'left',
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'Outfit, sans-serif', fontSize: '14px', fontWeight: 700,
                  letterSpacing: '-0.01em', color: '#FF5E3A',
                  padding: '10px 12px', borderRadius: '7px',
                  transition: 'background 0.15s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,94,58,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                {cvLabel}
                <span style={{ fontSize: '12px', opacity: 0.7 }}>PDF</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Center: signature */}
      <button
        data-testid="nav-logo"
        onClick={() => scrollTo('hero')}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive",
          fontSize: '32px', color: 'rgba(255,255,255,0.5)', lineHeight: 1,
          transition: 'color 0.2s ease', userSelect: 'none',
        }}
        onMouseEnter={e => e.currentTarget.style.color = '#f5f5f7'}
        onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
      >
        A
      </button>

      {/* Right: language */}
      <div data-testid="lang-toggle" style={{
        display: 'flex', alignItems: 'center', gap: '2px',
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '6px', padding: '3px',
      }}>
        {['fr', 'en'].map(l => (
          <button
            key={l}
            data-testid={`lang-${l}`}
            onClick={() => setLang(l)}
            style={{
              background: lang === l ? 'rgba(255,255,255,0.1)' : 'transparent',
              border: 'none', cursor: 'pointer',
              fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '10px',
              color: lang === l ? '#f5f5f7' : 'rgba(255,255,255,0.35)',
              padding: '4px 10px', borderRadius: '4px',
              letterSpacing: '0.08em', textTransform: 'uppercase',
              transition: 'all 0.15s ease',
            }}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </motion.header>
  );
}
