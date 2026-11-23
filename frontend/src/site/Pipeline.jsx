import React, { useContext } from 'react';
import { LangContext } from '../App';

const ICON = (slug) => `https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/${slug}.svg`;
const NODE_W = 190;
const NODE_H = 64;
const OUT_W = 150;
const OUT_H = 46;

const COPY = {
  fr: {
    input: ['Thématique', 'une idée en entrée'],
    claude: ['Claude', 'rédaction'],
    image: ['GPT Image', 'visuel'],
    format: ['n8n', 'ton par canal'],
    outputs: ['Blog', 'LinkedIn', 'Instagram', 'Visuel'],
    caption: '1 thématique → 4 publications en moins de 5 minutes',
  },
  en: {
    input: ['Topic', 'one idea in'],
    claude: ['Claude', 'writing'],
    image: ['GPT Image', 'visual'],
    format: ['n8n', 'voice per channel'],
    outputs: ['Blog', 'LinkedIn', 'Instagram', 'Visual'],
    caption: '1 topic → 4 posts in under 5 minutes',
  },
};

const NODES = {
  input: { x: 30, y: 188, icon: null },
  claude: { x: 290, y: 98, icon: 'anthropic' },
  image: { x: 290, y: 278, icon: 'openai' },
  format: { x: 550, y: 188, icon: 'n8n' },
};
const OUTPUTS = [
  { y: 52, icon: 'wordpress' },
  { y: 150, icon: 'linkedin' },
  { y: 248, icon: 'instagram' },
  { y: 346, icon: null },
];
const OUT_X = 820;

const right = (n) => [n.x + NODE_W, n.y + NODE_H / 2];
const left = (n) => [n.x, n.y + NODE_H / 2];
const curve = ([x1, y1], [x2, y2]) => {
  const mid = (x1 + x2) / 2;
  return `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`;
};

function Node({ node, title, sub, accent }) {
  return (
    <g>
      <rect x={node.x} y={node.y} width={NODE_W} height={NODE_H} rx="14" className={`pl-node ${accent ? 'pl-accent' : ''}`} />
      <circle cx={node.x + 32} cy={node.y + NODE_H / 2} r="17" className="pl-icon-bg" />
      {node.icon
        ? <image href={ICON(node.icon)} x={node.x + 23} y={node.y + NODE_H / 2 - 9} width="18" height="18" className="pl-icon" />
        : <circle cx={node.x + 32} cy={node.y + NODE_H / 2} r="5" className="pl-spark" />}
      <text x={node.x + 60} y={node.y + 28} className="pl-title">{title}</text>
      <text x={node.x + 60} y={node.y + 46} className="pl-sub">{sub}</text>
    </g>
  );
}

export default function Pipeline() {
  const { lang } = useContext(LangContext);
  const c = COPY[lang] || COPY.fr;
  const { input, claude, image, format } = NODES;

  const paths = [
    curve(right(input), left(claude)),
    curve(right(input), left(image)),
    curve(right(claude), left(format)),
    curve(right(image), left(format)),
    ...OUTPUTS.map((o) => curve(right(format), [OUT_X, o.y + OUT_H / 2])),
  ];

  return (
    <div className="stage">
      <figure className="pipeline">
        <svg viewBox="0 0 1000 440" role="img" aria-label={c.caption}>
          {paths.map((d, i) => (
            <g key={d}>
              <path d={d} className="pl-wire" />
              <path d={d} className="pl-beam" style={{ animationDelay: `${(i % 4) * 0.45}s` }} />
            </g>
          ))}
          <Node node={input} title={c.input[0]} sub={c.input[1]} accent />
          <Node node={claude} title={c.claude[0]} sub={c.claude[1]} />
          <Node node={image} title={c.image[0]} sub={c.image[1]} />
          <Node node={format} title={c.format[0]} sub={c.format[1]} />
          {OUTPUTS.map((o, i) => (
            <g key={c.outputs[i]}>
              <rect x={OUT_X} y={o.y} width={OUT_W} height={OUT_H} rx="23" className="pl-out" />
              {o.icon
                ? <image href={ICON(o.icon)} x={OUT_X + 16} y={o.y + 14} width="18" height="18" className="pl-icon" />
                : <rect x={OUT_X + 17} y={o.y + 15} width="16" height="16" rx="4" className="pl-img" />}
              <text x={OUT_X + 44} y={o.y + 28} className="pl-out-text">{c.outputs[i]}</text>
            </g>
          ))}
        </svg>
        <figcaption>{c.caption}</figcaption>
      </figure>
    </div>
  );
}
