import React, { createContext, useState } from 'react';
import { translations } from './translations';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import ToolsCarousel from './components/ToolsCarousel';
import Contact from './components/Contact';
import Ticker from './components/Ticker';
import Summary from './components/Summary';
import FloatingCTA from './components/FloatingCTA';
import { ScrollProgress, CursorFollower } from './components/Interactive';
import './App.css';

export const LangContext = createContext({ lang: 'fr', setLang: () => {}, t: {} });

function App() {
  const [lang, setLang] = useState('fr');
  const t = translations[lang];

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      <div className="app-wrapper">
        <ScrollProgress />
        <CursorFollower />
        <FloatingCTA />
        <div className="bg-noise" />
        <div className="bg-vignette" />
        <Navigation />
        <main>
          <div id="hero"><Hero /></div>
          <Ticker />
          <div id="about"><About /></div>
          <div id="projects"><Projects /></div>
          <div id="skills"><Skills /></div>
          <div id="tools"><ToolsCarousel /></div>
          <div id="experience"><Experience /></div>
          <div id="summary"><Summary /></div>
          <div id="contact"><Contact /></div>
        </main>
        <footer className="site-footer">
          <div className="container-main">
            <div style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 800,
              fontSize: 'clamp(3.2rem, 10vw, 9rem)',
              color: 'rgba(255,255,255,0.04)',
              letterSpacing: '-0.05em', lineHeight: 1,
              userSelect: 'none', marginBottom: '48px',
            }}>
              Alejandro<br />Mendoza
            </div>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              flexWrap: 'wrap', gap: '16px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              paddingTop: '24px',
            }}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#3a3a3c', margin: 0 }}>
                © 2026 · Paris, France
              </p>
              <div style={{ display: 'flex', gap: '28px' }}>
                {[
                  { label: 'Email', href: 'mailto:mendoza.alejandro.mh@gmail.com' },
                  { label: 'LinkedIn', href: 'https://linkedin.com/in/alejandro-mendoza-hermida-' },
                  { label: 'CV ↓', href: '/assets/cv/alejandro-mendoza.pdf', download: true },
                ].map(({ label, href, download }) => (
                  <a key={label} href={href}
                    download={download || undefined}
                    target={!download && href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#3a3a3c', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#f5f5f7'}
                    onMouseLeave={e => e.currentTarget.style.color = '#3a3a3c'}
                  >{label}</a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </LangContext.Provider>
  );
}

export default App;
