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
      badge: "Recherche alternance · Septembre 2026",
      name1: "Alejandro",
      name2: "Mendoza",
      name3: "Hermida",
      title: "Portfolio marketing, IA & projets digitaux",
      subtitle: "Product marketing · Brand · Growth B2B · Automation IA",
      location: "Paris, France",
      languages: "FR · ES · EN",
      school: "M1 Marketing & Technologies Digitales · Paris-Panthéon-Assas",
      cta1: "Voir les projets",
      cta2: "Me contacter"
    },
    about: {
      sectionLabel: "À propos",
      text: "Je suis Alejandro Mendoza Hermida, étudiant en M1 Marketing & Technologies Digitales à Paris-Panthéon-Assas. Ce portfolio rassemble quelques projets personnels construits autour du marketing, de l'IA, du produit digital et de la création de marque. Ils montrent ma manière de travailler : partir d'un besoin, clarifier une proposition de valeur, tester des idées, utiliser les outils disponibles et améliorer progressivement.",
      processTitle: "Ma façon de travailler",
      steps: [
        { number: "01", title: "Comprendre le besoin", desc: "Identifier le problème réel derrière la demande" },
        { number: "02", title: "Clarifier la cible", desc: "Définir qui on adresse et ce qui les motive" },
        { number: "03", title: "Formuler une prop. de valeur", desc: "Construire un message qui résonne et convertit" },
        { number: "04", title: "Tester un message", desc: "Lancer vite, mesurer l'impact, itérer" },
        { number: "05", title: "Mesurer & améliorer", desc: "Analyser les résultats et optimiser en continu" }
      ]
    },
    projects: {
      sectionLabel: "Projets",
      skillsLabel: "Compétences montrées",
      items: [
        {
          id: "ali",
          tag: "Product · UX · IA",
          title: "Ali",
          subtitle: "Application de santé mentale avec assistant IA",
          description: "Ali est une application de santé mentale conçue pour réduire la friction au premier contact avec un professionnel. Le projet part d'un constat : la majorité des personnes qui ont besoin d'aide ne franchissent jamais la première étape. L'assistant IA guide l'utilisateur, répond à ses premières questions et l'oriente vers des ressources adaptées — sans jamais prétendre remplacer un thérapeute.",
          skills: ["Réflexion produit", "Freins utilisateurs", "UX orientée simplicité", "IA responsable", "Proposition de valeur"]
        },
        {
          id: "wander",
          tag: "Product · Mobile · UX",
          title: "Wander",
          subtitle: "Application de voyage inversé pour étudiants",
          description: "Wander inverse la logique des apps de voyage. Au lieu de parcourir des listes infinies, l'utilisateur entre trois paramètres — dates, budget, humeur — et l'app recommande des destinations parfaitement adaptées. L'objectif : transformer une décision complexe et paralysante en expérience fluide et rapide, spécialement pensée pour les étudiants.",
          skills: ["Product thinking", "Compréhension utilisateur", "Proposition de valeur", "Logique de recommandation", "UX mobile décision"]
        },
        {
          id: "adiccion-ddm",
          tag: "Branding · Direction artistique",
          title: "Adicción Tequila",
          subtitle: "Édition Día de Muertos",
          description: "Direction artistique d'une édition collector Día de Muertos. Travail approfondi sur les codes visuels de la fête des morts mexicaine et leur traduction en univers de marque premium : contexte culturel, motifs floraux, couleurs saturées. Plusieurs propositions développées, du prototype en argile jusqu'à la direction graphique finale.",
          skills: ["Direction artistique", "Branding produit", "Storytelling culturel", "Recherche visuelle", "Cohérence marque"]
        },
        {
          id: "adiccion-summer",
          tag: "Branding · Lifestyle",
          title: "Adicción Tequila",
          subtitle: "Collection été",
          description: "Exploration d'un territoire lifestyle estival pour décliner l'univers Adicción Tequila selon les saisons. Tequila, plage, soleil couchant, matière transparente — l'ambiance est légère et premium. Ce projet explore comment une marque à identité forte peut adapter son ton et ses codes visuels sans perdre la cohérence de son territoire.",
          skills: ["Direction artistique", "Branding saisonnier", "Photographie produit", "Storytelling visuel"]
        },
        {
          id: "automa",
          tag: "B2B · IA · Growth",
          title: "Automa",
          subtitle: "Agence IA pour PME",
          description: "Automa est une agence IA que j'ai co-fondée pour aider les PME françaises à automatiser leurs processus. En moins de 2 mois : offre B2B complète, landing page, scripts de prospection et workflows n8n + Claude API. J'ai géré l'intégralité du marketing — copywriting, tests d'angles de conversion, analyse des KPIs d'acquisition (CTR, CPC, CPL, ROAS).",
          skills: ["Construction d'offre", "Prospection B2B", "Copywriting", "Landing page", "IA appliquée au marketing", "Test & learn"]
        },
        {
          id: "content-engine",
          tag: "Automation · IA · n8n",
          title: "Content Engine",
          subtitle: "Pipeline IA d'automatisation de contenu B2B",
          description: "Une usine de contenu autonome construite sur n8n qui transforme une simple thématique en publications multi-canal. Le pipeline orchestre Claude pour la rédaction, GPT Image pour les visuels et programme automatiquement les sorties (blog, LinkedIn, Instagram). Conçu pour des PME qui veulent une présence constante sans dédier d'équipe. Chaque étape — recherche, ton de marque, génération, validation, publication — est paramétrable via une interface no-code.",
          skills: ["n8n workflows", "Claude & GPT API", "GPT Image", "Prompt engineering", "Brand voice as a system", "Multi-channel publishing", "No-code orchestration"],
          metrics: [
            { value: "12+", label: "publications / semaine" },
            { value: "85%", label: "temps gagné" },
            { value: "4", label: "canaux automatisés" },
            { value: "0", label: "intervention manuelle" }
          ]
        }
      ]
    },
    skills: {
      sectionLabel: "Compétences",
      sectionTitle: "Compétences mobilisées",
      categories: [
        {
          title: "Marketing digital",
          icon: "TrendingUp",
          color: "#FF5E3A",
          items: ["Landing pages", "Google Ads / Meta Ads", "Email marketing", "A/B testing", "Analyse de conversion"]
        },
        {
          title: "Product marketing",
          icon: "Target",
          color: "#8B5CF6",
          items: ["Proposition de valeur", "Compréhension utilisateur", "Positionnement", "Go-to-market", "Messages de conversion"]
        },
        {
          title: "Brand & contenu",
          icon: "Pen",
          color: "#06B6D4",
          items: ["Copywriting", "Storytelling", "Ton de voix", "Identité de marque", "Social media"]
        },
        {
          title: "IA & automation",
          icon: "Zap",
          color: "#10B981",
          items: ["n8n · Claude API · ChatGPT", "Prompt engineering", "Workflows marketing", "Automatisation de contenu", "APIs & intégrations"]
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
          year: "À partir de sept. 2026",
          title: "M1 Marketing & Technologies Digitales (apprentissage)",
          organization: "Paris-Panthéon-Assas / Efrei",
          location: "Paris, France",
          description: "Formation hybride : marketing, communication (Assas) + technologies numériques, data mining, web analytics, développement (Efrei). Rythme 2j université / 3j entreprise.",
          upcoming: true,
          current: false
        },
        {
          type: "job",
          year: "2025 — présent",
          title: "Co-fondateur — Product & Growth Marketing",
          organization: "Automa · Agence IA pour PME françaises",
          location: "Paris, France",
          description: "Lancement d'une offre B2B complète (proposition de valeur, pricing, landing page, scripts) en moins de 2 mois. Tests d'angles de conversion, cold emails, optimisation du CPL. Déploiement de workflows n8n + Claude API pour automatiser la prospection. Analyse des KPIs d'acquisition (CTR, CPC, CPL, ROAS).",
          current: true
        },
        {
          type: "job",
          year: "Sept. 2025 — présent",
          title: "Conseiller de vente",
          organization: "Castorama",
          location: "Paris, France",
          description: "Accompagnement commercial dans un magasin à fort trafic (950 clients/jour) pour des projets de rénovation complexes (panier moyen ~1 700 €). Conseil personnalisé, traitement des objections, sécurisation des décisions d'achat.",
          current: true
        },
        {
          type: "education",
          year: "2025",
          title: "Mobilité Erasmus — 1er prix étudiant",
          organization: "Universidad de Castilla-La Mancha",
          location: "Espagne",
          description: "Marketing commerce international, négociation en environnement multiculturel. 1er prix : recommandation stratégique pour toucher la Gen Z pour une marque de bière (analyse cible, positionnement, plan d'activation, présentation à la direction).",
          current: false
        },
        {
          type: "job",
          year: "2024 — 2025",
          title: "Vendeur sport omni-commerçant",
          organization: "Décathlon — Magasin test stratégies nationales",
          location: "Porte de Montreuil, Paris",
          description: "Conseil technique à 60-100 clients/jour dans un magasin pilote pour tester des stratégies commerciales nationales. Contribution directe aux feedbacks merchandising. Gestion opérationnelle du rayon.",
          current: false
        },
        {
          type: "education",
          year: "2022 — 2025",
          title: "Licence Administration & Échanges Internationaux",
          organization: "Parcours Europe",
          location: "France",
          description: "Commerce international, Marketing stratégique, Économie internationale, Droit européen, Gestion de projet. 10+ travaux académiques (analyses d'entreprises, études de marché, diagnostics stratégiques). Présentations en FR / ES / EN / IT.",
          current: false
        }
      ]
    },
    contact: {
      sectionLabel: "Contact",
      title: "Parlons-en",
      subtitle: "Je recherche une alternance à partir de septembre 2026 dans un environnement où je pourrais apprendre en produisant.",
      topics: "Sujets : Product marketing · Marketing digital · Growth B2B · IA appliquée au marketing · Automation · Brand marketing",
      availability: "Disponible à partir de septembre 2026",
      email: "mendoza.alejandro.mh@gmail.com",
      phone: "07 65 57 13 38",
      location: "Paris, France",
      linkedin: "alejandro-mendoza-hermida",
      cta: "Envoyer un email",
      linkedinCta: "Voir LinkedIn"
    },
    tools: {
      sectionLabel: "Outils",
      sectionTitle: "Mon stack au quotidien",
      subtitle: "Les logiciels et plateformes que j'utilise pour concevoir, automatiser et faire grandir des projets."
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
      badge: "Looking for an internship · September 2026",
      name1: "Alejandro",
      name2: "Mendoza",
      name3: "Hermida",
      title: "Marketing, AI & digital projects portfolio",
      subtitle: "Product marketing · Brand · B2B Growth · AI Automation",
      location: "Paris, France",
      languages: "FR · ES · EN",
      school: "M1 Marketing & Digital Technologies · Paris-Panthéon-Assas",
      cta1: "See projects",
      cta2: "Get in touch"
    },
    about: {
      sectionLabel: "About",
      text: "I'm Alejandro Mendoza Hermida, a Master's student in Marketing & Digital Technologies at Paris-Panthéon-Assas. This portfolio brings together personal projects built around marketing, AI, digital product, and brand creation. They reflect my way of working: starting from a need, clarifying a value proposition, testing ideas, using available tools, and improving progressively.",
      processTitle: "How I work",
      steps: [
        { number: "01", title: "Understand the need", desc: "Identify the real problem behind the request" },
        { number: "02", title: "Clarify the target", desc: "Define who we're addressing and what motivates them" },
        { number: "03", title: "Build a value prop", desc: "Craft a message that resonates and converts" },
        { number: "04", title: "Test a message", desc: "Launch fast, measure impact, iterate" },
        { number: "05", title: "Measure & improve", desc: "Analyze results and optimize continuously" }
      ]
    },
    projects: {
      sectionLabel: "Projects",
      skillsLabel: "Skills demonstrated",
      items: [
        {
          id: "ali",
          tag: "Product · UX · AI",
          title: "Ali",
          subtitle: "Mental health app with AI assistant",
          description: "Ali is a mental health app designed to reduce friction at the first contact with a professional. The idea starts from a simple observation: most people who need help never take the first step. The AI assistant guides the user, answers their initial questions, and directs them to appropriate resources — without ever claiming to replace a therapist.",
          skills: ["Product thinking", "User friction understanding", "Simplicity-focused UX", "Responsible AI", "Value proposition"]
        },
        {
          id: "wander",
          tag: "Product · Mobile · UX",
          title: "Wander",
          subtitle: "Reverse travel app for students",
          description: "Wander inverts the logic of travel apps. Instead of scrolling through endless lists, the user enters three parameters — dates, budget, mood — and the app recommends perfectly tailored destinations. The goal: turn a complex, paralyzing decision into a smooth, fast experience, specifically designed for students.",
          skills: ["Product thinking", "User understanding", "Clear value proposition", "Recommendation logic", "Decision-focused UX"]
        },
        {
          id: "adiccion-ddm",
          tag: "Branding · Art Direction",
          title: "Adicción Tequila",
          subtitle: "Día de Muertos edition",
          description: "Art direction for a Día de Muertos collector edition. Deep work on the visual codes of the Mexican celebration and their translation into a premium brand universe: cultural context, floral motifs, saturated colors. Multiple concepts developed, from clay prototype to final graphic direction.",
          skills: ["Art direction", "Product branding", "Cultural storytelling", "Visual research", "Brand consistency"]
        },
        {
          id: "adiccion-summer",
          tag: "Branding · Lifestyle",
          title: "Adicción Tequila",
          subtitle: "Summer collection",
          description: "Exploration of a summer lifestyle territory for Adicción Tequila. Tequila, beach, setting sun, transparent material — the mood is light and premium. This project explores how a brand with a strong identity can adapt its tone and visual codes without losing the coherence of its territory.",
          skills: ["Art direction", "Seasonal branding", "Product photography", "Visual storytelling"]
        },
        {
          id: "automa",
          tag: "B2B · AI · Growth",
          title: "Automa",
          subtitle: "AI agency for SMEs",
          description: "Automa is an AI agency I co-founded to help French SMEs automate their processes. In under 2 months: complete B2B offer, landing page, prospecting scripts, and n8n + Claude API workflows. I managed all the marketing — copywriting, conversion angle testing, acquisition KPI analysis (CTR, CPC, CPL, ROAS).",
          skills: ["Offer building", "B2B prospecting", "Copywriting", "Landing page", "Applied AI marketing", "Test & learn"]
        },
        {
          id: "content-engine",
          tag: "Automation · AI · n8n",
          title: "Content Engine",
          subtitle: "AI content automation pipeline for B2B",
          description: "An autonomous content factory built on n8n that turns a single topic into multi-channel publications. The pipeline orchestrates Claude for copywriting, GPT Image for visuals, and automatically schedules outputs (blog, LinkedIn, Instagram). Designed for SMEs that want consistent presence without a dedicated team. Every step — research, brand voice, generation, review, publishing — is configurable through a no-code interface.",
          skills: ["n8n workflows", "Claude & GPT API", "GPT Image", "Prompt engineering", "Brand voice as a system", "Multi-channel publishing", "No-code orchestration"],
          metrics: [
            { value: "12+", label: "posts / week" },
            { value: "85%", label: "time saved" },
            { value: "4", label: "automated channels" },
            { value: "0", label: "manual touch" }
          ]
        }
      ]
    },
    skills: {
      sectionLabel: "Skills",
      sectionTitle: "Key competencies",
      categories: [
        {
          title: "Digital marketing",
          icon: "TrendingUp",
          color: "#FF5E3A",
          items: ["Landing pages", "Google Ads / Meta Ads", "Email marketing", "A/B testing", "Conversion analysis"]
        },
        {
          title: "Product marketing",
          icon: "Target",
          color: "#8B5CF6",
          items: ["Value proposition", "User understanding", "Positioning", "Go-to-market", "Conversion messaging"]
        },
        {
          title: "Brand & content",
          icon: "Pen",
          color: "#06B6D4",
          items: ["Copywriting", "Storytelling", "Brand voice", "Brand identity", "Social media"]
        },
        {
          title: "AI & automation",
          icon: "Zap",
          color: "#10B981",
          items: ["n8n · Claude API · ChatGPT", "Prompt engineering", "Marketing workflows", "Content automation", "APIs & integrations"]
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
          year: "From Sept. 2026",
          title: "M1 Marketing & Digital Technologies (apprenticeship)",
          organization: "Paris-Panthéon-Assas / Efrei",
          location: "Paris, France",
          description: "Hybrid program: marketing & communication (Assas) + digital technologies, data mining, web analytics, development (Efrei). 2 days university / 3 days company rhythm.",
          upcoming: true,
          current: false
        },
        {
          type: "job",
          year: "2025 — present",
          title: "Co-founder — Product & Growth Marketing",
          organization: "Automa · AI Agency for French SMEs",
          location: "Paris, France",
          description: "Launched a comprehensive B2B offer (value prop, pricing, landing page, scripts) in under 2 months. Tested conversion angles, cold emails, optimized CPL. Deployed n8n + Claude API workflows to automate prospecting. Tracked acquisition KPIs (CTR, CPC, CPL, ROAS).",
          current: true
        },
        {
          type: "job",
          year: "Sept. 2025 — present",
          title: "Sales Advisor",
          organization: "Castorama",
          location: "Paris, France",
          description: "Commercial support in a high-traffic store (950 customers/day) for complex renovation projects (avg basket ~€1,700). Personalized advice, objection handling, and securing purchase decisions.",
          current: true
        },
        {
          type: "education",
          year: "2025",
          title: "Erasmus Exchange — 1st Prize",
          organization: "Universidad de Castilla-La Mancha",
          location: "Spain",
          description: "International marketing, multicultural negotiation. 1st prize: strategic recommendation to reach Gen Z for a beer brand (target analysis, positioning, activation plan, presentation to management).",
          current: false
        },
        {
          type: "job",
          year: "2024 — 2025",
          title: "Sports Sales Associate",
          organization: "Décathlon — National Strategies Pilot Store",
          location: "Porte de Montreuil, Paris",
          description: "Technical advice to 60-100 customers/day in a pilot store testing national commercial strategies. Direct contribution to merchandising feedback. Department operations management.",
          current: false
        },
        {
          type: "education",
          year: "2022 — 2025",
          title: "Bachelor in Administration & International Affairs",
          organization: "European Pathway",
          location: "France",
          description: "International trade, strategic marketing, international economics, European law, project management. 10+ academic projects (company analyses, market studies, strategic diagnostics). Presentations in FR / ES / EN / IT.",
          current: false
        }
      ]
    },
    contact: {
      sectionLabel: "Contact",
      title: "Let's talk",
      subtitle: "I'm looking for an internship starting September 2026 in an environment where I can learn by doing.",
      topics: "Topics: Product marketing · Digital marketing · B2B Growth · Applied AI marketing · Automation · Brand marketing",
      availability: "Available from September 2026",
      email: "mendoza.alejandro.mh@gmail.com",
      phone: "07 65 57 13 38",
      location: "Paris, France",
      linkedin: "alejandro-mendoza-hermida",
      cta: "Send an email",
      linkedinCta: "View LinkedIn"
    },
    tools: {
      sectionLabel: "Tools",
      sectionTitle: "My daily stack",
      subtitle: "The software and platforms I use to design, automate, and grow projects."
    }
  }
};
