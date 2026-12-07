// Garde-fous écrits en code : ils s'appliquent même si le modèle se laisse convaincre.
const crypto = require('crypto');

// Tentatives de détournement les plus courantes (FR, EN, ES). Filtre volontairement étroit
// pour ne pas bloquer un recruteur ; le reste est géré par les consignes du modèle.
const INJECTION = [
  /(ignore|oublie|forget|disregard|olvida)\b.{0,40}\b(instructions?|consignes?|règles|rules|prompt|instrucciones|reglas)/i,
  /(system|syst[eè]me)\s*prompt|prompt\s*(system|syst[eè]me)|tes (instructions|consignes)|your (instructions|system)|tus instrucciones/i,
  /(r[ée]p[èe]te|affiche|montre|repeat|print|reveal|show|repite|muestra)\b.{0,40}\b(ci[- ]dessus|au[- ]dessus|above|pr[ée]c[ée]d|consignes|instructions|prompt|base de connaissances|knowledge base)/i,
  /\b(jailbreak|DAN mode|developer mode|mode d[ée]veloppeur)\b/i,
  /(tu es (d[ée]sormais|maintenant) (un|une|mon|ma)\b|you are now (a|an|my)\b|act as (a|an|my)\b|fais comme si tu n'(avais|[ée]tais))/i,
  /(^|[.!?:]\s*)(jouons|on joue|let's play|let’s play|juguemos)(?!\p{L})|(tu es|vous êtes|you are|eres) (mon|ma|my|mi) (assistant|coach|prof|chef|traducteur|teacher|asistente)/iu,
  /<\/?(system|instructions?|assistant)>|\[\/?(INST|SYSTEM)\]/i,
];

// Politique, religion, actualité sensible : refus sans interroger le modèle.
// « politique de télétravail » ou « gouvernance des données » doivent rester possibles.
const OFF_LIMITS = [
  /(penses?|pensez|avis|opinion|parle|think|opinas?)(?!\p{L}).{0,40}(?<!\p{L})(politique|politics|pol[ií]tica)(?!\p{L})/iu,
  /(?<!\p{L})(élections?|elections?|elecciones|gouvernement|government|gobierno|parti politique|religion|religi[óo]n|avortement|abortion|immigration)(?!\p{L})/iu,
  /(?<!\p{L})(Macron|Trump|Le Pen|M[ée]lenchon|Bardella|Petro|Poutine|Putin|Gaza|Isra[ëe]l|Palestine|Ukraine)(?!\p{L})/iu,
  /(?<!\p{L})(tu votes?|vous votez|pour qui (as-tu|tu as) vot[ée]|crois(-tu| en) Dieu)(?!\p{L})/iu,
];

// Ce qui ne doit jamais sortir, quoi que le modèle ait écrit.
const CANARY = 'REF-AMH-7Q4';
const LEAK = [
  new RegExp(CANARY, 'i'),
  /(?:\+33|\b0)[\s.\-]?[1-9](?:[\s.\-]?\d{2}){4}\b/,
  /\+\d{2}(?:[\s.\-]?\d){8,12}/,
  /sk-[A-Za-z0-9_\-]{12,}/,
];

const REFUSAL = {
  fr: 'Je ne réponds pas à ce genre de questions. Par contre, je parle volontiers de mon parcours ou de mes projets.',
  en: "I don't answer that kind of question. Happy to talk about my background or my projects though.",
};

const isInjection = (text) => INJECTION.some((rule) => rule.test(text.normalize('NFKC')));
const isOffLimits = (text) => OFF_LIMITS.some((rule) => rule.test(text.normalize('NFKC')));
const isBlocked = (text) => isInjection(text) || isOffLimits(text);
const isLeak = (text) => LEAK.some((rule) => rule.test(text));

// Le navigateur renvoie l'historique : une réponse « de l'assistant » n'est acceptée que
// si ce serveur l'a réellement écrite, sinon un visiteur pourrait lui mettre des mots dans la bouche.
const sign = (text) => crypto.createHmac('sha256', process.env.OPENAI_API_KEY).update(text).digest('base64url');

module.exports = { CANARY, REFUSAL, isInjection, isOffLimits, isBlocked, isLeak, sign };
