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
          description: "Ali est un projet d'application de santé mentale pensé pour rendre un premier niveau d'accompagnement plus accessible. L'idée n'est pas de remplacer les professionnels, mais de faciliter l'accès à des ressources, d'orienter l'utilisateur et de réduire la friction au premier contact.",
          skills: ["Réflexion produit", "Freins utilisateurs", "UX orientée simplicité", "IA responsable", "Proposition de valeur"]
        },
        {
          id: "wander",
          tag: "Product · Mobile · UX",
          title: "Wander",
          subtitle: "Application de voyage inversé pour étudiants",
          description: "Wander aide les étudiants à trouver leur prochaine destination sans passer des heures à comparer. L'utilisateur indique ses dates, son budget et son humeur ; l'app analyse les options et propose des destinations adaptées.",
          skills: ["Product thinking", "Compréhension utilisateur", "Proposition de valeur", "Logique de recommandation", "UX mobile décision"]
        },
        {
          id: "adiccion-ddm",
          tag: "Branding · Direction artistique",
          title: "Adicción Tequila",
          subtitle: "Édition Día de Muertos",
          description: "Projet de branding autour d'une édition spéciale Día de Muertos. Le travail a porté sur le contexte culturel, les références visuelles, l'univers de marque, le packaging et plusieurs propositions de bouteilles.",
          skills: ["Direction artistique", "Branding produit", "Storytelling culturel", "Recherche visuelle", "Cohérence marque"]
        },
        {
          id: "adiccion-summer",
          tag: "Branding · Lifestyle",
          title: "Adicción Tequila",
          subtitle: "Collection été",
          description: "Exploration d'un territoire plus lifestyle : tequila, plage, soleil, matière transparente et imaginaire premium. L'objectif est de tester comment une marque peut décliner son univers selon les saisons.",
          skills: ["Direction artistique", "Branding saisonnier", "Photographie produit", "Storytelling visuel"]
        },
        {
          id: "automa",
          tag: "B2B · IA · Growth",
          title: "Automa",
          subtitle: "Agence IA pour PME",
          description: "Automa accompagne les PME dans l'automatisation de leurs tâches marketing, commerciales et opérationnelles grâce à l'IA. Travail sur le positionnement, la landing page, la prospection, le copywriting et les workflows.",
          skills: ["Construction d'offre", "Prospection B2B", "Copywriting", "Landing page", "IA appliquée au marketing", "Test & learn"]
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
          description: "Ali is a mental health application designed to make a first level of support more accessible. The idea is not to replace professionals, but to facilitate access to resources, guide users, and reduce friction at first contact.",
          skills: ["Product thinking", "User friction understanding", "Simplicity-focused UX", "Responsible AI", "Value proposition"]
        },
        {
          id: "wander",
          tag: "Product · Mobile · UX",
          title: "Wander",
          subtitle: "Reverse travel app for students",
          description: "Wander helps students find their next destination without spending hours comparing options. The user inputs their dates, budget, and mood; the app analyzes the options and suggests tailored destinations.",
          skills: ["Product thinking", "User understanding", "Clear value proposition", "Recommendation logic", "Decision-focused UX"]
        },
        {
          id: "adiccion-ddm",
          tag: "Branding · Art Direction",
          title: "Adicción Tequila",
          subtitle: "Día de Muertos edition",
          description: "Branding project for a special Día de Muertos edition. The work focused on cultural context, visual references, brand universe, packaging, and several bottle concepts.",
          skills: ["Art direction", "Product branding", "Cultural storytelling", "Visual research", "Brand consistency"]
        },
        {
          id: "adiccion-summer",
          tag: "Branding · Lifestyle",
          title: "Adicción Tequila",
          subtitle: "Summer collection",
          description: "Exploration of a more lifestyle territory: tequila, beach, sun, transparent material, and premium imagination. The goal is to test how a brand can adapt its universe across seasons.",
          skills: ["Art direction", "Seasonal branding", "Product photography", "Visual storytelling"]
        },
        {
          id: "automa",
          tag: "B2B · AI · Growth",
          title: "Automa",
          subtitle: "AI agency for SMEs",
          description: "Automa helps SMEs automate their marketing, sales, and operational tasks using AI. Work on positioning, landing page, B2B prospecting, copywriting, and workflows.",
          skills: ["Offer building", "B2B prospecting", "Copywriting", "Landing page", "Applied AI marketing", "Test & learn"]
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
    }
  }
};
