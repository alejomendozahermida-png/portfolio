import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { LangContext } from '../App';
import { BorderTrail, Spotlight, TextEffect } from './motion/primitives';
import SectionHead from './SectionHead';

const ICON_BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons';
const EASE = [0.16, 1, 0.3, 1];

const TOOLS = [
  { name: 'n8n', slug: 'n8n', color: '#EA4B71' },
  { name: 'Claude', slug: 'anthropic', color: '#D97757' },
  { name: 'OpenAI', slug: 'openai', color: '#ECEEE6' },
  { name: 'Hugging Face', slug: 'huggingface', color: '#FFD21E' },
  { name: 'Supabase', slug: 'supabase', color: '#3FCF8E' },
  { name: 'Vercel', slug: 'vercel', color: '#ECEEE6' },
  { name: 'Next.js', slug: 'nextdotjs', color: '#ECEEE6' },
  { name: 'React', slug: 'react', color: '#61DAFB' },
  { name: 'Python', slug: 'python', color: '#FFD43B' },
  { name: 'GitHub', slug: 'github', color: '#ECEEE6' },
  { name: 'Figma', slug: 'figma', color: '#F24E1E' },
  { name: 'Notion', slug: 'notion', color: '#ECEEE6' },
  { name: 'Google Sheets', slug: 'googlesheets', color: '#34A853' },
  { name: 'HubSpot', slug: 'hubspot', color: '#FF7A59' },
  { name: 'Google Ads', slug: 'googleads', color: '#4285F4' },
  { name: 'Meta Ads', slug: 'meta', color: '#0867DF' },
];

const grid = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const cell = {
  hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
};
const listItem = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
};

function Tool({ tool, hidden }) {
  return (
    <motion.div
      className="tool"
      style={{ '--tool-color': tool.color }}
      aria-hidden={hidden || undefined}
      whileHover={{ y: -6, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
    >
      <motion.span
        className="logo"
        style={{ WebkitMaskImage: `url(${ICON_BASE}/${tool.slug}.svg)`, maskImage: `url(${ICON_BASE}/${tool.slug}.svg)` }}
        whileHover={{ rotate: 12 }}
      />
      <span>{tool.name}</span>
    </motion.div>
  );
}

function SkillCell({ title, items }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div className="skill-cell" variants={cell} onHoverStart={() => setHovered(true)} onHoverEnd={() => setHovered(false)}>
      <Spotlight size={260} />
      {hovered && <BorderTrail size={70} transition={{ repeat: Infinity, duration: 4, ease: 'linear' }} />}
      <h4>{title}</h4>
      <motion.ul variants={grid}>
        {items.map((item) => <motion.li key={item} variants={listItem}>{item}</motion.li>)}
      </motion.ul>
    </motion.div>
  );
}

export default function Tools() {
  const { t, lang } = useContext(LangContext);
  const { tools, skills } = t;

  return (
    <section id="tools" className="section">
      <div className="wrap">
        <SectionHead label={tools.sectionLabel} aside={String(TOOLS.length)} />
        <TextEffect key={`${lang}-tools`} as="h2" per="word" preset="fade-in-blur" inView className="tools-title serif">
          {tools.sectionTitle}
        </TextEffect>
        <motion.p
          className="tools-sub"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          {tools.subtitle}
        </motion.p>
      </div>

      <motion.div
        className="marquee"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="marquee-track">
          {TOOLS.map((tool) => <Tool key={tool.slug} tool={tool} />)}
          {TOOLS.map((tool) => <Tool key={`${tool.slug}-dup`} tool={tool} hidden />)}
        </div>
      </motion.div>

      <div className="wrap">
        <motion.div className="skill-grid" variants={grid} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-10% 0px' }}>
          {skills.categories.map((cat) => <SkillCell key={cat.title} title={cat.title} items={cat.items} />)}
          <SkillCell title={skills.languagesTitle} items={skills.languages.map((l) => `${l.lang} · ${l.level}`)} />
        </motion.div>
      </div>
    </section>
  );
}
