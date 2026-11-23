import React, { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { LangContext } from '../App';
import { SKILL_GROUPS } from './skillsMap';

const EASE = [0.16, 1, 0.3, 1];
const AUTO_INTERVAL_MS = 2600;

const SKILLS = SKILL_GROUPS.flatMap((g) => g.skills);

function useNodePositions(containerRef, deps) {
  const [layout, setLayout] = useState({ width: 0, height: 0, skills: {}, projects: {} });

  const measure = useCallback(() => {
    const box = containerRef.current;
    if (!box) return;
    const origin = box.getBoundingClientRect();
    const read = (selector, side) => {
      const out = {};
      box.querySelectorAll(selector).forEach((el) => {
        const r = el.getBoundingClientRect();
        out[el.dataset.id] = {
          x: (side === 'right' ? r.right : r.left) - origin.left,
          y: r.top + r.height / 2 - origin.top,
        };
      });
      return out;
    };
    setLayout({
      width: origin.width,
      height: origin.height,
      skills: read('[data-node="skill"] .sm-dot', 'right'),
      projects: read('[data-node="project"] .sm-dot', 'left'),
    });
  }, [containerRef]);

  useLayoutEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (containerRef.current) observer.observe(containerRef.current);
    document.fonts?.ready?.then(measure);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure, ...deps]);

  return [layout, measure];
}

function curve(a, b) {
  const mid = (a.x + b.x) / 2;
  return `M${a.x},${a.y} C${mid},${a.y} ${mid},${b.y} ${b.x},${b.y}`;
}

export default function SkillMap() {
  const { t, lang } = useContext(LangContext);
  const projects = t.projects.items;
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { margin: '-20% 0px' });
  const reduce = useReducedMotion();
  const [layout, measure] = useNodePositions(containerRef, [lang]);

  // Les nœuds glissent à l'entrée : on remesure une fois l'animation finie.
  useEffect(() => {
    if (!inView) return undefined;
    const timer = setTimeout(measure, 1300);
    return () => clearTimeout(timer);
  }, [inView, measure]);

  const [active, setActive] = useState(null); // { type: 'skill' | 'project', id }
  const [autoIndex, setAutoIndex] = useState(0);
  const userTookOver = useRef(false);

  // Tant que personne ne survole, la carte s'illumine toute seule, compétence après compétence.
  useEffect(() => {
    if (!inView || reduce || userTookOver.current) return undefined;
    const timer = setInterval(() => setAutoIndex((i) => (i + 1) % SKILLS.length), AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [inView, reduce]);

  const focus = active || (inView && !reduce && !userTookOver.current ? { type: 'skill', id: SKILLS[autoIndex].id } : null);

  const links = useMemo(
    () => SKILLS.flatMap((s) => s.projects.map((p) => ({ skill: s.id, project: p, key: `${s.id}->${p}` }))),
    []
  );

  const isLinkOn = (l) => focus && (focus.type === 'skill' ? l.skill === focus.id : l.project === focus.id);
  const litSkills = new Set(focus ? links.filter(isLinkOn).map((l) => l.skill) : []);
  const litProjects = new Set(focus ? links.filter(isLinkOn).map((l) => l.project) : []);

  const enter = (type, id) => {
    userTookOver.current = true;
    setActive({ type, id });
  };
  const leave = () => setActive(null);

  const goToProject = (id) => {
    document.getElementById(`project-${id}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const stateOf = (lit) => (focus ? (lit ? 'on' : 'off') : 'idle');
  const hint = lang === 'fr'
    ? 'Survolez ou touchez une compétence pour voir où je l’ai utilisée, ou un projet pour voir ce qu’il a demandé.'
    : 'Hover or tap a skill to see where I used it, or a project to see what it took.';

  return (
    <div className="skillmap-wrap">
      <p className="sm-hint">{hint}</p>
      <div className="skillmap" ref={containerRef} onMouseLeave={leave}>
        <svg className="sm-links" width={layout.width} height={layout.height} aria-hidden="true">
          {links.map((l) => {
            const a = layout.skills[l.skill];
            const b = layout.projects[l.project];
            if (!a || !b) return null;
            const on = isLinkOn(l);
            const d = curve(a, b);
            return (
              <g key={l.key}>
                <motion.path
                  d={d}
                  className="sm-link"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: inView ? 1 : 0, opacity: focus ? (on ? 0 : 0.12) : 0.35 }}
                  transition={{ duration: 1.2, ease: EASE }}
                />
                {on && (
                  <motion.path
                    d={d}
                    className="sm-link-on"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        <div className="sm-col sm-skills">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.id}
              className="sm-group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: gi * 0.1, ease: EASE }}
            >
              <span className="eyebrow">{group.label[lang]}</span>
              {group.skills.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  data-node="skill"
                  className={`sm-node sm-skill is-${stateOf(litSkills.has(s.id))}`}
                  onMouseEnter={() => enter('skill', s.id)}
                  onFocus={() => enter('skill', s.id)}
                  onBlur={leave}
                  aria-label={`${s.label[lang]} : ${s.projects.map((p) => projects.find((x) => x.id === p)?.title).join(', ')}`}
                >
                  <span className="sm-label">{s.label[lang]}</span>
                  <span className="sm-dot" data-id={s.id} />
                </button>
              ))}
            </motion.div>
          ))}
        </div>

        <div className="sm-col sm-projects">
          {projects.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              data-node="project"
              className={`sm-node sm-project is-${stateOf(litProjects.has(p.id))}`}
              onMouseEnter={() => enter('project', p.id)}
              onFocus={() => enter('project', p.id)}
              onBlur={leave}
              onClick={() => goToProject(p.id)}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease: EASE }}
            >
              <span className="sm-dot" data-id={p.id} />
              <span className="sm-project-text">
                <span className="sm-project-title serif">{p.title}</span>
                <span className="sm-project-tag">{p.tag}</span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>
      <p className="sm-langs">
        <span className="eyebrow">{t.skills.languagesTitle}</span>
        {t.skills.languages.map((l) => `${l.lang} ${l.level}`).join(' · ')}
      </p>
    </div>
  );
}
