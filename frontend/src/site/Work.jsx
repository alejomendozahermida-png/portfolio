import React, { useContext, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { LangContext } from '../App';

const MEDIA = {
  ghost: { type: 'wide', images: ['/assets/ghost/ghost-fiche-workflow.jpeg'] },
  ali: {
    type: 'row',
    images: [
      '/assets/ali/ali-home-emotional-sanctuary.png',
      '/assets/ali/ali-chat-assistant.png',
      '/assets/ali/ali-progress-tracking.png',
    ],
  },
  wander: {
    type: 'row',
    images: [
      '/assets/wander/wander-home-discover.png',
      '/assets/wander/wander-destination-detail.png',
      '/assets/wander/wander-final-three-results.png',
    ],
  },
  'adiccion-ddm': {
    type: 'duo',
    images: ['/assets/adiccion/dia-de-muertos-clay-prototype.jpeg', '/assets/adiccion/dia-de-muertos-decorated-bottle.png'],
  },
  'adiccion-summer': {
    type: 'duo',
    images: ['/assets/adiccion/summer-campaign-beach-product.png', '/assets/adiccion/summer-product-on-shore.png'],
  },
  automa: { type: 'frame', src: '/assets/automa/automa-landing-v2.html' },
};

function Media({ project }) {
  const media = MEDIA[project.id] || { type: 'type' };
  const alt = `${project.title} · ${project.subtitle}`;

  if (media.type === 'wide') {
    return <div className="media-inner media-wide"><img src={media.images[0]} alt={alt} loading="lazy" /></div>;
  }
  if (media.type === 'row') {
    return (
      <div className="media-inner media-row">
        {media.images.map((src, i) => <img key={src} src={src} alt={i === 0 ? alt : ''} loading="lazy" />)}
      </div>
    );
  }
  if (media.type === 'duo') {
    return (
      <div className="media-inner media-duo">
        {media.images.map((src, i) => <img key={src} src={src} alt={i === 0 ? alt : ''} loading="lazy" />)}
      </div>
    );
  }
  if (media.type === 'frame') {
    return (
      <div className="media-inner">
        <iframe className="media-frame" src={media.src} title={alt} loading="lazy" tabIndex={-1} />
      </div>
    );
  }
  return (
    <div className="media-inner media-type">
      <div>
        <div className="big serif">{project.title}</div>
        <div className="sub">{project.tag}</div>
      </div>
    </div>
  );
}

function Project({ project, index, total, labels }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] });
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.9, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 28]);

  return (
    <article className="project" ref={ref} aria-labelledby={`p-${project.id}`}>
      <motion.div className="media" style={{ scale, borderRadius: radius }}>
        <Media project={project} />
      </motion.div>

      <motion.div
        className="project-body"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <span className="eyebrow">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          <h3 id={`p-${project.id}`} className="project-title serif" style={{ marginTop: 16 }}>{project.title}</h3>
          <p className="project-sub">{project.subtitle}</p>
          <div className="project-tags">
            <span className="chip">{project.tag}</span>
            {project.status && <span className="chip">{project.status}</span>}
          </div>
        </div>

        <div>
          <p className="project-desc">{project.description}</p>

          {project.metrics && (
            <div className="metrics">
              {project.metrics.map((m) => (
                <div className="metric" key={m.label}>
                  <div className="v">{m.value}</div>
                  <div className="l">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {project.highlights && (
            <ul className="highlights">
              {project.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          )}

          <div className="skills-row" aria-label={labels.skills}>
            {project.skills.map((s) => <span className="skill" key={s}>{s}</span>)}
          </div>

          <details className="learning">
            <summary>{labels.learning}<span className="plus" aria-hidden="true">+</span></summary>
            <p>{project.learning}</p>
          </details>

          {project.links && (
            <div className="links">
              {project.links.map((l) => (
                <a key={l.href} className="btn" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label} <span className="arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </article>
  );
}

export default function Work() {
  const { t } = useContext(LangContext);
  const items = t.projects.items;
  const labels = { skills: t.projects.skillsLabel, learning: t.projects.learningLabel };

  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{t.hero.workLabel}</span>
          <span className="eyebrow">{items.length}</span>
        </div>
        {items.map((project, i) => (
          <Project key={project.id} project={project} index={i} total={items.length} labels={labels} />
        ))}
      </div>
    </section>
  );
}
