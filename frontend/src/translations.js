export const translations = {
  fr: {
    nav: {
      projects: "Projets",
      skills: "Compétences",
      experience: "Parcours",
      contact: "Contact",
      cta: "Me contacter"
    },
    hero: {
      badge: "Recherche alternance · 2 ans · Île-de-France",
      name1: "Alejandro",
      name2: "Mendoza",
      name3: "Hermida",
      title: "IA appliquée, data & automatisation",
      subtitle: "IA appliquée · Data · Automatisation",
      location: "Paris, France",
      languages: "FR · ES · EN",
      school: "MSc IA appliquée au business · en alternance",
      headline: ["Je rends l'IA", "et la donnée", "utiles au quotidien"],
      scroll: "Défiler pour découvrir",
      principlesLabel: "Ma façon de travailler",
      workLabel: "Projets",
      backgroundLabel: "Parcours",
      cta1: "Voir les projets",
      cta2: "Me contacter"
    },
    about: {
      sectionLabel: "À propos",
      text: "Je suis Alejandro Mendoza Hermida. J'ai une licence en Administration et Échanges Internationaux, trois ans de vente en magasin (Décathlon, dans un point de vente pilote sur l'omnicanal, puis Castorama), et je construis depuis deux ans des outils d'IA et d'automatisation pour de petites structures. Ce croisement n'est pas un hasard. La plupart des projets d'IA ou de data n'échouent pas pour des raisons techniques : ils échouent parce que personne n'a demandé à l'équipe concernée comment elle travaille vraiment. J'ai été de ce côté-là du problème, en rayon, avec des outils décidés ailleurs. Je démarre un MSc en IA appliquée au business et je cherche une alternance de deux ans en IA ou en data.",
      processTitle: "Ma façon de travailler",
      steps: [
        { number: "01", title: "Partir du terrain", desc: "Regarder comment le travail se fait vraiment avant de proposer un outil. Sur Ghost, on a d'abord observé l'écran, puis seulement écrit l'agent." },
        { number: "02", title: "Choisir le bon outil", desc: "Une API existe : n8n. Pas d'API : un agent. Déjà couvert par le logiciel : rien à construire. L'IA n'est pas toujours la réponse." },
        { number: "03", title: "Le code décide, le modèle propose", desc: "Les règles métier et les contrôles sont écrits dans le code, avant l'agent. Le modèle rédige ou classe, il ne tranche jamais seul." },
        { number: "04", title: "Vérifier plutôt que croire", desc: "Un résultat n'est « fait » qu'une fois relu : la page publiée est relue, chaque ticket est comparé à un niveau attendu." },
        { number: "05", title: "Mesurer, puis itérer", desc: "Temps gagné, coût par exécution, taux de réussite : les chiffres disent quoi améliorer au cycle suivant." }
      ]
    },
    projects: {
      sectionLabel: "Projets",
      skillsLabel: "Compétences montrées",
      learningLabel: "Ce que j'en retiens",
      items: [
        {
          id: "ghost",
          tag: "Hackathon · Agents IA · CTO",
          status: "Build The Future · Eugenia × H Company · nov. 2026",
          title: "Ghost",
          subtitle: "Ghost voit ce que vous répétez, et le fait à votre place.",
          description: "Vous partagez votre fenêtre et travaillez normalement. Ghost repère la tâche que vous refaites, en écrit la méthode, crée un agent H Company, puis la refait à votre place sur vos sites, y compris ceux qui n'ont pas d'API. Chaque résultat est relu sur la page publiée avant d'être marqué comme fait. Cas de démo : une agence immobilière qui ressaisit chaque bien sur trois portails d'annonces. En tant que CTO de l'équipe 14, j'ai construit l'application et le moteur d'exécution des agents H : lancement en parallèle, relecture des pages publiées, relance ciblée sur le seul champ faux, déclencheurs (heure fixe, nouvelle ligne de Google Sheet, lien secret).",
          learning: "Le jugement d'un agent n'est pas déterministe : la même ligne piège a été refusée par un agent, puis acceptée par deux agents lancés en parallèle. J'en ai retenu que les contrôles métier doivent être faits par le code avant l'agent, et qu'un résultat n'est « fait » que quand on l'a relu soi-même sur la page.",
          skills: ["Agents IA (H Company)", "Next.js 15 · React 19", "TypeScript", "Supabase", "Holo · Qwen (Hugging Face)", "Exécution parallèle", "Vérification automatique", "Lead technique"],
          metrics: [
            { value: "1 min 55", label: "pour un bien sur 3 portails, au lieu de 4 min 04 à la main" },
            { value: "31-49 s", label: "pour qu'un agent remplisse et publie un formulaire" },
            { value: "0,10 $", label: "de crédits H par bien publié sur 3 portails" },
            { value: "10 $", label: "par mois pour 100 biens, au lieu d'environ 7 h de saisie" }
          ],
          links: [
            { label: "Essayer Ghost", href: "https://ghost-the-task.vercel.app" },
            { label: "Code sur GitHub", href: "https://github.com/alejomendozahermida-png/ghost" }
          ]
        },
        {
          id: "kivora",
          tag: "IA · n8n · Automatisation",
          status: "MSc IA · Eugenia School · cas d'usage Wesype",
          title: "Kivora",
          subtitle: "Triage automatique du support client",
          description: "Workflow n8n qui lit les tickets de support, décide pour chacun s'il reçoit une réponse automatique, un brouillon à valider ou s'il est escaladé à la bonne équipe (support, finance, technique, sécurité, DPO), puis trace chaque décision. Les cas simples reçoivent une réponse rédigée par Gemini à partir des seuls documents validés ; les cas sensibles (remboursement, RGPD, injection de prompt) ne reçoivent jamais de réponse automatique. Le niveau de traitement est décidé par des règles, jamais par le modèle : les modèles proposent, le code dispose.",
          learning: "Un modèle qui classe ne doit pas décider seul. J'ai appris à empiler des garde-fous indépendants (règles par mots-clés, seuils de confiance, contrôle du brouillon) qui ne peuvent que monter le niveau d'escalade, et à tester chaque ticket contre un niveau attendu plutôt que d'après l'impression que ça marche.",
          skills: ["n8n", "Gemini", "Classification (Jev 1.14)", "Garde-fous anti-injection", "Gmail · Google Sheets", "Workflow versionné en TypeScript", "Tests par cas"],
          metrics: [
            { value: "10/10", label: "tickets au niveau attendu (passe réelle)" },
            { value: "3", label: "niveaux : réponse, brouillon, escalade" },
            { value: "23", label: "nœuds natifs, aucun nœud Code" },
            { value: "0", label: "réponse automatique sur un cas sensible" }
          ],
          links: [
            { label: "Code et démo sur GitHub", href: "https://github.com/alejomendozahermida-png/n8n-eugeniaschool" }
          ]
        },
        {
          id: "ali",
          tag: "Product · UX · IA",
          status: "Concept produit",
          title: "Ali",
          subtitle: "Application de santé mentale avec assistant IA",
          description: "Application conçue pour réduire la friction du premier contact avec un professionnel de santé mentale. 70% des personnes qui en ont besoin ne franchissent jamais cette première étape. Ali y répond avec un assistant IA qui guide et oriente, sans prétendre remplacer le thérapeute.",
          learning: "Ce projet m'a appris à formuler une proposition de valeur dans un territoire sensible : trouver la juste place de l'IA face à un enjeu humain fort, et construire de la confiance avant de proposer de l'utilité.",
          skills: ["Réflexion produit", "Freins utilisateurs", "UX orientée simplicité", "IA responsable", "Proposition de valeur"]
        },
        {
          id: "wander",
          tag: "Product · Mobile · UX",
          status: "Concept produit",
          title: "Wander",
          subtitle: "Application de voyage inversé pour étudiants",
          description: "App de voyage qui inverse la logique standard : au lieu de parcourir des listes infinies, l'utilisateur entre dates, budget et humeur, et Wander recommande. Conçue pour les étudiants que les apps existantes paralysent par excès de choix.",
          learning: "J'y ai appris à simplifier sans appauvrir, et à penser l'UX depuis le problème réel de l'utilisateur plutôt que depuis une liste de features à implémenter.",
          skills: ["Product thinking", "Compréhension utilisateur", "Proposition de valeur", "Logique de recommandation", "UX mobile décision"]
        },
        {
          id: "automa",
          tag: "B2B · IA · Growth",
          title: "Automa",
          subtitle: "Agence IA pour PME",
          description: "Agence IA pour PME françaises co-fondée et lancée en 2 mois : positionnement de l'offre, pricing, landing page, séquences de prospection et pipeline d'acquisition automatisé via n8n + Claude API. Suivi hebdomadaire des KPIs avec itération rapide entre chaque cycle.",
          learning: "Construire une offre de 0 m'a appris à penser positionnement, pricing et acquisition en même temps. L'essentiel retenu : tester vite, mesurer honnêtement, itérer, et accepter que le premier angle ne soit presque jamais le bon.",
          skills: ["Construction d'offre", "Prospection B2B", "Copywriting", "A/B testing messages", "Landing page", "IA appliquée au marketing", "Test & learn"],
          highlights: [
            "Offre B2B complète opérationnelle en moins de 2 mois : positionnement, pricing, landing page, scripts.",
            "3 angles cold email testés (ROI immédiat, time-to-value, IA sans complexité), meilleur angle : taux de réponse doublé.",
            "Pipeline d'acquisition automatisé via n8n + Claude API : qualification, relances et suivi CRM sans intervention manuelle."
          ]
        },
        {
          id: "content-engine",
          tag: "IA · Automatisation · n8n",
          title: "Content Engine",
          subtitle: "Pipeline IA d'automatisation de contenu B2B",
          description: "Pipeline IA construit sur n8n : une thématique en entrée, 4 publications en sortie (blog, LinkedIn, Instagram, visuel) en moins de 5 minutes. Claude rédige, GPT Image génère les visuels, le tout publié automatiquement avec un ton de voix adapté à chaque canal.",
          learning: "Automatiser la production de contenu m'a appris à systématiser la créativité : encoder la qualité éditoriale comme une contrainte plutôt qu'une intuition, et comprendre où la supervision humaine reste indispensable.",
          skills: ["n8n workflows", "Claude & GPT API", "GPT Image", "Prompt engineering", "Brand voice as a system", "Multi-channel publishing", "No-code orchestration"],
          metrics: [
            { value: "12+", label: "publications / semaine" },
            { value: "85%", label: "temps gagné vs manuel" },
            { value: "4", label: "canaux automatisés" },
            { value: "5min", label: "thématique → publication" }
          ]
        }
      ]
    },
    skills: {
      sectionLabel: "Compétences",
      sectionTitle: "Compétences mobilisées",
      categories: [
        {
          title: "IA & agents",
          icon: "Zap",
          items: ["Claude API · Gemini · OpenAI", "Agents IA (H Company)", "Prompt engineering", "Garde-fous et tests de modèles", "Classification de texte"]
        },
        {
          title: "Data",
          icon: "TrendingUp",
          items: ["Python", "Supabase · PostgreSQL", "Google Sheets", "Reporting & tableaux de bord", "Qualité de données", "Analyse de KPIs"]
        },
        {
          title: "Automatisation",
          icon: "Target",
          items: ["n8n", "APIs & intégrations", "Workflows versionnés en TypeScript", "Cartographie de process"]
        },
        {
          title: "Product",
          icon: "Target",
          items: ["Proposition de valeur", "Compréhension utilisateur", "Positionnement", "Go-to-market"]
        },
        {
          title: "Marketing & contenu",
          icon: "Pen",
          items: ["Copywriting", "Landing pages", "A/B testing", "Google Ads / Meta Ads", "Storytelling"]
        }
      ],
      languagesTitle: "Langues",
      languages: [
        { lang: "Français", level: "C2" },
        { lang: "Español", level: "C2" },
        { lang: "English", level: "B2" }
      ]
    },
    experience: {
      sectionLabel: "Parcours",
      sectionTitle: "Formation & expériences",
      types: { education: "Formation", job: "Expérience", project: "Projet" },
      jobsTitle: "Expériences professionnelles",
      educationTitle: "Formations",
      items: [
        {
          type: "education",
          year: "2026-2028",
          title: "MSc IA appliquée au business",
          organization: "Eugenia School",
          location: "Paris",
          description: "MSc de deux ans centré sur l'IA appliquée aux opérations, à la donnée et à la conduite du changement, pensé pour l'alternance (4 jours en entreprise, 1 jour à l'école).",
          missions: [
            "Cours de n8n : workflow Kivora de triage du support client, sur un cas d'usage proposé par Wesype. 10 tickets sur 10 au niveau attendu en passe réelle.",
            "Hackathon Build The Future avec H Company (16-20 novembre 2026) : CTO de l'équipe 14 sur Ghost, une application qui apprend une tâche en la regardant et la fait refaire par des agents IA.",
            "Programme : IA appliquée aux opérations, à la donnée et à la conduite du changement."
          ],
          tags: ["IA appliquée", "Agents IA", "n8n", "Data"],
          current: true
        },
        {
          type: "job",
          year: "2025-présent",
          title: "Co-fondateur, Product & Growth Marketing",
          organization: "Automa · Agence IA pour PME françaises",
          location: "Paris, France",
          description: "Co-fondation d'une agence qui aide les PME françaises à adopter l'IA, de la construction de l'offre jusqu'à l'acquisition de clients, en cycles courts de test et de mesure.",
          missions: [
            "Offre B2B complète en moins de 2 mois : proposition de valeur, pricing, landing page, scripts de vente.",
            "Prospection : 3 angles de cold email testés (ROI immédiat, time-to-value, IA sans complexité) ; le meilleur a doublé le taux de réponse.",
            "Pipeline d'acquisition automatisé avec n8n et l'API Claude : qualification des leads, relances et suivi CRM sans intervention manuelle.",
            "Suivi hebdomadaire des KPIs d'acquisition (CTR, CPC, CPL, ROAS) pour choisir le test suivant."
          ],
          takeaway: "Tester vite, mesurer honnêtement, itérer : le premier angle n'est presque jamais le bon.",
          tags: ["n8n", "Claude API", "Growth", "KPIs", "A/B testing"],
          current: true
        },
        {
          type: "job",
          year: "Sept. 2025-présent",
          title: "Conseiller de vente",
          organization: "Castorama",
          location: "Paris, France",
          description: "Conseil et vente sur des projets d'aménagement complexes, dans un magasin qui accueille environ 950 clients par jour.",
          missions: [
            "Accompagnement de projets à panier élevé (environ 1 700 € en moyenne), du besoin jusqu'à la décision d'achat.",
            "Repérage des freins récurrents à l'achat et reformulation des objections en arguments de valeur.",
            "Observation directe des comportements clients : ce qui bloque, ce qui convainc, ce qui rassure."
          ],
          takeaway: "Les freins identifiés en rayon deviennent la matière première du messaging et du copywriting.",
          tags: ["Relation client", "Analyse des objections", "Vente conseil"],
          current: true
        },
        {
          type: "education",
          year: "2025",
          title: "Mobilité Erasmus, 1er prix étudiant",
          organization: "Universidad de Castilla-La Mancha",
          location: "Espagne",
          description: "Semestre Erasmus en marketing du commerce international et en négociation en environnement multiculturel.",
          missions: [
            "1er prix étudiant : recommandation stratégique pour toucher la Gen Z pour une marque de bière.",
            "Analyse de la cible, positionnement et plan d'activation, présentés à la direction de la marque.",
            "Négociation en environnement multiculturel."
          ],
          tags: ["Stratégie marketing", "Gen Z", "Négociation"],
          current: false
        },
        {
          type: "job",
          year: "2024-2025",
          title: "Vendeur sport omni-commerçant",
          organization: "Décathlon · Magasin test des stratégies nationales",
          location: "Porte de Montreuil, Paris",
          description: "Vente et conseil technique dans un magasin pilote où l'enseigne teste ses stratégies commerciales nationales avant de les déployer.",
          missions: [
            "Conseil technique auprès de 60 à 100 clients par jour.",
            "Remontées terrain sur les nouvelles approches de merchandising testées dans le magasin.",
            "Lecture des comportements d'achat par segment de clientèle."
          ],
          takeaway: "Le test-and-learn à grande échelle : une idée se mesure en magasin avant d'être déployée partout.",
          tags: ["Test & learn", "Retail omnicanal", "Conseil technique"],
          current: false
        },
        {
          type: "job",
          year: "2024",
          title: "Conseiller rénovation énergétique",
          organization: "Groupe Enervy",
          location: "France",
          description: "Accompagnement de particuliers dans leurs projets de rénovation énergétique.",
          missions: [
            "Conseil sur les solutions adaptées à chaque logement.",
            "Explication des aides de l'État (MaPrimeRénov') pour faciliter la décision."
          ],
          tags: ["Conseil", "Aides publiques"],
          current: false
        },
        {
          type: "education",
          year: "2022-2025",
          title: "Licence Administration & Échanges Internationaux",
          organization: "Parcours Europe",
          location: "France",
          description: "Licence pluridisciplinaire orientée commerce international et Europe.",
          missions: [
            "Commerce international, marketing stratégique, économie internationale, droit européen, gestion de projet.",
            "Plus de 10 travaux académiques : analyses d'entreprises, études de marché, diagnostics stratégiques.",
            "Présentations en français, espagnol, anglais et italien."
          ],
          tags: ["Études de marché", "Gestion de projet", "Multilingue"],
          current: false
        }
      ]
    },
    contact: {
      sectionLabel: "Contact",
      title: "Parlons-en",
      subtitle: "Je recherche une alternance de deux ans en IA ou en data, rythme 4 jours entreprise / 1 jour école, dans une équipe où les modèles et les données servent des décisions concrètes.",
      topics: "Sujets : IA appliquée · Agents IA · Data & reporting · Analyse de données · Automatisation des process",
      availability: "Alternance IA ou data · 2 ans · Île-de-France",
      email: "mendoza.alejandro.mh@gmail.com",
      phone: "",
      location: "Paris, France",
      linkedin: "alejandro-mendoza-hermida-",
      cta: "Envoyer un email",
      linkedinCta: "Voir LinkedIn"
    },
    tools: {
      sectionLabel: "Outils",
      sectionTitle: "Mon stack au quotidien",
      subtitle: "Les outils que j'utilise pour construire des agents IA, traiter la donnée et automatiser les process."
    }
  },
  en: {
    nav: {
      projects: "Projects",
      skills: "Skills",
      experience: "Background",
      contact: "Contact",
      cta: "Get in touch"
    },
    hero: {
      badge: "Looking for a work-study role · 2 years · Île-de-France",
      name1: "Alejandro",
      name2: "Mendoza",
      name3: "Hermida",
      title: "Applied AI, data & automation",
      subtitle: "Applied AI · Data · Automation",
      location: "Paris, France",
      languages: "FR · ES · EN",
      school: "MSc AI Applied to Business · Work-study program",
      headline: ["I make AI", "and data", "useful every day"],
      scroll: "Scroll to discover",
      principlesLabel: "How I work",
      workLabel: "Work",
      backgroundLabel: "Background",
      cta1: "See projects",
      cta2: "Get in touch"
    },
    about: {
      sectionLabel: "About",
      text: "I'm Alejandro Mendoza Hermida. I hold a Bachelor's degree in International Business Administration, three years of in-store sales (Décathlon, in a pilot store testing omnichannel strategies, then Castorama), and for the past two years I've been building AI and automation tools for small businesses. That combination isn't a coincidence. Most AI and data projects don't fail for technical reasons: they fail because no one asked the team involved how they actually work. I've been on that side of the problem, on the shop floor, with tools decided elsewhere. I'm starting an MSc in AI Applied to Business and I'm looking for a two-year work-study role in AI or data.",
      processTitle: "How I work",
      steps: [
        { number: "01", title: "Start from the field", desc: "See how the work is really done before suggesting a tool. On Ghost, we watched the screen first and only then wrote the agent." },
        { number: "02", title: "Pick the right tool", desc: "An API exists: n8n. No API: an agent. Already covered by the software: nothing to build. AI isn't always the answer." },
        { number: "03", title: "Code decides, the model suggests", desc: "Business rules and checks live in code, before the agent runs. The model writes or classifies; it never decides alone." },
        { number: "04", title: "Verify, don't trust", desc: "A result is only \"done\" once it has been re-read: the published page is checked, every ticket is compared to an expected level." },
        { number: "05", title: "Measure, then iterate", desc: "Time saved, cost per run, success rate: the numbers say what to improve in the next cycle." }
      ]
    },
    projects: {
      sectionLabel: "Projects",
      skillsLabel: "Skills demonstrated",
      learningLabel: "What I took from it",
      items: [
        {
          id: "ghost",
          tag: "Hackathon · AI agents · CTO",
          status: "Build The Future · Eugenia × H Company · Nov 2026",
          title: "Ghost",
          subtitle: "Ghost sees what you repeat, and does it for you.",
          description: "You share your window and work as usual. Ghost spots the task you keep redoing, writes down the method, creates an H Company agent, then redoes it for you on your sites, including those with no API. Every result is re-read on the published page before it is marked done. Demo case: a real estate agency that retypes every property on three listing portals. As CTO of team 14, I built the app and the H agent execution engine: parallel runs, re-reading published pages, targeted retries on the one wrong field, and triggers (scheduled time, new Google Sheet row, secret link).",
          learning: "An agent's judgment isn't deterministic: the same trap row was refused by one agent, then accepted by two agents running in parallel. My takeaway: business checks belong in code, before the agent runs, and a result is only \"done\" once you've re-read it on the page yourself.",
          skills: ["AI agents (H Company)", "Next.js 15 · React 19", "TypeScript", "Supabase", "Holo · Qwen (Hugging Face)", "Parallel execution", "Automated verification", "Tech lead"],
          metrics: [
            { value: "1 min 55", label: "for one property on 3 portals, vs 4 min 04 by hand" },
            { value: "31-49 s", label: "for an agent to fill in and publish a form" },
            { value: "$0.10", label: "of H credits per property on 3 portals" },
            { value: "$10", label: "a month for 100 properties, vs about 7 h of data entry" }
          ],
          links: [
            { label: "Try Ghost", href: "https://ghost-the-task.vercel.app" },
            { label: "Code on GitHub", href: "https://github.com/alejomendozahermida-png/ghost" }
          ]
        },
        {
          id: "kivora",
          tag: "AI · n8n · Automation",
          status: "MSc AI · Eugenia School · Wesype use case",
          title: "Kivora",
          subtitle: "Automated customer support triage",
          description: "n8n workflow that reads support tickets, decides for each one whether it gets an automatic reply, a draft to review, or an escalation to the right team (support, finance, tech, security, DPO), then logs every decision. Simple cases get a reply written by Gemini from approved documents only; sensitive cases (refunds, GDPR, prompt injection) never get an automatic reply. The handling level is decided by rules, never by the model: models suggest, code decides.",
          learning: "A model that classifies shouldn't decide alone. I learned to stack independent guardrails (keyword rules, confidence thresholds, draft checks) that can only raise the escalation level, and to test each ticket against an expected level rather than a feeling that it works.",
          skills: ["n8n", "Gemini", "Classification (Jev 1.14)", "Prompt-injection guardrails", "Gmail · Google Sheets", "Workflow versioned in TypeScript", "Case-based testing"],
          metrics: [
            { value: "10/10", label: "tickets at the expected level (live run)" },
            { value: "3", label: "levels: reply, draft, escalation" },
            { value: "23", label: "native nodes, no Code node" },
            { value: "0", label: "automatic replies on sensitive cases" }
          ],
          links: [
            { label: "Code and demo on GitHub", href: "https://github.com/alejomendozahermida-png/n8n-eugeniaschool" }
          ]
        },
        {
          id: "ali",
          tag: "Product · UX · AI",
          status: "Product concept",
          title: "Ali",
          subtitle: "Mental health app with AI assistant",
          description: "App designed to reduce the friction of taking the first step toward professional mental health support. 70% of people who need help never get there. Ali addresses this with an AI assistant that guides and orients, without pretending to replace a therapist.",
          learning: "This project taught me to build a value proposition in a sensitive territory: finding the right place for AI facing a deeply human issue, and building trust before offering utility.",
          skills: ["Product thinking", "User friction understanding", "Simplicity-focused UX", "Responsible AI", "Value proposition"]
        },
        {
          id: "wander",
          tag: "Product · Mobile · UX",
          status: "Product concept",
          title: "Wander",
          subtitle: "Reverse travel app for students",
          description: "Travel app that inverts the standard logic: instead of endless browsing, the user enters dates, budget and mood, and Wander recommends. Built for students paralysed by choice overload in existing apps.",
          learning: "I learned to simplify without impoverishing, and to think UX from the user's real problem rather than from a list of features to implement.",
          skills: ["Product thinking", "User understanding", "Clear value proposition", "Recommendation logic", "Decision-focused UX"]
        },
        {
          id: "automa",
          tag: "B2B · AI · Growth",
          title: "Automa",
          subtitle: "AI agency for SMEs",
          description: "AI agency for French SMEs co-founded and launched in 2 months: offer positioning, pricing, landing page, prospecting sequences and automated acquisition pipeline via n8n + Claude API. Weekly KPI tracking with rapid iteration between each cycle.",
          learning: "Building an offer from scratch taught me to think positioning, pricing and acquisition simultaneously. The key takeaway: test fast, measure honestly, iterate, and accept that the first angle is almost never the right one.",
          skills: ["Offer building", "B2B prospecting", "Copywriting", "A/B testing messages", "Landing page", "Applied AI marketing", "Test & learn"],
          highlights: [
            "Full B2B offer operational in under 2 months: positioning, pricing, landing page, scripts.",
            "3 cold email angles tested (immediate ROI, time-to-value, AI without complexity), best angle doubled the response rate.",
            "Automated acquisition pipeline via n8n + Claude API: lead qualification, follow-ups and CRM tracking with zero manual touch."
          ]
        },
        {
          id: "content-engine",
          tag: "AI · Automation · n8n",
          title: "Content Engine",
          subtitle: "AI content automation pipeline for B2B",
          description: "AI pipeline built on n8n: one topic in, 4 publications out (blog, LinkedIn, Instagram, visual) in under 5 minutes. Claude writes, GPT Image generates visuals, everything published automatically with a channel-adapted brand voice.",
          learning: "Automating content production taught me to systematize creativity: encoding editorial quality as a constraint rather than an intuition, and understanding where human oversight remains essential.",
          skills: ["n8n workflows", "Claude & GPT API", "GPT Image", "Prompt engineering", "Brand voice as a system", "Multi-channel publishing", "No-code orchestration"],
          metrics: [
            { value: "12+", label: "posts / week" },
            { value: "85%", label: "time saved vs manual" },
            { value: "4", label: "automated channels" },
            { value: "5min", label: "topic → publication" }
          ]
        }
      ]
    },
    skills: {
      sectionLabel: "Skills",
      sectionTitle: "Key competencies",
      categories: [
        {
          title: "AI & agents",
          icon: "Zap",
          items: ["Claude API · Gemini · OpenAI", "AI agents (H Company)", "Prompt engineering", "Guardrails & model testing", "Text classification"]
        },
        {
          title: "Data",
          icon: "TrendingUp",
          items: ["Python", "Supabase · PostgreSQL", "Google Sheets", "Reporting & dashboards", "Data quality", "KPI analysis"]
        },
        {
          title: "Automation",
          icon: "Target",
          items: ["n8n", "APIs & integrations", "Workflows versioned in TypeScript", "Process mapping"]
        },
        {
          title: "Product",
          icon: "Target",
          items: ["Value proposition", "User understanding", "Positioning", "Go-to-market"]
        },
        {
          title: "Marketing & content",
          icon: "Pen",
          items: ["Copywriting", "Landing pages", "A/B testing", "Google Ads / Meta Ads", "Storytelling"]
        }
      ],
      languagesTitle: "Languages",
      languages: [
        { lang: "Français", level: "C2" },
        { lang: "Español", level: "C2" },
        { lang: "English", level: "B2" }
      ]
    },
    experience: {
      sectionLabel: "Background",
      sectionTitle: "Education & Experience",
      types: { education: "Education", job: "Experience", project: "Project" },
      jobsTitle: "Professional experience",
      educationTitle: "Education",
      items: [
        {
          type: "education",
          year: "2026-2028",
          title: "MSc AI Applied to Business",
          organization: "Eugenia School",
          location: "Paris",
          description: "Two-year MSc focused on AI applied to operations, data and change management, built for work-study (4 days at the company, 1 day at school).",
          missions: [
            "n8n course: Kivora, a customer support triage workflow on a use case provided by Wesype. 10 out of 10 tickets at the expected level in a live run.",
            "Build The Future hackathon with H Company (Nov 16-20, 2026): CTO of team 14 on Ghost, an app that learns a task by watching it and has AI agents redo it.",
            "Curriculum: AI applied to operations, data and change management."
          ],
          tags: ["Applied AI", "AI agents", "n8n", "Data"],
          current: true
        },
        {
          type: "job",
          year: "2025-present",
          title: "Co-founder, Product & Growth Marketing",
          organization: "Automa · AI agency for French SMEs",
          location: "Paris, France",
          description: "Co-founded an agency that helps French SMEs adopt AI, from building the offer to acquiring clients, in short test-and-measure cycles.",
          missions: [
            "Full B2B offer in under 2 months: value proposition, pricing, landing page, sales scripts.",
            "Prospecting: 3 cold email angles tested (immediate ROI, time-to-value, AI without complexity); the best one doubled the response rate.",
            "Automated acquisition pipeline with n8n and the Claude API: lead qualification, follow-ups and CRM tracking with no manual touch.",
            "Weekly tracking of acquisition KPIs (CTR, CPC, CPL, ROAS) to pick the next test."
          ],
          takeaway: "Test fast, measure honestly, iterate: the first angle is almost never the right one.",
          tags: ["n8n", "Claude API", "Growth", "KPIs", "A/B testing"],
          current: true
        },
        {
          type: "job",
          year: "Sept. 2025-present",
          title: "Sales Advisor",
          organization: "Castorama",
          location: "Paris, France",
          description: "Advice and sales on complex home improvement projects, in a store that serves about 950 customers a day.",
          missions: [
            "Supporting high-value projects (about €1,700 on average), from the need to the purchase decision.",
            "Spotting recurring purchase barriers and turning objections into value arguments.",
            "Direct observation of customer behavior: what blocks, what convinces, what reassures."
          ],
          takeaway: "Barriers spotted on the shop floor become raw material for messaging and copywriting.",
          tags: ["Customer relations", "Objection analysis", "Consultative selling"],
          current: true
        },
        {
          type: "education",
          year: "2025",
          title: "Erasmus Exchange, 1st Prize",
          organization: "Universidad de Castilla-La Mancha",
          location: "Spain",
          description: "Erasmus semester in international marketing and negotiation in a multicultural environment.",
          missions: [
            "1st student prize: strategic recommendation to reach Gen Z for a beer brand.",
            "Target analysis, positioning and activation plan, presented to the brand's management.",
            "Negotiation in a multicultural environment."
          ],
          tags: ["Marketing strategy", "Gen Z", "Negotiation"],
          current: false
        },
        {
          type: "job",
          year: "2024-2025",
          title: "Sports Sales Associate",
          organization: "Décathlon · National strategies pilot store",
          location: "Porte de Montreuil, Paris",
          description: "Sales and technical advice in a pilot store where the brand tests its national commercial strategies before rolling them out.",
          missions: [
            "Technical advice to 60 to 100 customers a day.",
            "Field feedback on the new merchandising approaches tested in the store.",
            "Reading purchase behavior by customer segment."
          ],
          takeaway: "Test-and-learn at scale: an idea is measured in one store before it goes everywhere.",
          tags: ["Test & learn", "Omnichannel retail", "Technical advice"],
          current: false
        },
        {
          type: "job",
          year: "2024",
          title: "Energy Renovation Advisor",
          organization: "Groupe Enervy",
          location: "France",
          description: "Supporting homeowners in their energy renovation projects.",
          missions: [
            "Advice on the right solutions for each home.",
            "Explaining state subsidies (MaPrimeRénov') to make the decision easier."
          ],
          tags: ["Advisory", "Public subsidies"],
          current: false
        },
        {
          type: "education",
          year: "2022-2025",
          title: "Bachelor's in International Business Administration",
          organization: "Europe track",
          location: "France",
          description: "Multidisciplinary degree focused on international business and Europe.",
          missions: [
            "International trade, strategic marketing, international economics, European law, project management.",
            "10+ academic projects: company analyses, market studies, strategic diagnostics.",
            "Presentations in French, Spanish, English and Italian."
          ],
          tags: ["Market studies", "Project management", "Multilingual"],
          current: false
        }
      ]
    },
    contact: {
      sectionLabel: "Contact",
      title: "Let's talk",
      subtitle: "I'm looking for a two-year work-study role in AI or data, 4 days at the company / 1 day at school, in a team where models and data drive real decisions.",
      topics: "Topics: Applied AI · AI agents · Data & reporting · Data analysis · Process automation",
      availability: "AI or data work-study · 2 years · Île-de-France",
      email: "mendoza.alejandro.mh@gmail.com",
      phone: "",
      location: "Paris, France",
      linkedin: "alejandro-mendoza-hermida-",
      cta: "Send an email",
      linkedinCta: "View LinkedIn"
    },
    tools: {
      sectionLabel: "Tools",
      sectionTitle: "My daily stack",
      subtitle: "The tools I use to build AI agents, work with data and automate processes."
    }
  }
};
