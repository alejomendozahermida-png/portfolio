import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LangContext } from '../App';

export default function Contact() {
  const { t, lang } = useContext(LangContext);
  const c = t.contact;
  const [first, ...rest] = c.title.split(' ');

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <span className="eyebrow">{c.availability}</span>
        <motion.h2
          className="contact-title serif"
          style={{ marginTop: 28 }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {first} {rest.length > 0 && <em>{rest.join(' ')}</em>}
        </motion.h2>
        <p>{c.subtitle}</p>
        <div className="links">
          <a className="btn solid" href={`mailto:${c.email}`}>
            {c.cta} <span className="arrow" aria-hidden="true">↗</span>
          </a>
          <a className="btn" href={`https://linkedin.com/in/${c.linkedin}`} target="_blank" rel="noopener noreferrer">
            {c.linkedinCta} <span className="arrow" aria-hidden="true">↗</span>
          </a>
          <a className="btn" href="/assets/cv/alejandro-mendoza.pdf" download>
            {lang === 'fr' ? 'Télécharger le CV' : 'Download CV'} <span className="arrow" aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className="wrap" style={{ marginTop: 140 }}>
        <footer className="footer">
          <span>© 2026 Alejandro Mendoza Hermida</span>
          <span>{c.location} · {t.hero.languages}</span>
        </footer>
      </div>
    </section>
  );
}
