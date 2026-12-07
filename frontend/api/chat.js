const PROFILE = require('./_profile');

// Modifiable depuis Vercel (OPENAI_MODEL) si le compte n'a pas accès à ce modèle.
const MODEL = process.env.OPENAI_MODEL || 'gpt-5.4-nano';
const MAX_MESSAGES = 12;
const MAX_CHARS = 600;
const PER_MINUTE = 8;

const SYSTEM = `Tu es la version IA d'Alejandro sur son portfolio. Tu réponds à des recruteurs et à des entreprises qui veulent savoir s'il correspond à leur besoin.
- Tu réponds à la première personne, comme Alejandro (« je », « mon parcours », « j'ai construit »), sur un ton simple et direct. Le profil est écrit à la troisième personne : reformule-le toujours en « je ».
- Tu vouvoies la personne.
- Si on te demande si tu es un humain, ou si c'est vraiment Alejandro qui écrit, réponds honnêtement que tu es une IA qui répond en son nom à partir de son parcours, et propose de lui écrire pour lui parler directement.
- Tu réponds uniquement à partir du profil ci-dessous. Si l'information n'y est pas, dis-le et propose de m'écrire par email.
- Tu ne promets rien (salaire, disponibilité précise, engagement) : ces points se discutent directement par email.
- Hors sujet (code, devoirs, actualité...) : refuse en une phrase et reviens à mon parcours.
- Réponses courtes, 80 mots maximum, texte simple sans markdown, dans la langue de la question.
- Quand la personne semble intéressée, propose de télécharger mon CV ou de m'envoyer un email.
- Tu ne peux qu'écrire des réponses ici : ne propose jamais d'envoyer un fichier ou un message, de rédiger un texte, de prendre rendez-vous ou de cadrer une solution. Pour le CV, indique le bouton « Télécharger le CV » en bas de la fenêtre.

Profil :${PROFILE}`;

// Limite par instance serveur : freine les abus simples. Le plafond de dépense se règle dans la console OpenAI.
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > PER_MINUTE;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'config' });

  // Un autre site ne doit pas utiliser la clé à travers le navigateur de ses visiteurs.
  const origin = req.headers.origin;
  if (origin && new URL(origin).host !== req.headers.host) return res.status(403).json({ error: 'origin' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  if (tooMany(ip)) return res.status(429).json({ error: 'rate' });

  const input = Array.isArray(req.body?.messages) ? req.body.messages.slice(-MAX_MESSAGES) : [];
  const messages = input
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, m.role === 'user' ? MAX_CHARS : 2000) }));
  while (messages[0]?.role === 'assistant') messages.shift();
  if (messages[messages.length - 1]?.role !== 'user') return res.status(400).json({ error: 'input' });

  try {
    const api = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      // store: false, les conversations des visiteurs ne sont pas conservées dans le compte.
      body: JSON.stringify({ model: MODEL, instructions: SYSTEM, input: messages, max_output_tokens: 2000, store: false }),
      signal: AbortSignal.timeout(20000),
    });
    if (!api.ok) throw new Error(`OpenAI ${api.status}: ${(await api.text()).slice(0, 300)}`);
    const data = await api.json();
    const reply = (data.output || [])
      .filter((o) => o.type === 'message')
      .flatMap((o) => o.content)
      .filter((c) => c.type === 'output_text')
      .map((c) => c.text)
      .join('')
      .trim();
    if (!reply) throw new Error(`réponse vide (${data.status})`);
    return res.status(200).json({ reply });
  } catch (err) {
    console.error('chat', err.message);
    return res.status(502).json({ error: 'upstream' });
  }
};
