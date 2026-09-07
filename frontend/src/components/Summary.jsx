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
  { num: '01', title: 'Ce que je suis', text: 'Un profil qui vient du terrain et qui construit. Trois ans en magasin avant d\'apprendre à automatiser, donc quelqu\'un qui comprend pourquoi un process existe avant de proposer de le remplacer.' },
  { num: '02', title: 'Ce que j\'apporte', text: 'Des choses livrées, pas des intentions : un pipeline de contenu automatisé de bout en bout, une offre B2B opérationnelle en moins de deux mois, un agent IA multi-tenant pour agences immobilières. Je construis vite et je mesure honnêtement.' },
  { num: '03', title: 'Ce que je cherche', text: 'Une alternance de deux ans où je serais le premier à structurer la donnée et l\'automatisation, plutôt que le vingtième à entretenir l\'existant. Opérations, supply chain, finance, ou une agence qui livre ce type de projets.' },
];

const POINTS_EN = [
  { num: '01', title: 'Who I am', text: 'A profile that comes from the field and builds. Three years on the shop floor before learning to automate, so someone who understands why a process exists before offering to replace it.' },
  { num: '02', title: 'What I bring', text: 'Things shipped, not intentions: an end-to-end automated content pipeline, a B2B offer operational in under two months, a multi-tenant AI agent for real estate agencies. I build fast and measure honestly.' },
  { num: '03', title: 'What I\'m looking for', text: 'A two-year work-study program where I\'d be the first to structure data and automation, rather than the twentieth to maintain what already exists. Operations, supply chain, finance, or an agency that delivers this kind of project.' },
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
