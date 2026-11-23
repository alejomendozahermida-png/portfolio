import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LangContext } from '../App';

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-8% 0px' },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
};

export default function Background() {
  const { t, lang } = useContext(LangContext);
  const { experience, skills } = t;

  return (
    <section id="background" className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{t.hero.backgroundLabel}</span>
        </div>

        <div className="bg-grid">
          <div>
            {experience.items.map((item) => (
              <motion.div className="xp" key={`${item.year}-${item.title}`} {...reveal}>
                <span className="year">{item.year}</span>
                <div>
                  <h4>
                    {item.title}
                    {(item.current || item.upcoming) && (
                      <span className="now">{item.upcoming ? (lang === 'fr' ? 'à venir' : 'upcoming') : (lang === 'fr' ? 'en cours' : 'now')}</span>
                    )}
                  </h4>
                  <div className="org">{item.organization} · {item.location}</div>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div>
            <span className="eyebrow">{skills.sectionTitle}</span>
            <div style={{ marginTop: 8 }}>
              {skills.categories.map((cat) => (
                <motion.div className="skillcat" key={cat.title} {...reveal}>
                  <h5>{cat.title}</h5>
                  <p>{cat.items.join(' · ')}</p>
                </motion.div>
              ))}
              <motion.div className="skillcat" {...reveal}>
                <h5>{skills.languagesTitle}</h5>
                <p>{skills.languages.map((l) => `${l.lang} ${l.level}`).join(' · ')}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
