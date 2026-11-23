import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LangContext } from '../App';
import { TextEffect } from './motion/primitives';
import SectionHead from './SectionHead';
import SkillMap from './SkillMap';

const ICON_BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons';
const EASE = [0.16, 1, 0.3, 1];

const TOOLS = [
  { name: 'n8n', slug: 'n8n' },
  { name: 'Claude', slug: 'anthropic' },
  { name: 'OpenAI', slug: 'openai' },
  { name: 'Hugging Face', slug: 'huggingface' },
  { name: 'Supabase', slug: 'supabase' },
  { name: 'Vercel', slug: 'vercel' },
  { name: 'Next.js', slug: 'nextdotjs' },
  { name: 'React', slug: 'react' },
  { name: 'Python', slug: 'python' },
  { name: 'GitHub', slug: 'github' },
  { name: 'Figma', slug: 'figma' },
  { name: 'Notion', slug: 'notion' },
  { name: 'Google Sheets', slug: 'googlesheets' },
  { name: 'HubSpot', slug: 'hubspot' },
  { name: 'Google Ads', slug: 'googleads' },
  { name: 'Meta Ads', slug: 'meta' },
];


function Tool({ tool, hidden }) {
  return (
    <motion.div
      className="tool"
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


export default function Tools() {
  const { t, lang } = useContext(LangContext);
  const { tools } = t;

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
        <SkillMap />
      </div>
    </section>
  );
}
