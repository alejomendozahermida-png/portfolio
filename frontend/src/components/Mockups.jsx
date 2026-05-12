import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const IPhoneMockup = ({ screenshots, delay = 0 }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (screenshots.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % screenshots.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [screenshots.length]);

  return (
    <motion.div
      animate={{ y: [-8, 8, -8] }}
      transition={{ duration: 6 + delay * 0.5, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{ display: 'inline-block', flexShrink: 0 }}
    >
      <div style={{
        width: '200px',
        height: '408px',
        background: 'linear-gradient(145deg, #2c2c40 0%, #1a1a2c 100%)',
        borderRadius: '44px',
        border: '7px solid rgba(255,255,255,0.07)',
        boxShadow: '0 50px 100px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 0 1px rgba(0,0,0,0.4)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Dynamic Island */}
        <div style={{
          position: 'absolute', top: '11px', left: '50%',
          transform: 'translateX(-50%)', width: '68px', height: '19px',
          background: '#000', borderRadius: '20px', zIndex: 20,
        }} />

        {/* Screen content */}
        <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '37px', position: 'relative' }}>
          {screenshots.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`screenshot ${i + 1}`}
              style={{
                position: 'absolute', top: 0, left: 0,
                width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'top',
                opacity: i === activeIdx ? 1 : 0,
                transition: 'opacity 0.6s ease',
              }}
            />
          ))}
        </div>

        {/* Dots */}
        <div style={{
          position: 'absolute', bottom: '8px', left: '50%',
          transform: 'translateX(-50%)', display: 'flex', gap: '4px', zIndex: 20,
        }}>
          {screenshots.map((_, i) => (
            <div key={i} style={{
              width: i === activeIdx ? '16px' : '4px', height: '4px',
              background: i === activeIdx ? '#FF5E3A' : 'rgba(255,255,255,0.25)',
              borderRadius: '2px', transition: 'all 0.35s ease',
            }} />
          ))}
        </div>

        {/* Side buttons */}
        {[80, 116, 168].map(top => (
          <div key={top} style={{ position: 'absolute', left: '-6px', top: `${top}px`, width: '3px', height: top === 168 ? 40 : 28, background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }} />
        ))}
        <div style={{ position: 'absolute', right: '-6px', top: '120px', width: '3px', height: '60px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }} />
      </div>
    </motion.div>
  );
};

export const LaptopMockup = () => {
  return (
    <motion.div
      animate={{ y: [-6, 6, -6] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      className="laptop-outer"
    >
      {/* Screen */}
      <div style={{
        background: 'linear-gradient(145deg, #252538 0%, #181828 100%)',
        borderRadius: '12px 12px 0 0',
        padding: '10px 10px 3px 10px',
        border: '2px solid rgba(255,255,255,0.08)',
        borderBottom: 'none',
        boxShadow: '0 -15px 50px rgba(0,0,0,0.5)',
      }}>
        {/* Browser chrome */}
        <div style={{
          background: 'rgba(0,0,0,0.3)',
          borderRadius: '6px',
          padding: '5px 10px',
          marginBottom: '5px',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
        }}>
          {['#FF5F57','#FFBD2E','#28C940'].map(c => (
            <div key={c} style={{ width: '8px', height: '8px', borderRadius: '50%', background: c, flexShrink: 0 }} />
          ))}
          <div style={{ flex: 1, height: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', marginLeft: '6px' }} />
        </div>

        {/* iFrame viewport */}
        <div style={{ width: '100%', height: '270px', overflow: 'hidden', borderRadius: '4px', position: 'relative', background: '#0a0a12' }}>
          <iframe
            src="/assets/automa/automa-landing-v2.html"
            title="Automa Landing Page"
            style={{
              width: '1100px',
              height: '780px',
              transform: 'scale(0.44)',
              transformOrigin: 'top left',
              border: 'none',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>

      {/* Hinge */}
      <div style={{ height: '5px', background: 'linear-gradient(to right, #181828, #252538, #181828)', border: '1px solid rgba(255,255,255,0.05)' }} />

      {/* Base */}
      <div style={{
        height: '16px',
        background: 'linear-gradient(145deg, #252538 0%, #181828 100%)',
        borderRadius: '0 0 8px 8px',
        border: '2px solid rgba(255,255,255,0.05)',
        borderTop: 'none',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
      }}>
        <div style={{ width: '70px', height: '7px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }} />
      </div>
    </motion.div>
  );
};
