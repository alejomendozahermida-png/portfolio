// Chaque compétence est reliée uniquement aux projets où elle a été utilisée (fiche projet ou repo).
export const SKILL_GROUPS = [
  {
    id: 'ai',
    label: { fr: 'IA & agents', en: 'AI & agents' },
    skills: [
      { id: 'agents', label: { fr: 'Agents IA (H Company)', en: 'AI agents (H Company)' }, projects: ['ghost'] },
      { id: 'llm', label: { fr: 'Claude · Gemini · OpenAI', en: 'Claude · Gemini · OpenAI' }, projects: ['kivora', 'content-engine', 'automa'] },
      { id: 'prompt', label: { fr: 'Prompt engineering', en: 'Prompt engineering' }, projects: ['kivora', 'content-engine'] },
      { id: 'guardrails', label: { fr: 'Garde-fous & vérification', en: 'Guardrails & verification' }, projects: ['ghost', 'kivora'] },
      { id: 'responsible', label: { fr: 'IA responsable', en: 'Responsible AI' }, projects: ['ali'] },
    ],
  },
  {
    id: 'data',
    label: { fr: 'Data', en: 'Data' },
    skills: [
      { id: 'python', label: { fr: 'Python', en: 'Python' }, projects: ['ghost'] },
      { id: 'supabase', label: { fr: 'Supabase · PostgreSQL', en: 'Supabase · PostgreSQL' }, projects: ['ghost'] },
      { id: 'classif', label: { fr: 'Classification de texte', en: 'Text classification' }, projects: ['kivora'] },
      { id: 'kpi', label: { fr: 'Analyse de KPIs', en: 'KPI analysis' }, projects: ['automa', 'content-engine'] },
      { id: 'reco', label: { fr: 'Logique de recommandation', en: 'Recommendation logic' }, projects: ['wander'] },
    ],
  },
  {
    id: 'auto',
    label: { fr: 'Automatisation', en: 'Automation' },
    skills: [
      { id: 'n8n', label: { fr: 'n8n', en: 'n8n' }, projects: ['kivora', 'content-engine', 'automa'] },
      { id: 'apis', label: { fr: 'APIs & intégrations', en: 'APIs & integrations' }, projects: ['ghost', 'kivora', 'content-engine', 'automa'] },
      { id: 'ts', label: { fr: 'TypeScript · Next.js', en: 'TypeScript · Next.js' }, projects: ['ghost', 'kivora'] },
    ],
  },
  {
    id: 'product',
    label: { fr: 'Product & marketing', en: 'Product & marketing' },
    skills: [
      { id: 'ux', label: { fr: 'UX & compréhension utilisateur', en: 'UX & user understanding' }, projects: ['ali', 'wander'] },
      { id: 'value', label: { fr: 'Proposition de valeur', en: 'Value proposition' }, projects: ['ali', 'wander', 'automa'] },
      { id: 'ab', label: { fr: 'A/B testing · copywriting', en: 'A/B testing · copywriting' }, projects: ['automa', 'content-engine'] },
    ],
  },
];
