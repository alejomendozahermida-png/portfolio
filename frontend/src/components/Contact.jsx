import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, ArrowRight } from 'lucide-react';
import { LangContext } from '../App';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Contact() {
  const { t } = useContext(LangContext);
  const { contact } = t;

  const contactItems = [
    { icon: <Mail size={18} />, label: contact.email, href: `mailto:${contact.email}`, color: '#FF5E3A' },
    { icon: <Phone size={18} />, label: contact.phone, href: `tel:+33765571338`, color: '#8B5CF6' },
    { icon: <MapPin size={18} />, label: contact.location, href: null, color: '#06B6D4' },
    { icon: <Linkedin size={18} />, label: `in/${contact.linkedin}`, href: `https://linkedin.com/in/${contact.linkedin}`, color: '#10B981' },
  ];

  return (
    <div className="section-pad" style={{ position: 'relative', zIndex: 10, paddingBottom: '80px' }}>
      {/* Background glow */}
      <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '600px', height: '400px', background: 'radial-gradient(ellipse at center, rgba(255,94,58,0.08), transparent 70%)', pointerEvents: 'none', filter: 'blur(40px)' }} />

      <div className="container-main">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{ marginBottom: '32px' }}
        >
          <span className="section-label">{contact.sectionLabel}</span>
        </motion.div>

        {/* Large title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          style={{ marginBottom: '48px' }}
        >
          <h2
            data-testid="contact-heading"
            style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(3rem, 9vw, 7rem)', color: '#FFFFFF', letterSpacing: '-0.05em', lineHeight: 0.9, marginBottom: '28px' }}
          >
            {contact.title}
          </h2>

          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: '#A39EBD', lineHeight: 1.8, maxWidth: '600px', marginBottom: '12px' }}>
            {contact.subtitle}
          </p>
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: '#6C6885', lineHeight: 1.8, maxWidth: '600px' }}>
            {contact.topics}
          </p>
        </motion.div>

        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ marginBottom: '48px' }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 22px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontSize: '13px', fontWeight: 600, color: '#10B981' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', display: 'inline-block', animation: 'pulse-green 2s ease-in-out infinite' }} />
            {contact.availability}
          </span>
        </motion.div>

        {/* Contact grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '36px' }}
          className="contact-grid"
        >
          {contactItems.map(({ icon, label, href, color }) => (
            <div
              key={label}
              data-testid={`contact-item-${label}`}
              style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                padding: '20px 24px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                transition: 'all 0.3s ease',
                cursor: href ? 'pointer' : 'default',
                textDecoration: 'none',
              }}
              as={href ? 'a' : 'div'}
              onClick={href ? () => window.open(href, href.startsWith('mailto') || href.startsWith('tel') ? '_self' : '_blank') : undefined}
              onMouseEnter={e => { if (href) { e.currentTarget.style.borderColor = `${color}30`; e.currentTarget.style.background = `${color}08`; }}}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
            >
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: `${color}15`, border: `1px solid ${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color }}>
                {icon}
              </div>
              <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#A39EBD', fontWeight: 500, wordBreak: 'break-word' }}>
                {label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}
        >
          <a
            data-testid="contact-email-cta"
            href={`mailto:${contact.email}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '16px 36px', background: '#FF5E3A', color: '#fff', border: 'none', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '15px', cursor: 'pointer', transition: 'all 0.25s ease', textDecoration: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#ff7358'; e.currentTarget.style.boxShadow = '0 0 40px rgba(255,94,58,0.4)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#FF5E3A'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            {contact.cta} <ArrowRight size={16} />
          </a>
          <a
            data-testid="contact-linkedin-cta"
            href={`https://linkedin.com/in/${contact.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '16px 36px', background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '100px', fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '15px', cursor: 'pointer', transition: 'all 0.25s ease', textDecoration: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <Linkedin size={16} /> {contact.linkedinCta}
          </a>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse-green {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
        @media (max-width: 640px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
