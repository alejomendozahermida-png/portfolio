import React, { useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { AnimatedNumber, Magnetic, Spotlight, TextEffect, Tilt, useOnceInView } from './motion/primitives';
import SectionHead from './SectionHead';
import { LangContext } from '../App';
import Pipeline from './Pipeline';

const MEDIA = {
  ghost: { type: 'browser', url: 'ghost-the-task.vercel.app', image: '/assets/ghost/ghost-fiche-workflow.jpeg' },
  ali: {
    type: 'phones',
    images: [
      '/assets/ali/ali-chat-assistant.webp',
      '/assets/ali/ali-home-emotional-sanctuary.webp',
      '/assets/ali/ali-progress-tracking.webp',
    ],
  },
  wander: {
    type: 'phones',
    images: [
      '/assets/wander/wander-destination-detail.webp',
      '/assets/wander/wander-home-discover.webp',
      '/assets/wander/wander-final-three-results.webp',
    ],
  },
  automa: { type: 'browser', url: 'Automa · landing page', src: '/assets/automa/automa-landing-v2.html' },
  kivora: { type: 'browser', url: 'n8n · Kivora Support Triage', image: '/assets/kivora/kivora-workflow.png' },
  'content-engine': { type: 'pipeline' },
};

const EASE = [0.16, 1, 0.3, 1];
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const pop = { hidden: { opacity: 0, y: 10, scale: 0.92 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE } } };
const slide = { hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } } };

function Metric({ metric }) {
  const [ref, inView] = useOnceInView('-10% 0px');
  const match = String(metric.value).match(/^(\D*)(\d+)(.*)$/);
  return (
    <motion.div className="metric" ref={ref} variants={pop}>
      <div className="v">
        {match ? (
          <>
            {match[1]}
            <AnimatedNumber value={inView ? Number(match[2]) : 0} springOptions={{ stiffness: 60, damping: 20 }} />
            {match[3]}
          </>
        ) : metric.value}
      </div>
      <div className="l">{metric.label}</div>
    </motion.div>
  );
}

function Learning({ label, text }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="learning">
      <button type="button" className="learning-toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {label}
        <motion.span className="plus" aria-hidden="true" animate={{ rotate: open ? 45 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>+</motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="learning"
            style={{ overflow: 'hidden' }}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <TextEffect per="word" preset="blur" speedReveal={3} as="p">{text}</TextEffect>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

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
        <Spotlight size={380} />
        <Tilt className="tilt-browser" rotationFactor={3} springOptions={{ stiffness: 160, damping: 22 }}>
          <BrowserFrame url={media.url}>
            {media.src
              ? <ScaledFrame src={media.src} title={alt} />
              : <img src={media.image} alt={alt} loading="lazy" style={{ width: '100%', height: 'auto' }} />}
          </BrowserFrame>
        </Tilt>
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
          <motion.div
            key={src}
            className={`phone-slot ${i === 2 ? 'hide-sm' : ''}`}
            initial={{ opacity: 0, y: 60, rotate: (i - 1) * 6 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ type: 'spring', stiffness: 70, damping: 16, delay: 0.1 + i * 0.12 }}
          >
            <Tilt rotationFactor={8} springOptions={{ stiffness: 200, damping: 20 }}>
              <div className={`phone phone-float d${i} ${i === 1 ? 'phone-mid' : ''}`}>
                <div className="phone-screen">
                  <img src={src} alt={i === 0 ? alt : ''} loading="lazy" />
                </div>
                <span className="phone-notch" aria-hidden="true" />
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    );
  }
  if (media.type === 'gallery') {
    return (
      <div className="stage">
        <div className="gallery">
          {media.images.map(({ src, ratio }, i) => (
            <motion.img
              key={src}
              src={src}
              alt={i === 0 ? alt : ''}
              loading="lazy"
              style={{ flex: ratio, aspectRatio: ratio }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            />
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
    <article className="project" id={`project-${project.id}`} ref={ref} aria-labelledby={`p-${project.id}`}>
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
          <TextEffect key={`${project.id}-${project.title}`} as="h3" per="char" preset="fade-in-blur" speedReveal={1.4} inView className="project-title serif" style={{ marginTop: 16 }}>
            {project.title}
          </TextEffect>
          <p className="project-sub" id={`p-${project.id}`}>{project.subtitle}</p>
          <motion.div className="project-tags" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.span className="chip" variants={pop}>{project.tag}</motion.span>
            {project.status && <motion.span className="chip" variants={pop}>{project.status}</motion.span>}
          </motion.div>
        </div>

        <div>
          <p className="project-desc">{project.description}</p>

          {project.metrics && (
            <motion.div className="metrics" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-10% 0px' }}>
              {project.metrics.map((m) => <Metric key={m.label} metric={m} />)}
            </motion.div>
          )}

          {project.highlights && (
            <motion.ul className="highlights" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {project.highlights.map((h) => <motion.li key={h} variants={slide}>{h}</motion.li>)}
            </motion.ul>
          )}

          <motion.div className="skills-row" aria-label={labels.skills} variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {project.skills.map((s) => <motion.span className="skill" key={s} variants={pop} whileHover={{ y: -2 }}>{s}</motion.span>)}
          </motion.div>

          <Learning label={labels.learning} text={project.learning} />

          {project.links && (
            <div className="links">
              {project.links.map((l) => (
                <Magnetic key={l.href} intensity={0.35} range={110}>
                  <a className="btn" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                </Magnetic>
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
        <SectionHead label={t.hero.workLabel} aside={String(items.length).padStart(2, '0')} />
        {items.map((project, i) => (
          <Project key={project.id} project={project} index={i} total={items.length} labels={labels} />
        ))}
      </div>
    </section>
  );
}
