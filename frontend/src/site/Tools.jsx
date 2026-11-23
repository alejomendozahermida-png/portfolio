import React, { useContext } from 'react';
import { LangContext } from '../App';

const ICON_BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons';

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

function Tool({ tool, hidden }) {
  return (
    <div className="tool" style={{ '--tool-color': tool.color }} aria-hidden={hidden || undefined}>
      <span
        className="logo"
        style={{ WebkitMaskImage: `url(${ICON_BASE}/${tool.slug}.svg)`, maskImage: `url(${ICON_BASE}/${tool.slug}.svg)` }}
      />
      <span>{tool.name}</span>
    </div>
  );
}

export default function Tools() {
  const { t } = useContext(LangContext);
  const { tools, skills } = t;

  return (
    <section id="tools" className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{tools.sectionLabel}</span>
          <span className="eyebrow">{TOOLS.length}</span>
        </div>
        <h2 className="tools-title serif">{tools.sectionTitle}</h2>
        <p className="tools-sub">{tools.subtitle}</p>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {TOOLS.map((tool) => <Tool key={tool.slug} tool={tool} />)}
          {TOOLS.map((tool) => <Tool key={`${tool.slug}-dup`} tool={tool} hidden />)}
        </div>
      </div>

      <div className="wrap">
        <div className="skill-grid">
          {skills.categories.map((cat) => (
            <div className="skill-cell" key={cat.title}>
              <h4>{cat.title}</h4>
              <ul>{cat.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
          <div className="skill-cell">
            <h4>{skills.languagesTitle}</h4>
            <ul>{skills.languages.map((l) => <li key={l.lang}>{l.lang} · {l.level}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
