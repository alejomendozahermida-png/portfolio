import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Target, Pen, Zap, Cpu } from 'lucide-react';
import { LangContext } from '../App';
import { WordReveal } from './Interactive';

const ICON_MAP = { TrendingUp, Target, Pen, Zap, Cpu };

const BADGE_VARIANTS = [
  { bg: '#FF5E3A', color: '#fff' },
  { bg: '#5865F2', color: '#fff' },
  { bg: '#1a9e5f', color: '#fff' },
  { bg: '#b07d10', color: '#fff' },
  { bg: '#0886a8', color: '#fff' },
  { bg: '#8344c5', color: '#fff' },
  { bg: '#2a2a2e', color: '#aeaeb2' },
  { bg: '#b52a2a', color: '#fff' },
];

/* ——— Skill descriptions ——— */
const SKILL_DESC = {
  // Marketing digital
  'landing pages':                 'Pages optimisées pour convertir le visiteur en lead ou client',
  'google ads / meta ads':         'Campagnes payantes avec suivi CTR, CPC, CPL et ROAS',
  'email marketing':               'Séquences automatisées et newsletters pour nurturing',
  'a/b testing':                   'Tests comparatifs pour optimiser messages et designs',
  'analyse de conversion':         'Identification des points de friction dans le funnel',
  // Product marketing
  'proposition de valeur':         'Formuler clairement ce que l\'offre apporte et pourquoi choisir',
  'compréhension utilisateur':     'Identifier les besoins, freins et motivations réelles',
  'positionnement':                'Définir la place unique de la marque dans l\'esprit du client',
  'go-to-market':                  'Stratégie de lancement : cible, canal, message, timing',
  'messages de conversion':        'Copywriting orienté action à chaque étape du funnel',
  // Brand & contenu
  'copywriting':                   'Textes persuasifs qui guident vers l\'action',
  'storytelling':                  'Construire un récit de marque mémorable et engageant',
  'ton de voix':                   'Personnalité verbale cohérente d\'une marque',
  'identité de marque':            'Valeurs, vision et territoire visuel d\'une marque',
  'social media':                  'Contenu natif adapté à chaque plateforme',
  // IA & automation
  'n8n · claude api · chatgpt':   'Construction de workflows d\'automatisation avec LLMs',
  'prompt engineering':            'Prompts précis pour des outputs fiables et reproductibles',
  'workflows marketing':           'Automatisation des tâches : leads, contenu, reporting',
  'automatisation de contenu':     'Pipeline IA pour générer, valider et publier à grande échelle',
  'apis & intégrations':           'Connexion d\'outils via webhooks, REST APIs et no-code',
};

function getDesc(label) {
  return SKILL_DESC[label.toLowerCase()] || null;
}

/* ——— Expandable drawer pill ——— */
function SkillBadge({ label, variantIndex }) {
  const [on, setOn] = useState(false);
  const v = BADGE_VARIANTS[variantIndex % BADGE_VARIANTS.length];
  const desc = getDesc(label);

  return (
    <span
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
      style={{
        display: 'inline-flex', alignItems: 'center',
        padding: '7px 16px',
        background: v.bg,
        borderRadius: '100px',
        overflow: 'hidden',
        cursor: 'default',
        userSelect: 'none',
        transition: 'box-shadow 0.25s ease',
        boxShadow: on ? `0 4px 20px rgba(0,0,0,0.35)` : 'none',
      }}
    >
      {/* Label — always visible */}
      <span style={{
        fontFamily: 'Manrope, sans-serif', fontSize: '13px', fontWeight: 600,
        color: v.color, letterSpacing: '0.01em', whiteSpace: 'nowrap', flexShrink: 0,
      }}>
        {label}
      </span>

      {/* Drawer — slides in from the right */}
      {desc && (
        <span style={{
          display: 'inline-flex', alignItems: 'center',
          maxWidth: on ? '260px' : '0px',
          opacity: on ? 1 : 0,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          transition: on
            ? 'max-width 0.42s cubic-bezier(0.34, 1.4, 0.64, 1), opacity 0.25s ease 0.05s'
            : 'max-width 0.32s cubic-bezier(0.4, 0, 1, 1), opacity 0.15s ease',
        }}>
          {/* Divider */}
          <span style={{
            display: 'inline-block',
            width: '1px', height: '13px',
            background: `color-mix(in srgb, ${v.color} 35%, transparent)`,
            margin: '0 10px', flexShrink: 0,
          }} />
          {/* Description */}
          <span style={{
            fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 400,
            color: v.color, opacity: 0.8, lineHeight: 1,
          }}>
            {desc}
          </span>
        </span>
      )}
    </span>
  );
}

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

export default function Skills() {
  const { t } = useContext(LangContext);
  const { skills } = t;
  const [active, setActive] = useState(0);
  const cat = skills.categories[active];

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">

        <motion.div {...fadeIn(0)} style={{ marginBottom: '56px' }}>
          <span className="section-label">{skills.sectionLabel}</span>
          <WordReveal text={skills.sectionTitle} className="section-heading" />
        </motion.div>

        {/* Tab bar */}
        <motion.div
          {...fadeIn(0.1)}
          style={{
            display: 'flex', gap: '2px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '12px', padding: '4px',
            marginBottom: '40px', flexWrap: 'wrap',
          }}
        >
          {skills.categories.map((c, i) => {
            const Icon = ICON_MAP[c.icon] || Cpu;
            const isActive = active === i;
            return (
              <button
                key={c.title}
                data-testid={`skill-category-${i}`}
                onClick={() => setActive(i)}
                style={{
                  flex: '1 1 auto',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: '7px', padding: '10px 20px',
                  borderRadius: '8px', border: 'none', cursor: 'pointer',
                  background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                  boxShadow: isActive ? 'inset 0 0 0 1px rgba(255,255,255,0.1)' : 'none',
                  transition: 'background 0.2s ease',
                  fontFamily: 'Outfit, sans-serif', fontSize: '13px', fontWeight: 700,
                  color: isActive ? '#f5f5f7' : '#3a3a3c',
                  letterSpacing: '-0.01em', whiteSpace: 'nowrap',
                }}
              >
                <Icon size={14} strokeWidth={2.2} style={{ opacity: isActive ? 1 : 0.4, transition: 'opacity 0.2s ease' }} />
                {c.title}
              </button>
            );
          })}
        </motion.div>

        {/* Panel */}
        <div style={{
          minHeight: '240px',
          borderRadius: '16px',
          border: '1px solid rgba(255,255,255,0.07)',
          background: 'rgba(255,255,255,0.02)',
          padding: '40px', overflow: 'visible',
          position: 'relative',
        }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{
                  fontFamily: 'Outfit, sans-serif', fontWeight: 800,
                  fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                  color: '#f5f5f7', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '8px',
                }}>
                  {cat.title}
                </h3>
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', color: '#3a3a3c', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {cat.items.length} compétences
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {cat.items.map((item, ii) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: ii * 0.05, duration: 0.3, ease: 'easeOut' }}
                  >
                    <SkillBadge
                      label={item}
                      variantIndex={active * cat.items.length + ii}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot indicators */}
          <div style={{ display: 'flex', gap: '6px', marginTop: '32px' }}>
            {skills.categories.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  width: active === i ? '20px' : '6px', height: '6px',
                  borderRadius: '3px', border: 'none',
                  background: active === i ? '#f5f5f7' : 'rgba(255,255,255,0.15)',
                  transition: 'all 0.3s ease', cursor: 'pointer', padding: 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* Languages */}
        <motion.div
          {...fadeIn(0.3)}
          style={{ marginTop: '40px' }}
        >
          <span className="section-label" style={{ marginBottom: '20px', display: 'block' }}>
            {skills.languagesTitle}
          </span>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }} className="lang-grid">
            {skills.languages.map(({ lang, level }, i) => {
              const LEVEL_MAP = { C2: 5, C1: 4, B2: 3, B1: 2, A2: 1 };
              const dots = LEVEL_MAP[level] || 3;
              const LANG_STYLE = {
                Français: { flag: '🇫🇷', bg: 'rgba(0,82,204,0.12)',  border: 'rgba(0,82,204,0.28)',  bar: '#4f8ef7' },
                Español:  { flag: '🇪🇸', bg: 'rgba(196,30,58,0.12)', border: 'rgba(196,30,58,0.28)', bar: '#f7607a' },
                English:  { flag: '🇬🇧', bg: 'rgba(0,120,76,0.12)',  border: 'rgba(0,120,76,0.28)',  bar: '#34d399' },
              };
              const s = LANG_STYLE[lang] || { flag: '🌐', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', bar: '#f5f5f7' };
              return (
                <motion.div
                  key={lang}
                  {...fadeIn(0.3 + i * 0.08)}
                  style={{
                    padding: '24px',
                    background: s.bg,
                    border: `1px solid ${s.border}`,
                    borderRadius: '12px',
                    display: 'flex', flexDirection: 'column', gap: '14px',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  }}
                  whileHover={{ boxShadow: `0 8px 32px ${s.bg}` }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '22px', lineHeight: 1 }}>{s.flag}</span>
                      <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '17px', color: '#f5f5f7', letterSpacing: '-0.02em' }}>
                        {lang}
                      </span>
                    </div>
                    <span style={{
                      fontFamily: 'Manrope, sans-serif', fontSize: '11px', fontWeight: 700,
                      color: s.bar, background: `${s.bg}`,
                      border: `1px solid ${s.border}`,
                      padding: '3px 9px', borderRadius: '100px', letterSpacing: '0.06em',
                    }}>
                      {level}
                    </span>
                  </div>

                  {/* Level bar */}
                  <div style={{ display: 'flex', gap: '5px' }}>
                    {[1,2,3,4,5].map(n => (
                      <div key={n} style={{
                        flex: 1, height: '3px', borderRadius: '2px',
                        background: n <= dots ? s.bar : 'rgba(255,255,255,0.08)',
                        transition: 'background 0.2s ease',
                      }} />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>

      <style>{`
        @media (max-width: 600px) {
          .lang-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
