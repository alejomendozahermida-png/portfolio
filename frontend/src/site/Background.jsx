import React, { useContext, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LangContext } from '../App';
import { TextEffect } from './motion/primitives';
import SectionHead from './SectionHead';

const EASE = [0.16, 1, 0.3, 1];

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, x: -12, filter: 'blur(4px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: EASE } },
};

function Row({ item, index, labels }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <motion.div
      className={`row ${open ? 'is-open' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-6% 0px' }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: EASE }}
    >
      <button type="button" className="row-head" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}>
        <span className="r-year">{item.year}</span>
        <span className="r-title">
          {item.title}
          {item.current && <span className="r-now" aria-hidden="true" />}
        </span>
        <span className="r-org">{item.organization}</span>
        <motion.span className="r-plus" aria-hidden="true" animate={{ rotate: open ? 45 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>+</motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            className="r-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="r-body">
              <p className="r-desc">{item.description}</p>

              {item.missions && (
                <>
                  <span className="eyebrow">{labels.missions}</span>
                  <motion.ul className="r-missions" variants={listVariants} initial="hidden" animate="visible">
                    {item.missions.map((m) => (
                      <motion.li key={m} variants={itemVariants}>{m}</motion.li>
                    ))}
                  </motion.ul>
                </>
              )}

              {item.takeaway && (
                <motion.p className="r-insight" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, duration: 0.5, ease: EASE }}>
                  <span className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>{labels.takeaway}</span>
                  {item.takeaway}
                </motion.p>
              )}

              <motion.div className="r-tags" variants={listVariants} initial="hidden" animate="visible">
                {item.tags?.map((tag) => (
                  <motion.span key={tag} className="skill" variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }}>{tag}</motion.span>
                ))}
                <span className="r-loc">{item.location}</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Background() {
  const { t, lang } = useContext(LangContext);
  const { experience } = t;
  const jobs = experience.items.filter((i) => i.type === 'job');
  const education = experience.items.filter((i) => i.type !== 'job');
  const labels = {
    missions: lang === 'fr' ? "Ce que j'ai fait" : 'What I did',
    takeaway: t.projects.learningLabel,
  };

  const tracks = [
    { title: experience.jobsTitle, items: jobs },
    { title: experience.educationTitle, items: education },
  ];

  return (
    <section id="background" className="section">
      <div className="wrap">
        <SectionHead label={t.hero.backgroundLabel} />
        {tracks.map((track) => (
          <div className="track" key={track.title}>
            <div className="track-head">
              <TextEffect key={`${lang}-${track.title}`} as="h3" per="char" preset="fade-in-blur" speedReveal={1.6} inView className="serif">
                {track.title}
              </TextEffect>
              <span className="eyebrow">{String(track.items.length).padStart(2, '0')}</span>
            </div>
            {track.items.map((item, i) => (
              <Row key={`${item.year}-${item.title}`} item={item} index={i} labels={labels} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
