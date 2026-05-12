import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LangContext } from '../App';

/* ——— Tools list — logos loaded from jsdelivr simple-icons CDN ———
   We use CSS mask to colorize each monochrome SVG with its brand color. */
const TOOLS = [
  { name: 'n8n',          slug: 'n8n',              color: '#EA4B71' },
  { name: 'Claude',       slug: 'anthropic',        color: '#D97757' },
  { name: 'OpenAI',       slug: 'openai',           color: '#FFFFFF' },
  { name: 'Google Ads',   slug: 'googleads',        color: '#4285F4' },
  { name: 'Meta Ads',     slug: 'meta',             color: '#0867DF' },
  { name: 'Figma',        slug: 'figma',            color: '#F24E1E' },
  { name: 'Notion',       slug: 'notion',           color: '#FFFFFF' },
  { name: 'LinkedIn',     slug: 'linkedin',         color: '#0A66C2' },
  { name: 'Canva',        slug: 'canva',            color: '#00C4CC' },
  { name: 'HubSpot',      slug: 'hubspot',          color: '#FF7A59' },
  { name: 'Mailchimp',    slug: 'mailchimp',        color: '#FFE01B' },
  { name: 'Google Analytics', slug: 'googleanalytics', color: '#E37400' },
  { name: 'Slack',        slug: 'slack',            color: '#4A154B' },
  { name: 'Webflow',      slug: 'webflow',          color: '#146EF5' },
];

const SVG_BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons';

function ToolCard({ tool }) {
  const [hovered, setHovered] = React.useState(false);
  const glowColor = tool.color;
  const maskUrl = `url(${SVG_BASE}/${tool.slug}.svg)`;

  return (
    <div
      data-testid={`tool-${tool.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flexShrink: 0,
        width: '140px',
        height: '140px',
        marginRight: '20px',
        background: 'rgba(255,255,255,0.03)',
        border: `1px solid ${hovered ? `${glowColor}55` : 'rgba(255,255,255,0.08)'}`,
        borderRadius: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '14px',
        backdropFilter: 'blur(10px)',
        boxShadow: hovered ? `0 12px 40px ${glowColor}25, 0 0 0 1px ${glowColor}30` : '0 8px 24px rgba(0,0,0,0.3)',
        transition: 'border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1)',
        transform: hovered ? 'translateY(-6px) scale(1.04)' : 'translateY(0) scale(1)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Radial glow on hover */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at center, ${glowColor}18 0%, transparent 65%)`,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.4s ease',
          pointerEvents: 'none',
        }}
      />

      {/* Logo — colorized via CSS mask */}
      <div
        aria-label={tool.name}
        role="img"
        style={{
          width: '46px',
          height: '46px',
          backgroundColor: hovered ? glowColor : '#A39EBD',
          WebkitMaskImage: maskUrl,
          maskImage: maskUrl,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          transition: 'background-color 0.35s ease',
          position: 'relative',
          zIndex: 1,
        }}
      />

      {/* Name */}
      <span
        style={{
          fontFamily: 'Manrope, sans-serif',
          fontSize: '12px',
          fontWeight: 600,
          color: hovered ? '#FFFFFF' : '#A39EBD',
          letterSpacing: '0.01em',
          transition: 'color 0.35s ease',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {tool.name}
      </span>
    </div>
  );
}

export default function ToolsCarousel() {
  const { t } = useContext(LangContext);
  const { tools } = t;

  // Duplicate the list so the marquee can loop seamlessly
  const loop = [...TOOLS, ...TOOLS];
  const itemWidth = 160; // 140 card + 20 margin
  const trackWidth = TOOLS.length * itemWidth;

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ marginBottom: '48px', maxWidth: '720px' }}
        >
          <span className="section-label">{tools.sectionLabel}</span>
          <h2 className="section-heading" style={{ marginBottom: '18px' }}>
            {tools.sectionTitle}
          </h2>
          <p className="section-sub">{tools.subtitle}</p>
        </motion.div>
      </div>

      {/* Marquee — full-bleed for visual impact */}
      <div
        data-testid="tools-carousel"
        style={{
          position: 'relative',
          overflow: 'hidden',
          maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        }}
      >
        <motion.div
          animate={{ x: [0, -trackWidth] }}
          transition={{
            duration: 40,
            ease: 'linear',
            repeat: Infinity,
          }}
          style={{
            display: 'flex',
            width: 'max-content',
            paddingLeft: '24px',
            paddingTop: '8px',
            paddingBottom: '8px',
          }}
          // Pause animation on hover for accessibility/exploration
          whileHover={{ animationPlayState: 'paused' }}
        >
          {loop.map((tool, i) => (
            <ToolCard key={`${tool.slug}-${i}`} tool={tool} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
