import React, { useContext, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, ArrowUpRight } from 'lucide-react';
import { LangContext } from '../App';

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay },
});

export default function Contact() {
  const { lang, t } = useContext(LangContext);
  const { contact } = t;

  const magnetRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 220, damping: 16 });
  const springY = useSpring(my, { stiffness: 220, damping: 16 });

  const onMagnetMove = (e) => {
    if (!magnetRef.current) return;
    const rect = magnetRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left - rect.width / 2) * 0.22);
    my.set((e.clientY - rect.top - rect.height / 2) * 0.22);
  };
  const onMagnetLeave = () => { mx.set(0); my.set(0); };

  const hook = lang === 'fr'
    ? ['Tu as un projet,', 'une idée,', 'une offre ?']
    : ['Got a project,', 'an idea,', 'an offer?'];

  const invite = lang === 'fr' ? 'Écris-moi.' : 'Let\'s talk.';

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10 }}>
      <div className="container-main">

        <motion.div {...fadeIn(0)} style={{ marginBottom: '72px' }}>
          <span className="section-label">{contact.sectionLabel}</span>
        </motion.div>

        <div className="contact-layout" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '72px', alignItems: 'start' }}>

          {/* ——— Left: hook copy ——— */}
          <div>
            {/* Animated hook lines */}
            <div style={{ marginBottom: '32px' }}>
              {hook.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
                  style={{
                    fontFamily: 'Outfit, sans-serif', fontWeight: 800,
                    fontSize: 'clamp(2.2rem, 6vw, 5rem)',
                    color: i < hook.length - 1 ? '#f5f5f7' : 'rgba(255,255,255,0.28)',
                    letterSpacing: '-0.045em', lineHeight: 1.05,
                  }}
                >
                  {line}
                </motion.div>
              ))}
            </div>

            {/* "Écris-moi" — accent */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 800,
                fontSize: 'clamp(2.2rem, 6vw, 5rem)',
                color: '#FF5E3A', letterSpacing: '-0.045em',
                lineHeight: 1.05, marginBottom: '40px',
              }}
            >
              {invite}
            </motion.div>

            {/* Context */}
            <motion.p {...fadeIn(0.5)} style={{
              fontFamily: 'Manrope, sans-serif', fontSize: '14px',
              color: '#86868b', lineHeight: 1.8, maxWidth: '380px', marginBottom: '20px',
            }}>
              {contact.subtitle}
            </motion.p>

            <motion.p {...fadeIn(0.56)} style={{
              fontFamily: 'Manrope, sans-serif', fontSize: '12px',
              color: '#3a3a3c', lineHeight: 1.75, maxWidth: '380px',
            }}>
              {contact.topics}
            </motion.p>

            {/* Availability + rhythm */}
            <motion.div {...fadeIn(0.64)} style={{ marginTop: '28px', display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                padding: '7px 14px',
                background: 'rgba(255,94,58,0.08)',
                border: '1px solid rgba(255,94,58,0.18)',
                borderRadius: '100px',
                fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 600,
                color: '#ff8a6b',
              }}>
                <span style={{
                  width: '6px', height: '6px', borderRadius: '50%',
                  background: '#FF5E3A', flexShrink: 0,
                  animation: 'badge-pulse 2s ease-in-out infinite',
                }} />
                {contact.availability}
              </span>

              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                padding: '7px 14px',
                background: 'rgba(129,140,248,0.08)',
                border: '1px solid rgba(129,140,248,0.2)',
                borderRadius: '100px',
                fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 600,
                color: '#a5b4fc',
              }}>
                {lang === 'fr' ? '3j entreprise · 2j université' : '3d company · 2d university'}
              </span>
            </motion.div>
          </div>

          {/* ——— Right: email + CTA ——— */}
          <div>

            {/* Email — large interactive */}
            <motion.a
              {...fadeIn(0.3)}
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-email-cta"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                gap: '12px',
                padding: '28px 24px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '14px',
                textDecoration: 'none',
                marginBottom: '12px',
                transition: 'background 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
                cursor: 'pointer',
              }}
              whileHover={{
                background: 'rgba(255,94,58,0.07)',
                borderColor: 'rgba(255,94,58,0.28)',
                y: -3,
              }}
            >
              <div>
                <div style={{
                  fontFamily: 'Manrope, sans-serif', fontSize: '10px', fontWeight: 600,
                  color: '#3a3a3c', letterSpacing: '0.1em', textTransform: 'uppercase',
                  marginBottom: '6px',
                }}>
                  Email
                </div>
                <div style={{
                  fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(13px, 1.8vw, 16px)',
                  fontWeight: 500, color: '#f5f5f7', wordBreak: 'break-all',
                }}>
                  {contact.email}
                </div>
              </div>
              <Mail size={20} color="#FF5E3A" strokeWidth={1.5} style={{ flexShrink: 0 }} />
            </motion.a>

            {/* Primary CTA — magnetic */}
            <motion.a
              ref={magnetRef}
              {...fadeIn(0.38)}
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '10px',
                padding: '18px 24px',
                background: '#FF5E3A', color: '#fff',
                borderRadius: '12px', width: '100%',
                fontFamily: 'Outfit, sans-serif', fontWeight: 800,
                fontSize: '16px', letterSpacing: '-0.01em',
                textDecoration: 'none',
                marginBottom: '32px',
                x: springX, y: springY,
              }}
              onMouseMove={onMagnetMove}
              onMouseLeave={onMagnetLeave}
              whileHover={{ scale: 1.025, transition: { type: 'spring', stiffness: 380, damping: 22 } }}
              whileTap={{ scale: 0.97 }}
            >
              {contact.cta}
              <ArrowUpRight size={18} strokeWidth={2.5} />
            </motion.a>

            {/* Secondary contacts */}
            <motion.div {...fadeIn(0.46)} style={{
              display: 'flex', flexWrap: 'wrap', gap: '0',
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}>
              {[
                { icon: Phone,    label: contact.phone,    href: 'tel:+33765571338', color: '#4ade80' },
                { icon: MapPin,   label: contact.location, href: null,               color: '#60a5fa' },
                { icon: Linkedin, label: 'LinkedIn',       href: `https://linkedin.com/in/${contact.linkedin}`, color: '#818cf8' },
              ].map(({ icon: Icon, label, href, color }, i) => (
                <a
                  key={i}
                  data-testid={`contact-item-${label}`}
                  href={href || undefined}
                  target={href && !href.startsWith('tel') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '7px',
                    padding: '14px 0',
                    paddingRight: '24px',
                    textDecoration: 'none',
                    cursor: href ? 'pointer' : 'default',
                    transition: 'opacity 0.2s ease',
                    opacity: 1,
                  }}
                  onMouseEnter={e => { if (href) e.currentTarget.style.opacity = '0.65'; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
                >
                  <Icon size={13} color={color} strokeWidth={1.8} style={{ flexShrink: 0 }} />
                  <span style={{
                    fontFamily: 'Manrope, sans-serif', fontSize: '12px',
                    color: '#86868b', fontWeight: 400,
                  }}>
                    {label}
                  </span>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes badge-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.75); }
        }
        @media (min-width: 900px) {
          .contact-layout { grid-template-columns: 1fr 1fr !important; gap: 80px !important; }
        }
      `}</style>
    </div>
  );
}
