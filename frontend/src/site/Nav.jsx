import React, { useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LangContext } from '../App';

const SECTION_IDS = ['hero', 'principles', 'work', 'tools', 'background', 'contact'];

function useActiveSection() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Nav() {
  const { lang, setLang, t } = useContext(LangContext);
  const active = useActiveSection();

  const links = [
    { id: 'hero', label: lang === 'fr' ? 'Accueil' : 'Home', hideSm: true },
    { id: 'principles', label: lang === 'fr' ? 'Méthode' : 'Method' },
    { id: 'work', label: t.nav.projects },
    { id: 'tools', label: t.tools.sectionLabel, hideSm: true },
    { id: 'background', label: t.nav.experience, hideSm: true },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <nav className="nav" aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'}>
      {links.map(({ id, label, hideSm }) => (
        <a
          key={id}
          href={`#${id}`}
          className={`${active === id ? 'is-active' : ''} ${hideSm ? 'hide-sm' : ''}`}
          aria-current={active === id ? 'location' : undefined}
        >
          {label}
          {active === id && (
            <motion.span layoutId="nav-dot" className="dot" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />
          )}
        </a>
      ))}
      <button
        type="button"
        className="lang"
        onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
        aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
      >
        {lang === 'fr' ? 'EN' : 'FR'}
      </button>
    </nav>
  );
}
