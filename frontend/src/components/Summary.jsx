import { useContext } from 'react';
import { motion } from 'framer-motion';
import { LangContext } from '../App';
import { WordReveal } from './Interactive';

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

const POINTS_FR = [
  { num: '01', title: 'Ce que je suis', text: 'Profil polyvalent marketing digital + technologies — capable de penser une stratégie, de la tester et d\'en mesurer l\'impact. À l\'aise aussi bien sur le fond (positionnement, messaging) que sur les outils (n8n, Claude API, Google Ads).' },
  { num: '02', title: 'Ce que j\'apporte', text: 'Des projets concrets livrés : une offre B2B opérationnelle en < 2 mois, un pipeline de contenu IA automatisé à 85%, un 1er prix en recommandation stratégique. Je produis vite, j\'itère, je mesure.' },
  { num: '03', title: 'Ce que je cherche', text: 'Une alternance à partir de septembre 2026 dans un environnement où marketing et technologies se croisent. Idéalement : product marketing, growth B2B, marketing digital ou IA appliquée au marketing.' },
];

const POINTS_EN = [
  { num: '01', title: 'Who I am', text: 'Versatile profile across digital marketing & technology — able to shape a strategy, test it and measure its impact. Comfortable with both substance (positioning, messaging) and tools (n8n, Claude API, Google Ads).' },
  { num: '02', title: 'What I bring', text: 'Delivered concrete projects: a B2B offer operational in < 2 months, an AI content pipeline automated at 85%, a 1st prize in strategic recommendation. I ship fast, iterate, measure.' },
  { num: '03', title: 'What I\'m looking for', text: 'A work-study program from September 2026 where marketing and technology intersect. Ideally: product marketing, B2B growth, digital marketing, or AI applied to marketing.' },
];

export default function Summary() {
  const { lang } = useContext(LangContext);
  const points = lang === 'fr' ? POINTS_FR : POINTS_EN;
  const label = lang === 'fr' ? 'En résumé' : 'In short';
  const heading = lang === 'fr' ? 'Pourquoi me contacter ?' : 'Why reach out?';

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">

        <motion.div {...fadeIn(0)} style={{ marginBottom: '64px' }}>
          <span className="section-label">{label}</span>
          <WordReveal text={heading} className="section-heading" style={{ maxWidth: '560px' }} />
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {points.map((p, i) => (
            <motion.div
              key={p.num}
              {...fadeIn(i * 0.1)}
              style={{
                display: 'grid',
                gridTemplateColumns: '48px 200px 1fr',
                gap: '40px',
                alignItems: 'start',
                padding: '32px 28px',
                background: 'rgba(255,255,255,0.02)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.04)',
                borderRadius: '14px',
                transition: 'border-color 0.25s ease, background 0.25s ease',
              }}
              className="summary-row"
              whileHover={{
                background: 'rgba(255,255,255,0.035)',
                borderColor: 'rgba(255,255,255,0.08)',
                transition: { duration: 0.2 },
              }}
            >
              <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '11px', fontWeight: 400, color: '#3a3a3c', paddingTop: '4px' }}>
                {p.num}
              </span>
              <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#f5f5f7', letterSpacing: '-0.02em', lineHeight: 1.2, paddingTop: '2px' }}>
                {p.title}
              </h3>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: '#86868b', lineHeight: 1.85 }}>
                {p.text}
              </p>
            </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .summary-row { grid-template-columns: 40px 1fr !important; gap: 16px !important; }
          .summary-row p { grid-column: 2 !important; }
        }
      `}</style>
    </div>
  );
}
