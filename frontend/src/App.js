import React, { createContext, useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { translations } from './translations';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { ScrollProgress, CursorFollower } from './components/Interactive';
import './App.css';

export const LangContext = createContext({ lang: 'fr', setLang: () => {}, t: {} });

function App() {
  const [lang, setLang] = useState('fr');
  const t = translations[lang];

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    let rafId = 0;
    const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      <div className="app-wrapper">
        <ScrollProgress />
        <CursorFollower />
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <Navigation />
        <main>
          <div id="hero"><Hero /></div>
          <div id="about"><About /></div>
          <div id="projects"><Projects /></div>
          <div id="skills"><Skills /></div>
          <div id="experience"><Experience /></div>
          <div id="contact"><Contact /></div>
        </main>
        <footer className="site-footer">
          <div className="container-main">
            <p>© 2026 Alejandro Mendoza Hermida · Paris, France</p>
          </div>
        </footer>
      </div>
    </LangContext.Provider>
  );
}

export default App;
