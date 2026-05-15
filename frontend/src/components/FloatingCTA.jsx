import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LangContext } from '../App';

export default function FloatingCTA() {
  const { lang } = useContext(LangContext);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          onClick={scrollTo}
          style={{
            position: 'fixed', bottom: '28px', right: '28px', zIndex: 90,
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '12px 22px',
            background: '#FF5E3A', color: '#fff',
            border: 'none', borderRadius: '100px',
            fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '13px',
            cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(255,94,58,0.35), 0 2px 8px rgba(0,0,0,0.3)',
            letterSpacing: '0.01em',
          }}
          whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(255,94,58,0.45)' }}
          whileTap={{ scale: 0.97 }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.7)', flexShrink: 0 }} />
          {lang === 'fr' ? 'Me contacter' : 'Get in touch'}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
