import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CDN = 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons';

/* ——— Animated beam ——— */
function Beam({ d, color, duration, delay }) {
  const ref = useRef(null);
  const [len, setLen] = useState(400);
  useEffect(() => {
    if (ref.current) setLen(ref.current.getTotalLength() || 400);
  }, [d]);
  return (
    <motion.path
      ref={ref} d={d} stroke={color} strokeWidth={2}
      fill="none" strokeLinecap="round"
      strokeDasharray={`${len * 0.15} ${len * 0.85}`}
      animate={{ strokeDashoffset: [len, -len] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear', repeatDelay: 0.4 }}
    />
  );
}

/* ——— Logo node — circle + Simple Icons logo ——— */
function LogoNode({ cx, cy, r = 30, bg, border, glowColor, iconSlug, label, sublabel }) {
  const sz = Math.round(r * 0.88);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 10} fill={glowColor || bg} opacity={0.11} />
      <circle cx={cx} cy={cy} r={r} fill={bg} stroke={border} strokeWidth="1.5" />
      {iconSlug && (
        <image
          href={`${CDN}/${iconSlug}.svg`}
          x={cx - sz / 2} y={cy - sz / 2 - 2}
          width={sz} height={sz}
          style={{ filter: 'invert(1)', opacity: 0.85 }}
        />
      )}
      <text x={cx} y={cy + r + 15} textAnchor="middle"
        fontSize="9" fontFamily="Manrope, sans-serif" fontWeight="700"
        fill="rgba(255,255,255,0.72)" letterSpacing="0.05em"
      >{label}</text>
      {sublabel && (
        <text x={cx} y={cy + r + 26} textAnchor="middle"
          fontSize="7.5" fontFamily="Manrope, sans-serif" fontWeight="400"
          fill="rgba(255,255,255,0.3)" letterSpacing="0.04em"
        >{sublabel}</text>
      )}
    </g>
  );
}

/* ——— Input node — spark ——— */
function InputNode({ cx, cy, r = 30 }) {
  const s = r * 0.42;
  const i = r * 0.14;
  const spark = `M0,${-s} L${i},${-i} L${s},0 L${i},${i} L0,${s} L${-i},${i} L${-s},0 L${-i},${-i} Z`;
  return (
    <g transform={`translate(${cx},${cy})`}>
      <circle cx={0} cy={0} r={r + 10} fill="#FF5E3A" opacity={0.11} />
      <circle cx={0} cy={0} r={r} fill="#180d08" stroke="rgba(255,94,58,0.55)" strokeWidth="1.5" />
      <path d={spark} fill="#FF5E3A" opacity={0.88} />
      <text x={0} y={r + 15} textAnchor="middle"
        fontSize="9" fontFamily="Manrope, sans-serif" fontWeight="700"
        fill="#ff8a6b" letterSpacing="0.05em">THÈME</text>
      <text x={0} y={r + 26} textAnchor="middle"
        fontSize="7.5" fontFamily="Manrope, sans-serif" fontWeight="400"
        fill="rgba(255,255,255,0.3)" letterSpacing="0.04em">INPUT</text>
    </g>
  );
}

/* ——— Format/Validation node — checkmark ——— */
function FormatNode({ cx, cy, r = 30 }) {
  const cw = r * 0.38;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 10} fill="#6366f1" opacity={0.09} />
      <circle cx={cx} cy={cy} r={r} fill="#0e0f1e" stroke="rgba(99,102,241,0.45)" strokeWidth="1.5" />
      <path
        d={`M${cx - cw},${cy} L${cx - cw * 0.2},${cy + cw * 0.78} L${cx + cw},${cy - cw * 0.62}`}
        stroke="#818cf8" strokeWidth="2.8" fill="none"
        strokeLinecap="round" strokeLinejoin="round"
      />
      <text x={cx} y={cy + r + 15} textAnchor="middle"
        fontSize="9" fontFamily="Manrope, sans-serif" fontWeight="700"
        fill="rgba(255,255,255,0.72)" letterSpacing="0.05em">FORMAT</text>
      <text x={cx} y={cy + r + 26} textAnchor="middle"
        fontSize="7.5" fontFamily="Manrope, sans-serif" fontWeight="400"
        fill="rgba(255,255,255,0.3)" letterSpacing="0.04em">VALIDATION</text>
    </g>
  );
}

/* ——— Animated metric ——— */
function AnimatedMetric({ value }) {
  const ref = useRef(null);
  const started = useRef(false);
  const match = String(value).match(/^(\d+)(.*)$/);
  const num = match ? parseInt(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(num);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        setDisplay(0);
        const start = Date.now();
        const tick = () => {
          const p = Math.min((Date.now() - start) / 1400, 1);
          setDisplay(Math.round((1 - Math.pow(1 - p, 3)) * num));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [num]);
  return <span ref={ref}>{display}{suffix}</span>;
}

function MetricCard({ value, label }) {
  return (
    <div style={{ flex: '1 1 0', textAlign: 'center', padding: '8px 0' }}>
      <div style={{
        fontFamily: 'Outfit, sans-serif', fontWeight: 800,
        fontSize: 'clamp(2.8rem, 5vw, 4.2rem)',
        color: '#f5f5f7', letterSpacing: '-0.05em', lineHeight: 1,
        marginBottom: '8px',
      }}>
        <AnimatedMetric value={value} />
      </div>
      <div style={{
        fontFamily: 'Manrope, sans-serif', fontSize: '10px', fontWeight: 500,
        color: '#48484a', letterSpacing: '0.08em', textTransform: 'uppercase',
      }}>{label}</div>
    </div>
  );
}

/* ——— Main ——— */
export default function ContentPipeline({ metrics = [], compact = false }) {
  // ViewBox 820 × 315. Generous vertical spacing so labels never overlap.
  // Column X: input=55, n8n=215, middle=395, format=570, outputs=755
  // Row Y: top=80, center=157, bottom=234 (middle cols); out: 60/157/254

  const paths = {
    topicN8n:    'M85,157 L185,157',
    n8nClaude:   'M240,143 Q312,108 365,84',
    n8nGPT:      'M240,171 Q312,206 365,230',
    claudeFmt:   'M422,94 Q494,118 540,151',
    gptFmt:      'M422,220 Q494,196 540,163',
    fmtBlog:     'M600,145 Q682,95 728,64',
    fmtLinkedIn: 'M600,157 L728,157',
    fmtInsta:    'M600,169 Q682,219 728,250',
  };

  const beams = [
    { d: paths.topicN8n,    color: '#FF5E3A', dur: 1.4, delay: 0.0 },
    { d: paths.n8nClaude,   color: '#EA4B71', dur: 1.6, delay: 0.5 },
    { d: paths.n8nGPT,      color: '#EA4B71', dur: 1.6, delay: 0.8 },
    { d: paths.claudeFmt,   color: '#D97757', dur: 1.5, delay: 1.4 },
    { d: paths.gptFmt,      color: '#a5b4fc', dur: 1.5, delay: 1.6 },
    { d: paths.fmtBlog,     color: '#60a5fa', dur: 1.3, delay: 2.2 },
    { d: paths.fmtLinkedIn, color: '#60a5fa', dur: 1.3, delay: 2.3 },
    { d: paths.fmtInsta,    color: '#f472b6', dur: 1.3, delay: 2.4 },
  ];

  return (
    <div>
      <div style={{
        background: compact ? 'transparent' : 'rgba(255,255,255,0.02)',
        border: compact ? 'none' : '1px solid rgba(255,255,255,0.07)',
        borderRadius: compact ? 0 : '16px',
        overflow: 'hidden',
        marginBottom: compact ? 0 : '16px',
      }}>
        {/* Horizontally scrollable on narrow screens */}
        <div style={{ overflowX: 'auto', overflowY: 'hidden' }}>
          <svg viewBox="0 0 820 315" style={{ display: 'block', minWidth: '480px', width: '100%' }}>

            {/* Live indicator */}
            <circle cx={14} cy={14} r={4} fill="#4ade80">
              <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
            </circle>
            <text x={22} y={18.5} fontSize="8.5" fontFamily="Manrope, sans-serif"
              fontWeight="600" fill="rgba(255,255,255,0.3)" letterSpacing="0.1em">
              WORKFLOW LIVE
            </text>

            {/* Static track lines */}
            {Object.values(paths).map((d, i) => (
              <path key={i} d={d} stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" />
            ))}

            {/* Animated beams */}
            {beams.map((b, i) => (
              <Beam key={i} d={b.d} color={b.color} duration={b.dur} delay={b.delay} />
            ))}

            {/* Input */}
            <InputNode cx={55} cy={157} r={30} />

            {/* n8n — orchestration */}
            <LogoNode cx={215} cy={157} r={30}
              bg="#1a0810" border="rgba(234,75,113,0.45)" glowColor="#EA4B71"
              iconSlug="n8n" label="n8n" sublabel="ORCHESTRATION"
            />

            {/* Claude — writing */}
            <LogoNode cx={395} cy={80} r={30}
              bg="#170e08" border="rgba(217,119,87,0.45)" glowColor="#D97757"
              iconSlug="anthropic" label="CLAUDE" sublabel="RÉDACTION"
            />

            {/* GPT Image — visuals */}
            <LogoNode cx={395} cy={234} r={30}
              bg="#111118" border="rgba(255,255,255,0.18)" glowColor="#ffffff"
              iconSlug="openai" label="GPT IMAGE" sublabel="VISUELS"
            />

            {/* Format — validation */}
            <FormatNode cx={570} cy={157} r={30} />

            {/* Outputs — no sublabel to avoid vertical overlap */}
            <LogoNode cx={755} cy={60} r={27}
              bg="#0a1620" border="rgba(33,117,155,0.5)" glowColor="#21759B"
              iconSlug="wordpress" label="BLOG"
            />

            <LogoNode cx={755} cy={157} r={27}
              bg="#04142a" border="rgba(10,102,194,0.5)" glowColor="#0A66C2"
              iconSlug="linkedin" label="LINKEDIN"
            />

            <LogoNode cx={755} cy={254} r={27}
              bg="#180a18" border="rgba(225,48,108,0.5)" glowColor="#E1306C"
              iconSlug="instagram" label="INSTAGRAM"
            />

          </svg>
        </div>
      </div>

      {!compact && metrics.length > 0 && (
        <div style={{
          display: 'flex', flexWrap: 'wrap',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '32px', marginTop: '8px',
        }}>
          {metrics.map((m, i) => (
            <MetricCard key={i} value={m.value} label={m.label} />
          ))}
        </div>
      )}
    </div>
  );
}
