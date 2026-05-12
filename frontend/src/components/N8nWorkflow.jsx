import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, Image as ImageIcon, FileText, Send, CheckCircle2 } from 'lucide-react';

/* ——— Node configuration — positioned on a 720x300 viewBox grid ——— */
const NODES = [
  { id: 'trigger', x: 10,  y: 90,  label: 'Trigger',   sub: 'Schedule · 9AM',  color: '#10B981', Icon: Clock },
  { id: 'ai-text', x: 170, y: 30,  label: 'AI Writer', sub: 'Claude · Sonnet', color: '#8B5CF6', Icon: Sparkles },
  { id: 'image',   x: 170, y: 170, label: 'AI Image',  sub: 'GPT Image',       color: '#06B6D4', Icon: ImageIcon },
  { id: 'format',  x: 340, y: 90,  label: 'Format',    sub: 'Brand voice',     color: '#F59E0B', Icon: FileText },
  { id: 'publish', x: 500, y: 90,  label: 'Publish',   sub: 'LinkedIn · Blog', color: '#FF5E3A', Icon: Send },
];

/* ——— Connection paths (bezier curves between nodes) ——— */
const PATHS = [
  { id: 'p1', from: 'trigger', to: 'ai-text', d: 'M 135 105 C 170 105, 170 55, 205 45',   color: '#8B5CF6' },
  { id: 'p2', from: 'trigger', to: 'image',   d: 'M 135 120 C 170 120, 170 175, 205 185', color: '#06B6D4' },
  { id: 'p3', from: 'ai-text', to: 'format',  d: 'M 295 45 C 330 45, 330 105, 365 115',   color: '#F59E0B' },
  { id: 'p4', from: 'image',   to: 'format',  d: 'M 295 185 C 330 185, 330 125, 365 125', color: '#F59E0B' },
  { id: 'p5', from: 'format',  to: 'publish', d: 'M 455 120 C 480 120, 480 120, 505 120', color: '#FF5E3A' },
];

/* ——— Individual node ——— */
function Node({ node, active, delay }) {
  const { Icon, label, sub, color, x, y } = node;
  return (
    <foreignObject
      x={x}
      y={y}
      width="135"
      height="60"
      style={{ overflow: 'visible' }}
    >
      <motion.div
        data-testid={`workflow-node-${node.id}`}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          width: '125px',
          height: '50px',
          background: active
            ? `linear-gradient(135deg, ${color}30 0%, rgba(15,15,28,0.95) 80%)`
            : 'linear-gradient(135deg, rgba(30,30,45,0.95) 0%, rgba(15,15,28,0.95) 100%)',
          backdropFilter: 'blur(12px)',
          border: `1px solid ${active ? color : 'rgba(255,255,255,0.18)'}`,
          borderRadius: '10px',
          padding: '6px 10px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: active
            ? `0 0 24px ${color}66, 0 8px 24px rgba(0,0,0,0.5)`
            : '0 6px 20px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03) inset',
          transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
          position: 'relative',
        }}
      >
        {/* Left colored band */}
        <div
          style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: '3px',
            background: color,
            borderRadius: '10px 0 0 10px',
            boxShadow: active ? `0 0 12px ${color}` : 'none',
            transition: 'box-shadow 0.4s ease',
          }}
        />
        <div style={{
          width: '26px', height: '26px',
          borderRadius: '6px',
          background: `${color}22`,
          border: `1px solid ${color}44`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={13} color={color} strokeWidth={2.2} />
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '11px',
            fontWeight: 700,
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {label}
          </div>
          <div style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '8.5px',
            color: '#9891B0',
            letterSpacing: '0.02em',
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {sub}
          </div>
        </div>
        {/* Status dot */}
        <div
          style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: active ? color : 'rgba(255,255,255,0.12)',
            boxShadow: active ? `0 0 8px ${color}` : 'none',
            flexShrink: 0,
            transition: 'all 0.4s ease',
          }}
        />
      </motion.div>
    </foreignObject>
  );
}

/* ——— Animated travelling packet along a path ——— */
function PathPacket({ path, delay }) {
  return (
    <g>
      <circle r="3.5" fill={path.color} filter={`drop-shadow(0 0 4px ${path.color})`}>
        <animateMotion
          dur="3.5s"
          repeatCount="indefinite"
          begin={`${delay}s`}
          path={path.d}
        />
        <animate
          attributeName="opacity"
          values="0;1;1;0"
          keyTimes="0;0.1;0.9;1"
          dur="3.5s"
          repeatCount="indefinite"
          begin={`${delay}s`}
        />
      </circle>
    </g>
  );
}

/* ——— Output preview cards that float on the right ——— */
function OutputPreviews() {
  const items = [
    { kind: 'LinkedIn', tint: '#06B6D4', title: 'Why automation matters', tag: 'Post · 1.2k impressions' },
    { kind: 'Blog',     tint: '#8B5CF6', title: 'The B2B content playbook', tag: 'Article · 8 min read' },
    { kind: 'Visual',   tint: '#FF5E3A', title: 'Hero image generated', tag: 'Image · 1080×1080' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {items.map((it, i) => (
        <motion.div
          key={it.kind}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
          whileHover={{ x: -4, borderColor: `${it.tint}80` }}
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '12px',
            padding: '10px 13px',
            backdropFilter: 'blur(8px)',
            cursor: 'default',
            transition: 'border-color 0.3s ease, transform 0.3s ease',
          }}
        >
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            marginBottom: '4px',
          }}>
            <div style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: it.tint,
              boxShadow: `0 0 6px ${it.tint}`,
            }} />
            <span style={{
              fontFamily: 'Manrope, sans-serif',
              fontSize: '9px', fontWeight: 700,
              color: it.tint,
              letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>{it.kind}</span>
            <CheckCircle2 size={11} color={it.tint} style={{ marginLeft: 'auto' }} />
          </div>
          <div style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '12px',
            color: '#FFFFFF',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            marginBottom: '2px',
            lineHeight: 1.3,
          }}>{it.title}</div>
          <div style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '10px',
            color: '#9891B0',
          }}>{it.tag}</div>
        </motion.div>
      ))}
    </div>
  );
}

/* ——— Main interactive workflow visualization ——— */
export default function N8nWorkflow({ metrics = [] }) {
  // Active node cycles to simulate live execution
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % NODES.length);
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  const activeNodeId = NODES[activeIdx].id;

  // Pre-compute delays so packets don't all fire at once
  const packets = useMemo(() => PATHS.map((p, i) => ({ ...p, delay: i * 0.55 })), []);

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Canvas header — n8n-style toolbar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 14px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '12px',
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '20px', height: '20px',
            borderRadius: '5px',
            background: 'linear-gradient(135deg, #FF5E3A 0%, #ff8a6b 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 10px rgba(255,94,58,0.4)',
          }}>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: '11px', fontFamily: 'Outfit, sans-serif' }}>n8</span>
          </div>
          <span style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '11px', fontWeight: 600,
            color: '#FFFFFF',
          }}>content-pipeline.json</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            width: '7px', height: '7px', borderRadius: '50%',
            background: '#10B981',
            animation: 'live-pulse 1.5s ease-in-out infinite',
            boxShadow: '0 0 6px #10B981',
          }} />
          <span style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '10px', fontWeight: 600,
            color: '#10B981',
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>Live</span>
        </div>
      </div>

      {/* Two-column layout: workflow canvas + outputs */}
      <div className="n8n-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '16px',
        alignItems: 'stretch',
      }}>
        {/* Workflow SVG canvas */}
        <div
          data-testid="n8n-workflow-canvas"
          style={{
            position: 'relative',
            background: 'rgba(8,8,18,0.6)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '14px',
            padding: '12px',
            overflowX: 'auto',
            overflowY: 'hidden',
            minHeight: '280px',
          }}
        >
          {/* Grid background pattern */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            pointerEvents: 'none',
          }} />

          <svg
            viewBox="0 0 645 240"
            preserveAspectRatio="xMidYMid meet"
            style={{ width: '100%', minWidth: '560px', height: 'auto', display: 'block', overflow: 'visible' }}
          >
            {/* Connection paths */}
            {PATHS.map(path => (
              <path
                key={path.id}
                d={path.d}
                stroke={path.color}
                strokeOpacity="0.35"
                strokeWidth="1.4"
                fill="none"
                strokeDasharray="3 4"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="0;-14"
                  dur="1.5s"
                  repeatCount="indefinite"
                />
              </path>
            ))}

            {/* Animated packets */}
            {packets.map(p => (
              <PathPacket key={p.id} path={p} delay={p.delay} />
            ))}

            {/* Nodes */}
            {NODES.map((node, i) => (
              <Node
                key={node.id}
                node={node}
                active={node.id === activeNodeId}
                delay={i * 0.1}
              />
            ))}
          </svg>
        </div>

        {/* Right column: outputs + metrics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <OutputPreviews />

          {metrics.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '8px',
              marginTop: '4px',
            }}>
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.9 + i * 0.08 }}
                  data-testid={`workflow-metric-${i}`}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '10px',
                    padding: '10px 12px',
                  }}
                >
                  <div style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '18px',
                    fontWeight: 800,
                    color: '#FF5E3A',
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                    marginBottom: '3px',
                  }}>{m.value}</div>
                  <div style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '9.5px',
                    color: '#9891B0',
                    letterSpacing: '0.02em',
                    lineHeight: 1.3,
                  }}>{m.label}</div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes live-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.85); }
        }
        @media (min-width: 1024px) {
          .n8n-grid {
            grid-template-columns: 2fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
