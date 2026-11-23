import React, { useContext, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { LangContext } from '../App';
import Pipeline from './Pipeline';

const MEDIA = {
  ghost: { type: 'browser', url: 'ghost-the-task.vercel.app', image: '/assets/ghost/ghost-fiche-workflow.jpeg' },
  ali: {
    type: 'phones',
    images: [
      '/assets/ali/ali-chat-assistant.png',
      '/assets/ali/ali-home-emotional-sanctuary.png',
      '/assets/ali/ali-progress-tracking.png',
    ],
  },
  wander: {
    type: 'phones',
    images: [
      '/assets/wander/wander-destination-detail.png',
      '/assets/wander/wander-home-discover.png',
      '/assets/wander/wander-final-three-results.png',
    ],
  },
  adiccion: {
    type: 'gallery',
    images: [
      { src: '/assets/adiccion/dia-de-muertos-clay-prototype.jpeg', ratio: 768 / 1374 },
      { src: '/assets/adiccion/dia-de-muertos-decorated-bottle.png', ratio: 1144 / 2048 },
      { src: '/assets/adiccion/summer-campaign-beach-product.png', ratio: 1649 / 2048 },
      { src: '/assets/adiccion/summer-product-on-shore.png', ratio: 1 },
    ],
  },
  automa: { type: 'browser', url: 'Automa · landing page', src: '/assets/automa/automa-landing-v2.html' },
  kivora: { type: 'browser', url: 'n8n · Kivora Support Triage', image: '/assets/kivora/kivora-workflow.png' },
  'content-engine': { type: 'pipeline' },
};

const FRAME_W = 1440;
const FRAME_H = 860;

function BrowserFrame({ url, children }) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true">
        <span className="dots"><i /><i /><i /></span>
        <span className="url">{url}</span>
      </div>
      <div className="browser-body">{children}</div>
    </div>
  );
}

function ScaledFrame({ src, title }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(0.6);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / FRAME_W));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative', width: '100%', aspectRatio: `${FRAME_W} / ${FRAME_H}`, overflow: 'hidden' }}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        tabIndex={-1}
        style={{ width: FRAME_W, height: FRAME_H, border: 0, transform: `scale(${scale})`, transformOrigin: '0 0', pointerEvents: 'none' }}
      />
    </div>
  );
}

function Media({ project }) {
  const media = MEDIA[project.id] || { type: 'type' };
  const alt = `${project.title} · ${project.subtitle}`;

  if (media.type === 'browser') {
    return (
      <div className="stage">
        <BrowserFrame url={media.url}>
          {media.src
            ? <ScaledFrame src={media.src} title={alt} />
            : <img src={media.image} alt={alt} loading="lazy" style={{ width: '100%', height: 'auto' }} />}
        </BrowserFrame>
      </div>
    );
  }
  if (media.type === 'pipeline') {
    return <Pipeline />;
  }
  if (media.type === 'phones') {
    return (
      <div className="stage stage-phones">
        {media.images.map((src, i) => (
          <div key={src} className={`phone ${i === 1 ? 'phone-mid' : ''} ${i === 2 ? 'hide-sm' : ''}`}>
            <div className="phone-screen">
              <img src={src} alt={i === 0 ? alt : ''} loading="lazy" />
            </div>
            <span className="phone-notch" aria-hidden="true" />
          </div>
        ))}
      </div>
    );
  }
  if (media.type === 'gallery') {
    return (
      <div className="stage">
        <div className="gallery">
          {media.images.map(({ src, ratio }, i) => (
            <img key={src} src={src} alt={i === 0 ? alt : ''} loading="lazy" style={{ flex: ratio, aspectRatio: ratio }} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="media-type">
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
