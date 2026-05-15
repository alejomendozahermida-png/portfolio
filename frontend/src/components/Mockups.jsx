import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// --- Utilities ---

function shade(hex, pct) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex.trim());
  if (!m) return hex;
  const k = (100 + pct) / 100;
  const to = v => Math.max(0, Math.min(255, Math.round(v * k)));
  const [r, g, b] = [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
  return `#${to(r).toString(16).padStart(2, '0')}${to(g).toString(16).padStart(2, '0')}${to(b).toString(16).padStart(2, '0')}`;
}

// --- iPhone 15 Pro specs (logical px) ---
const IPHONE = {
  w: 393, h: 852,
  radius: 55, bezel: 13,
  island: { w: 126, h: 37, r: 20 },
  btnLeft: [
    { top: 78, h: 28 },
    { top: 132, h: 40 },
    { top: 190, h: 40 },
  ],
  btnRight: { top: 172, h: 68 },
};

const FRAME_COLOR = '#1c1c20';
const SCALE = 0.44;

/**
 * extraStyle: override styles on the outer motion.div (for external 3D positioning).
 */
export const IPhoneMockup = ({ screenshots, delay = 0, extraStyle = {} }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (screenshots.length <= 1) return;
    const t = setInterval(() => setActiveIdx(p => (p + 1) % screenshots.length), 3200);
    return () => clearInterval(t);
  }, [screenshots.length]);

  const outerW = IPHONE.w + IPHONE.bezel * 2;
  const outerH = IPHONE.h + IPHONE.bezel * 2;
  const outerR  = IPHONE.radius + IPHONE.bezel;
  const displayW = Math.round(outerW * SCALE);
  const displayH = Math.round(outerH * SCALE);

  const frameGrad = `linear-gradient(145deg,
    ${shade(FRAME_COLOR, 22)} 0%,
    ${shade(FRAME_COLOR, 10)} 25%,
    ${FRAME_COLOR} 55%,
    ${shade(FRAME_COLOR, -18)} 100%)`;

  return (
    <motion.div
      animate={{ y: [-9, 9, -9] }}
      transition={{ duration: 6 + delay * 0.5, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{
        display: 'inline-block', flexShrink: 0, position: 'relative',
        ...extraStyle,
      }}
    >
      {/* Ambient floor shadow */}
      <div style={{
        position: 'absolute',
        bottom: -16, left: '12%',
        width: displayW * 0.75, height: 28,
        background: 'radial-gradient(ellipse, rgba(0,0,0,0.4) 0%, transparent 70%)',
        filter: 'blur(16px)',
        pointerEvents: 'none',
      }} />

      {/* Scaled frame container */}
      <div style={{ width: displayW, height: displayH, position: 'relative' }}>
        <div style={{
          width: outerW, height: outerH,
          transform: `scale(${SCALE})`,
          transformOrigin: 'top left',
          borderRadius: outerR,
          background: frameGrad,
          padding: IPHONE.bezel,
          boxSizing: 'border-box',
          position: 'relative',
          boxShadow: `
            0 0 0 0.5px rgba(255,255,255,0.12),
            0 48px 96px rgba(0,0,0,0.75),
            0 24px 48px rgba(0,0,0,0.4),
            0 8px 16px rgba(0,0,0,0.25),
            inset 0 1px 0 rgba(255,255,255,0.14),
            inset 0 -1px 0 rgba(0,0,0,0.5)
          `,
        }}>
          {/* Screen */}
          <div style={{
            width: '100%', height: '100%',
            borderRadius: IPHONE.radius,
            overflow: 'hidden',
            background: '#000',
            position: 'relative',
            boxShadow: `
              inset 0 0 0 1px rgba(255,255,255,0.05),
              inset 0 16px 32px rgba(0,0,0,0.5),
              inset 0 -8px 16px rgba(0,0,0,0.3)
            `,
          }}>
            {screenshots.map((src, i) => (
              <img key={src} src={src} alt={`screen ${i + 1}`} style={{
                position: 'absolute', top: 0, left: 0,
                width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'top',
                opacity: i === activeIdx ? 1 : 0,
                transition: 'opacity 0.85s cubic-bezier(0.4,0,0.2,1)',
              }} />
            ))}

            {/* Dynamic Island */}
            <div style={{
              position: 'absolute', top: 14, left: '50%',
              transform: 'translateX(-50%)',
              width: IPHONE.island.w, height: IPHONE.island.h,
              borderRadius: IPHONE.island.r,
              background: '#000',
              zIndex: 10,
              boxShadow: '0 2px 6px rgba(0,0,0,1)',
            }} />

            {/* Screen catch-light */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(152deg, rgba(255,255,255,0.065) 0%, transparent 40%)',
              pointerEvents: 'none', zIndex: 8, borderRadius: IPHONE.radius,
            }} />

            {/* Slide dots */}
            {screenshots.length > 1 && (
              <div style={{
                position: 'absolute', bottom: 14, left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex', gap: 6, zIndex: 12,
              }}>
                {screenshots.map((_, i) => (
                  <div key={i} style={{
                    width: i === activeIdx ? 20 : 5, height: 5,
                    background: i === activeIdx ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.22)',
                    borderRadius: 3,
                    transition: 'all 0.45s cubic-bezier(0.4,0,0.2,1)',
                    boxShadow: i === activeIdx ? '0 0 8px rgba(255,255,255,0.3)' : 'none',
                  }} />
                ))}
              </div>
            )}

            {/* Home indicator */}
            <div style={{
              position: 'absolute', bottom: 10, left: '50%',
              transform: 'translateX(-50%)',
              width: 134, height: 5, borderRadius: 3,
              background: 'linear-gradient(180deg, rgba(255,255,255,0.6), rgba(255,255,255,0.28))',
              zIndex: 11, pointerEvents: 'none',
            }} />
          </div>

          {/* Left buttons */}
          {IPHONE.btnLeft.map((b, i) => (
            <div key={i} style={{
              position: 'absolute', left: -4.5, top: b.top,
              width: 4, height: b.h,
              background: `linear-gradient(to right, ${shade(FRAME_COLOR, 20)}, ${shade(FRAME_COLOR, 8)})`,
              borderRadius: '2px 0 0 2px',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)',
            }} />
          ))}

          {/* Right power button */}
          <div style={{
            position: 'absolute', right: -4.5, top: IPHONE.btnRight.top,
            width: 4, height: IPHONE.btnRight.h,
            background: `linear-gradient(to left, ${shade(FRAME_COLOR, 20)}, ${shade(FRAME_COLOR, 8)})`,
            borderRadius: '0 2px 2px 0',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)',
          }} />
        </div>
      </div>
    </motion.div>
  );
};


// --- MacBook Pro Mockup (3D perspective 3/4 view) ---

export const LaptopMockup = () => {
  const SILVER   = '#b0b0b8';
  const SILVER_D = shade(SILVER, -12);
  const SILVER_L = shade(SILVER, 14);

  return (
    <motion.div
      animate={{ y: [-5, 5, -5] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        position: 'relative',
        width: '100%', maxWidth: 520,
        // Apple 3/4 product view
        transform: 'perspective(1100px) rotateX(-6deg) rotateY(-10deg)',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      {/* Floor shadow — offset for 3D angle */}
      <div style={{
        position: 'absolute', bottom: -18, left: '5%', right: '20%', height: 24,
        background: 'radial-gradient(ellipse, rgba(0,0,0,0.4) 0%, transparent 70%)',
        filter: 'blur(18px)', pointerEvents: 'none',
      }} />

      {/* === Lid === */}
      <div style={{
        background: `linear-gradient(155deg, ${SILVER_L} 0%, ${SILVER} 40%, ${SILVER_D} 100%)`,
        borderRadius: '12px 12px 0 0',
        padding: '10px 10px 0',
        boxSizing: 'border-box',
        border: `1px solid rgba(255,255,255,0.18)`,
        borderBottom: 'none',
        boxShadow: `
          0 -28px 70px rgba(0,0,0,0.6),
          0 -8px 24px rgba(0,0,0,0.3),
          inset 0 1px 0 rgba(255,255,255,0.45),
          inset 0 -1px 0 rgba(0,0,0,0.08)
        `,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Lid sheen */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(125deg, rgba(255,255,255,0.22) 0%, transparent 50%)',
          borderRadius: '12px 12px 0 0', pointerEvents: 'none',
        }} />

        {/* Webcam */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6, position: 'relative', zIndex: 2 }}>
          <div style={{
            width: 7, height: 7, borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, #2a2a30, #0a0a0e)',
            border: '1px solid rgba(0,0,0,0.35)',
            boxShadow: 'inset 0 0 4px rgba(0,150,255,0.12), 0 0 0 1px rgba(255,255,255,0.1)',
          }} />
        </div>

        {/* Black inner bezel */}
        <div style={{
          background: '#07070c',
          borderRadius: '6px 6px 0 0',
          overflow: 'hidden',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.04)',
        }}>
          {/* Browser chrome */}
          <div style={{
            background: 'rgba(16,16,24,0.98)',
            borderRadius: '6px 6px 0 0',
            padding: '7px 12px 6px',
            display: 'flex', alignItems: 'center', gap: 6,
            borderBottom: '1px solid rgba(255,255,255,0.05)',
          }}>
            {['#FF5F57','#FFBD2E','#28C940'].map(c => (
              <div key={c} style={{
                width: 9, height: 9, borderRadius: '50%', flexShrink: 0,
                background: c,
                boxShadow: `0 0 0 0.5px rgba(0,0,0,0.3), 0 1px 3px rgba(0,0,0,0.35)`,
              }} />
            ))}

            <div style={{ width: 120, height: 22, marginLeft: 8, background: 'rgba(255,255,255,0.07)', borderRadius: '6px 6px 0 0', display: 'flex', alignItems: 'center', padding: '0 10px', gap: 6 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'rgba(255,94,58,0.8)', flexShrink: 0 }} />
              <div style={{ flex: 1, height: 3, background: 'rgba(255,255,255,0.18)', borderRadius: 2 }} />
            </div>

            <div style={{ flex: 1, height: 22, background: 'rgba(255,255,255,0.05)', borderRadius: 6, marginLeft: 8, display: 'flex', alignItems: 'center', padding: '0 10px', gap: 6, border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.12)' }} />
              <div style={{ flex: 1, height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }} />
            </div>
          </div>

          {/* Viewport */}
          <div style={{ width: '100%', height: 270, overflow: 'hidden', position: 'relative', background: '#06060c' }}>
            <iframe
              src="/assets/automa/automa-landing-v2.html"
              title="Automa Landing Page"
              style={{
                width: 1100, height: 780,
                transform: 'scale(0.44)', transformOrigin: 'top left',
                border: 'none', pointerEvents: 'none',
              }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(155deg, rgba(255,255,255,0.025) 0%, transparent 50%)',
              pointerEvents: 'none',
            }} />
          </div>
        </div>
      </div>

      {/* === Hinge === */}
      <div style={{
        height: 4,
        background: `linear-gradient(to right, ${shade(SILVER, -22)}, ${SILVER_D} 30%, ${SILVER_D} 70%, ${shade(SILVER, -22)})`,
        borderLeft: `1px solid rgba(0,0,0,0.18)`,
        borderRight: `1px solid rgba(0,0,0,0.18)`,
      }} />

      {/* === Base === */}
      <div style={{
        background: `linear-gradient(175deg, ${SILVER} 0%, ${shade(SILVER, -8)} 55%, ${shade(SILVER, -18)} 100%)`,
        borderRadius: '0 0 10px 10px',
        border: `1px solid rgba(255,255,255,0.12)`,
        borderTop: 'none',
        boxShadow: `
          0 10px 40px rgba(0,0,0,0.5),
          0 3px 10px rgba(0,0,0,0.22),
          inset 0 1px 0 rgba(255,255,255,0.22),
          inset 0 -1px 0 rgba(0,0,0,0.14)
        `,
        padding: '8px 0 10px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.12) 0%, transparent 55%)',
          pointerEvents: 'none',
        }} />

        {/* Trackpad */}
        <div style={{
          width: 90, height: 13,
          background: `linear-gradient(158deg, ${shade(SILVER, -4)} 0%, ${shade(SILVER, -16)} 100%)`,
          borderRadius: 5,
          border: `0.5px solid rgba(0,0,0,0.2)`,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.14), 0 1px 4px rgba(0,0,0,0.22)`,
          position: 'relative', zIndex: 1,
        }} />

        {/* Speaker dots */}
        <div style={{ display: 'flex', gap: 2.5, position: 'relative', zIndex: 1 }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} style={{ width: 2, height: 2, borderRadius: '50%', background: 'rgba(0,0,0,0.2)' }} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
