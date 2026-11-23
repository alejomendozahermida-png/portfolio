import React, { createContext, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgress } from './site/motion/primitives';
import { translations } from './translations';
import Nav from './site/Nav';
import Hero from './site/Hero';
import Manifesto from './site/Manifesto';
import Principles from './site/Principles';
import Work from './site/Work';
import Tools from './site/Tools';
import Background from './site/Background';
import Contact from './site/Contact';
import './site/site.css';

export const LangContext = createContext({ lang: 'fr', setLang: () => {}, t: {} });

function App() {
  const [lang, setLang] = useState('fr');
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      <MotionConfig reducedMotion="user">
      <div className="site">
        <ScrollProgress className="scroll-progress" />
        <Nav />
        <main>
          <Hero />
          <Manifesto />
          <Principles />
          <Work />
          <Tools />
          <Background />
          <Contact />
        </main>
      </div>
      </MotionConfig>
    </LangContext.Provider>
  );
}

export default App;
