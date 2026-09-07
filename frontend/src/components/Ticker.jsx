import { motion } from 'framer-motion';
import { useContext } from 'react';
import { LangContext } from '../App';

const ITEMS_FR = [
  'Automatisation',
  'IA appliquée',
  'n8n',
  'Claude API',
  'Agents IA',
  'Prompt engineering',
  'Données & reporting',
  'Terrain retail',
  'Paris, Île-de-France',
  'Alternance 2 ans',
  'Español · Français · English',
];

const ITEMS_EN = [
  'Automation',
  'Applied AI',
  'n8n',
  'Claude API',
  'AI agents',
  'Prompt engineering',
  'Data & reporting',
  'Retail field experience',
  'Paris, Île-de-France',
  '2-year work-study',
  'Spanish · French · English',
];

function TickerTrack({ items }) {
  const doubled = [...items, ...items];
  const w = items.length * 220;

  return (
    <div style={{ overflow: 'hidden', width: '100%' }}>
      <motion.div
        animate={{ x: [0, -w] }}
        transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
        style={{ display: 'flex', width: 'max-content' }}
      >
        {doubled.map((item, i) => (
          <div key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: '16px',
            padding: '0 28px', whiteSpace: 'nowrap',
            fontFamily: 'Manrope, sans-serif',
            fontSize: '12px', fontWeight: 500,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            color: '#48484a',
          }}>
            {item}
            <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'rgba(255,255,255,0.18)', flexShrink: 0 }} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Ticker() {
  const { lang } = useContext(LangContext);
  const items = lang === 'fr' ? ITEMS_FR : ITEMS_EN;

  return (
    <div style={{
      position: 'relative', zIndex: 10,
      padding: '18px 0',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      overflow: 'hidden',
      maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
    }}>
      <TickerTrack items={items} />
    </div>
  );
}
