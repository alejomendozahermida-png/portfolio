import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LangContext } from '../App';
import { Magnetic, TextEffect, Tilt } from './motion/primitives';

export default function Contact() {
  const { t, lang } = useContext(LangContext);
  const c = t.contact;
  const [first, ...rest] = c.title.split(' ');

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <motion.figure
          className="portrait"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Tilt rotationFactor={10} springOptions={{ stiffness: 180, damping: 18 }}>
            <div className="portrait-arch">
              <img src="/assets/profile/alejandro-profile-photo.jpeg" alt="Alejandro Mendoza Hermida" loading="lazy" />
            </div>
          </Tilt>
          <a className="ring" href={`mailto:${c.email}`} aria-label={c.cta}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="ring-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text textLength="272" lengthAdjust="spacing">
                <textPath href="#ring-path" textLength="272" lengthAdjust="spacing">
                  {lang === 'fr' ? 'Écrivez-moi · IA & data · Paris · ' : 'Write to me · AI & data · Paris · '}
                </textPath>
              </text>
            </svg>
            <span className="ring-arrow">↗</span>
          </a>
        </motion.figure>

        <TextEffect key={`${lang}-availability`} as="span" per="char" preset="blur" speedReveal={2.5} inView className="eyebrow" style={{ display: 'block', marginTop: 48 }}>
          {c.availability}
        </TextEffect>
        <h2 className="contact-title serif" style={{ marginTop: 28 }}>
          <TextEffect key={`${lang}-first`} as="span" per="char" preset="fade-in-blur" speedReveal={0.9} speedSegment={0.6} inView>
            {first}
          </TextEffect>
          {rest.length > 0 && (
            <>
              {' '}
              <em>
                <TextEffect key={`${lang}-rest`} as="span" per="char" preset="fade-in-blur" delay={0.3} speedReveal={0.9} speedSegment={0.6} inView>
                  {rest.join(' ')}
                </TextEffect>
              </em>
            </>
          )}
        </h2>
        <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}>
          {c.subtitle}
        </motion.p>
        <motion.div
          className="links"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } } }}
        >
          {[
            { key: 'mail', cls: 'btn solid', href: `mailto:${c.email}`, label: c.cta, arrow: '↗' },
            { key: 'li', cls: 'btn', href: `https://linkedin.com/in/${c.linkedin}`, label: c.linkedinCta, arrow: '↗', external: true },
            { key: 'cv', cls: 'btn', href: '/assets/cv/alejandro-mendoza.pdf', label: lang === 'fr' ? 'Télécharger le CV' : 'Download CV', arrow: '↓', download: true },
          ].map((b) => (
            <motion.div key={b.key} variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>
              <Magnetic intensity={0.4} range={120}>
                <a
                  className={b.cls}
                  href={b.href}
                  download={b.download || undefined}
                  target={b.external ? '_blank' : undefined}
                  rel={b.external ? 'noopener noreferrer' : undefined}
                >
                  {b.label} <span className="arrow" aria-hidden="true">{b.arrow}</span>
                </a>
              </Magnetic>
            </motion.div>
          ))}
        </motion.div>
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
