import { motion } from 'framer-motion';
import { useContext } from 'react';
import { LangContext } from '../App';

const ITEMS_FR = [
  'Product Marketing',
  'IA & Automation',
  'Growth B2B',
  'Brand Strategy',
  'n8n · Claude API',
  'Paris, France',
  'M1 Marketing & Technologies Digitales',
  'Alternance · Sept. 2026',
  'Español · Français · English',
  'Landing pages · Google Ads · Email',
];

const ITEMS_EN = [
  'Product Marketing',
  'AI & Automation',
  'B2B Growth',
  'Brand Strategy',
  'n8n · Claude API',
  'Paris, France',
  'M1 Marketing & Digital Technologies',
  'Work-study · Sept. 2026',
  'Spanish · French · English',
  'Landing pages · Google Ads · Email',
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
