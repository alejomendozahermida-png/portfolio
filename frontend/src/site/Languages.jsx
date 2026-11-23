import React, { useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LangContext } from '../App';

const EASE = [0.16, 1, 0.3, 1];
const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

// Mot d'accueil, puis au survol le nom officiel du niveau CECRL, dans la langue concernée.
const VOICE = {
  Français: { word: 'Bonjour', line: 'Maîtrise' },
  Español: { word: 'Hola', line: 'Maestría' },
  English: { word: 'Hello', line: 'Upper intermediate' },
};

function Language({ item, index }) {
  const [hovered, setHovered] = useState(false);
  const voice = VOICE[item.lang] || { word: item.lang, line: item.lang };
  const filled = CEFR.indexOf(item.level) + 1;

  return (
    <motion.div
      className="lang"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: EASE }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      tabIndex={0}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={`${item.lang} ${item.level}`}
    >
      <div className="lang-word serif" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={hovered ? 'line' : 'word'}
            className={hovered ? 'lang-line' : ''}
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {hovered ? voice.line : voice.word}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="lang-meta">
        <span>{item.lang}</span>
        <span className="lang-level">{item.level}</span>
      </div>

      <div className="cefr" aria-hidden="true">
        {CEFR.map((step, i) => (
          <div key={step} className="cefr-step">
            <motion.span
              className="cefr-bar"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: i < filled ? 1 : 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.12 + i * 0.08, ease: EASE }}
            />
            <span className={`cefr-label ${i === filled - 1 ? 'is-level' : ''}`}>{step}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Languages() {
  const { t } = useContext(LangContext);
  return (
    <div className="langs">
      <span className="eyebrow">{t.skills.languagesTitle}</span>
      <div className="langs-row">
        {t.skills.languages.map((item, i) => <Language key={item.lang} item={item} index={i} />)}
      </div>
    </div>
  );
}
