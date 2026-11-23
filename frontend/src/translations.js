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
      title: "Automatisation, IA & projets digitaux",
      subtitle: "Automatisation · Données · IA appliquée aux opérations",
      location: "Paris, France",
      languages: "FR · ES · EN",
      school: "MSc IA appliquée au business · en alternance",
      headline: ["J'automatise", "le travail que", "personne ne voit"],
      scroll: "Défiler pour découvrir",
      principlesLabel: "Ma façon de travailler",
      workLabel: "Projets",
      backgroundLabel: "Parcours",
      cta1: "Voir les projets",
      cta2: "Me contacter"
    },
    about: {
      sectionLabel: "À propos",
      text: "Je suis Alejandro Mendoza Hermida. J'ai une licence en Administration et Échanges Internationaux, trois ans de vente en magasin (Décathlon, dans un point de vente pilote sur l'omnicanal, puis Castorama), et je construis depuis deux ans des automatisations pour de petites structures. Ce croisement n'est pas un hasard. La plupart des projets d'automatisation n'échouent pas pour des raisons techniques : ils échouent parce que personne n'a demandé à l'équipe concernée comment elle travaille vraiment. J'ai été de ce côté-là du problème, en rayon, avec des outils décidés ailleurs. Je démarre un MSc en IA appliquée au business, en alternance sur deux ans.",
      processTitle: "Ma façon de travailler",
      steps: [
        { number: "01", title: "Comprendre le besoin", desc: "Avant de produire quoi que ce soit, chercher le vrai problème, pas celui qu'on formule en premier." },
        { number: "02", title: "Clarifier la cible", desc: "Qui parle, à qui, dans quel contexte. Le bon message pour la mauvaise personne ne convertit pas." },
        { number: "03", title: "Formuler la valeur", desc: "Trouver la phrase qui fait comprendre en 5 secondes pourquoi c'est fait pour cette personne." },
        { number: "04", title: "Tester vite", desc: "Lancer imparfait, observer ce qui se passe vraiment, corriger. Pas itérer dans le vide." },
        { number: "05", title: "Mesurer & ajuster", desc: "Les KPIs indiquent où creuser ensuite : pas une finalité, un point de départ pour le prochain cycle." }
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
          subtitle: "Voir le travail. Faire disparaître la corvée.",
          description: "Ghost observe le travail à l'écran, repère la tâche répétitive que plus personne ne voit, puis la fait exécuter par l'agent de H Company devant le client, chrono à l'appui. Cas de preuve : une agence immobilière qui recopie chaque annonce sur 3 sites sans passerelle. 12 minutes à la main, 99 secondes pour l'agent, vérifié sur les 3 sites. En tant que CTO de l'équipe 14, j'ai construit le recorder (capture limitée aux logiciels autorisés, floutage en local) et la boucle de preuve : l'agent H remplit les formulaires, notre code mesure la durée et relit les sites pour vérifier, jamais d'après ce que l'agent déclare.",
          learning: "Un agent qui dit « c'est publié » n'a rien prouvé. J'ai appris à séparer ce que l'IA déclare de ce que le code vérifie, à piéger l'agent avec de fausses annonces pour mesurer ses refus, et à afficher honnêtement ce qui est réel et ce qui est simulé.",
          skills: ["Agents IA (H Company)", "Python", "OCR & floutage local", "Supabase", "Vérification automatique", "Next.js · Vercel", "Lead technique"],
          metrics: [
            { value: "99 s", label: "au lieu de 12 min à la main" },
            { value: "3/3", label: "sites vérifiés par notre code" },
            { value: "205 h", label: "récupérables par an (agence)" },
            { value: "0,10 $", label: "par exécution de l'agent" }
          ],
          images: ["/assets/ghost/ghost-dashboard.png", "/assets/ghost/ghost-architecture.png"],
          links: [
            { label: "Code sur GitHub", href: "https://github.com/kudozinho/Team_14_Eugenia" },
            { label: "Site de test", href: "https://ghost-portail-c.vercel.app/publier" }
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
          id: "adiccion-ddm",
          tag: "Branding · Direction artistique",
          title: "Adicción Tequila",
          subtitle: "Édition Día de Muertos",
          description: "Direction artistique d'une édition collector autour de la fête des morts mexicaine. Du prototype en argile jusqu'à la direction graphique finale : un travail approfondi sur les codes culturels de Día de Muertos et leur traduction en univers de marque premium.",
          learning: "Un exercice de rigueur culturelle : comment s'approprier des codes symboliques forts sans les trahir, et les traduire en identité visuelle cohérente qui reste fidèle au territoire d'origine.",
          skills: ["Direction artistique", "Branding produit", "Storytelling culturel", "Recherche visuelle", "Cohérence marque"]
        },
        {
          id: "adiccion-summer",
          tag: "Branding · Lifestyle",
          title: "Adicción Tequila",
          subtitle: "Collection été",
          description: "Extension estivale de l'univers Adicción Tequila : tequila, plage, soleil couchant, matière transparente. Une déclinaison saisonnière légère et premium qui explore comment adapter le territoire d'une marque sans perdre son essence.",
          learning: "J'ai appris ce qu'est vraiment la flexibilité créative : changer le ton et les codes visuels d'une saison à l'autre tout en restant reconnaissable, la contrainte de la cohérence comme moteur créatif.",
          skills: ["Direction artistique", "Branding saisonnier", "Photographie produit", "Storytelling visuel"]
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
          tag: "Automation · IA · n8n",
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
        },
        {
          id: "immo-pilot",
          tag: "B2B · IA · SaaS",
          title: "Immo Pilot",
          subtitle: "Agent IA multi-tenant pour agences immobilières",
          description: "Agent IA pensé pour plusieurs agences immobilières à la fois : qualification des demandes entrantes, réponses automatisées aux questions courantes, transmission structurée des leads qualifiés à l'agence concernée. Architecture multi-tenant : un seul système à faire évoluer, plutôt qu'une instance à reconstruire pour chaque client.",
          learning: "Concevoir pour plusieurs clients en même temps m'a appris à séparer ce qui est spécifique à une agence de ce qui est commun à toutes, et à construire une architecture qui tient quand le nombre de tenants augmente, pas seulement quand il y en a un.",
          skills: ["Architecture multi-tenant", "Agents IA", "Qualification de leads", "n8n", "Claude API"]
        }
      ]
    },
    skills: {
      sectionLabel: "Compétences",
      sectionTitle: "Compétences mobilisées",
      categories: [
        {
          title: "IA & automation",
          icon: "Zap",
          color: "#10B981",
          items: ["n8n · Claude API · ChatGPT", "Prompt engineering", "Workflows marketing", "Automatisation de contenu", "APIs & intégrations"]
        },
        {
          title: "Données & opérations",
          icon: "TrendingUp",
          color: "#0886a8",
          items: ["Reporting", "Tableaux de bord", "Qualité de données", "Cartographie de process"]
        },
        {
          title: "Product",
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
          title: "Marketing digital",
          icon: "TrendingUp",
          color: "#FF5E3A",
          items: ["Landing pages", "Google Ads / Meta Ads", "Email marketing", "A/B testing", "Analyse de conversion"]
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
          title: "MSc IA appliquée au business (alternance)",
          organization: "MSc IA appliquée au business",
          location: "Île-de-France",
          description: "MSc en alternance sur deux ans, rythme 4 jours entreprise / 1 jour école. IA appliquée aux opérations, à la donnée et à la conduite du changement.",
          upcoming: true,
          current: false
        },
        {
          type: "job",
          year: "2025-présent",
          title: "Co-fondateur, Product & Growth Marketing",
          organization: "Automa · Agence IA pour PME françaises",
          location: "Paris, France",
          description: "Lancement d'une offre B2B complète (proposition de valeur, pricing, landing page, scripts) en moins de 2 mois. Tests d'angles de conversion, cold emails, optimisation du CPL. Déploiement de workflows n8n + Claude API pour automatiser la prospection. Analyse des KPIs d'acquisition (CTR, CPC, CPL, ROAS).",
          current: true
        },
        {
          type: "job",
          year: "Sept. 2025-présent",
          title: "Conseiller de vente",
          organization: "Castorama",
          location: "Paris, France",
          description: "Accompagnement à l'achat sur des projets complexes (panier moyen ~1 700 €) auprès de 950 clients/jour. Identification des freins récurrents à la décision d'achat et reformulation des objections en arguments de valeur. Terrain d'observation direct du comportement client : ce qui bloque, ce qui convainc, ce qui rassure, des insights directement transposables en messaging et en copywriting.",
          marketingInsight: "Freins client identifiés → matière première pour le messaging et le copywriting",
          current: true
        },
        {
          type: "education",
          year: "2025",
          title: "Mobilité Erasmus, 1er prix étudiant",
          organization: "Universidad de Castilla-La Mancha",
          location: "Espagne",
          description: "Marketing commerce international, négociation en environnement multiculturel. 1er prix : recommandation stratégique pour toucher la Gen Z pour une marque de bière (analyse cible, positionnement, plan d'activation, présentation à la direction).",
          current: false
        },
        {
          type: "job",
          year: "2024-2025",
          title: "Vendeur sport omni-commerçant",
          organization: "Décathlon - Magasin test stratégies nationales",
          location: "Porte de Montreuil, Paris",
          description: "Conseil technique auprès de 60-100 clients/jour dans un magasin pilote servant à tester les stratégies commerciales nationales de l'enseigne. Participation directe aux remontées terrain sur les nouvelles approches merchandising : une exposition concrète à la logique de test-and-learn à grande échelle et à la lecture des comportements d'achat par segment.",
          marketingInsight: "Exposition au test-and-learn à grande échelle, lecture des comportements d'achat par segment",
          current: false
        },
        {
          type: "job",
          year: "2024",
          title: "Conseiller rénovation énergétique",
          organization: "Groupe Enervy",
          location: "France",
          description: "Accompagnement de particuliers dans leurs projets de rénovation énergétique. Conseil sur les solutions adaptées et les aides de l'État (MaPrimeRénov') pour faciliter la décision d'achat.",
          current: false
        },
        {
          type: "education",
          year: "2022-2025",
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
      subtitle: "Je recherche une alternance sur deux ans, rythme 4 jours entreprise / 1 jour école, dans un environnement où l'automatisation et la donnée font la différence.",
      topics: "Sujets : Automatisation des process · Données & reporting · IA appliquée aux opérations · Agents IA · Supply chain & retail",
      availability: "Alternance sur deux ans · Île-de-France",
      email: "alejomendozahermida@gmail.com",
      phone: "",
      location: "Paris, France",
      linkedin: "alejandro-mendoza-hermida-",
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
      badge: "Looking for a work-study role · 2 years · Île-de-France",
      name1: "Alejandro",
      name2: "Mendoza",
      name3: "Hermida",
      title: "Automation, AI & digital projects",
      subtitle: "Automation · Data · AI applied to operations",
      location: "Paris, France",
      languages: "FR · ES · EN",
      school: "MSc AI Applied to Business · Work-study program",
      headline: ["I automate", "the work that", "nobody sees"],
      scroll: "Scroll to discover",
      principlesLabel: "How I work",
      workLabel: "Work",
      backgroundLabel: "Background",
      cta1: "See projects",
      cta2: "Get in touch"
    },
    about: {
      sectionLabel: "About",
      text: "I'm Alejandro Mendoza Hermida. I hold a Bachelor's degree in International Business Administration, three years of in-store sales (Décathlon, in a pilot store testing omnichannel strategies, then Castorama), and for the past two years I've been building automations for small businesses. That combination isn't a coincidence. Most automation projects don't fail for technical reasons: they fail because no one asked the team involved how they actually work. I've been on that side of the problem, on the shop floor, with tools decided elsewhere. I'm starting an MSc in AI Applied to Business, on a two-year work-study program.",
      processTitle: "How I work",
      steps: [
        { number: "01", title: "Understand the need", desc: "Before producing anything, find the real problem, not the one stated first." },
        { number: "02", title: "Clarify the target", desc: "Who speaks, to whom, in what context. The right message for the wrong person doesn't convert." },
        { number: "03", title: "Build the value", desc: "Find the sentence that makes someone understand in 5 seconds why this is made for them." },
        { number: "04", title: "Test fast", desc: "Launch imperfect, observe what actually happens, correct. Not iterate in a vacuum." },
        { number: "05", title: "Measure & adjust", desc: "KPIs point to where to dig next: not an end goal, a starting point for the next cycle." }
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
          subtitle: "See the work. Ghost the task.",
          description: "Ghost watches work on screen, spots the repetitive task nobody notices anymore, then has H Company's agent do it in front of the client, with a stopwatch. Proof case: a real estate agency that retypes every listing on 3 sites with no connector between them. 12 minutes by hand, 99 seconds for the agent, verified on all 3 sites. As CTO of team 14, I built the recorder (capture limited to approved apps, blurring done locally) and the proof loop: the H agent fills in the forms, our code times it and re-reads the sites to verify, never trusting what the agent claims.",
          learning: "An agent saying \"it's published\" proves nothing. I learned to separate what the AI claims from what the code verifies, to trap the agent with fake listings to measure its refusals, and to show honestly what is real and what is simulated.",
          skills: ["AI agents (H Company)", "Python", "Local OCR & blurring", "Supabase", "Automated verification", "Next.js · Vercel", "Tech lead"],
          metrics: [
            { value: "99 s", label: "instead of 12 min by hand" },
            { value: "3/3", label: "sites verified by our code" },
            { value: "205 h", label: "recoverable per year (agency)" },
            { value: "$0.10", label: "per agent run" }
          ],
          images: ["/assets/ghost/ghost-dashboard.png", "/assets/ghost/ghost-architecture.png"],
          links: [
            { label: "Code on GitHub", href: "https://github.com/kudozinho/Team_14_Eugenia" },
            { label: "Test site", href: "https://ghost-portail-c.vercel.app/publier" }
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
          id: "adiccion-ddm",
          tag: "Branding · Art Direction",
          title: "Adicción Tequila",
          subtitle: "Día de Muertos edition",
          description: "Art direction for a Día de Muertos collector edition. From clay prototype to final graphic direction: deep research into the cultural codes of the Mexican celebration and their translation into a premium brand universe.",
          learning: "A rigorous cultural exercise: how to draw from strong symbolic codes without betraying them, and translate them into a coherent visual identity that stays true to its origin.",
          skills: ["Art direction", "Product branding", "Cultural storytelling", "Visual research", "Brand consistency"]
        },
        {
          id: "adiccion-summer",
          tag: "Branding · Lifestyle",
          title: "Adicción Tequila",
          subtitle: "Summer collection",
          description: "Summer extension of the Adicción Tequila universe: tequila, beach, setting sun, transparent material. A light and premium seasonal variation exploring how to adapt a brand's territory without losing its essence.",
          learning: "I learned what creative flexibility really means: shifting tone and visual codes from one season to the next while staying recognisable, constraint as a creative driver.",
          skills: ["Art direction", "Seasonal branding", "Product photography", "Visual storytelling"]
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
          tag: "Automation · AI · n8n",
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
        },
        {
          id: "immo-pilot",
          tag: "B2B · AI · SaaS",
          title: "Immo Pilot",
          subtitle: "Multi-tenant AI agent for real estate agencies",
          description: "AI agent built to serve several real estate agencies at once: qualifying inbound requests, answering common questions automatically, and handing off structured, qualified leads to the right agency. Multi-tenant architecture: one system to evolve, instead of one instance to rebuild per client.",
          learning: "Designing for several clients at once taught me to separate what's agency-specific from what's shared across all of them, and to build an architecture that holds up as the number of tenants grows, not just when there's one.",
          skills: ["Multi-tenant architecture", "AI agents", "Lead qualification", "n8n", "Claude API"]
        }
      ]
    },
    skills: {
      sectionLabel: "Skills",
      sectionTitle: "Key competencies",
      categories: [
        {
          title: "AI & automation",
          icon: "Zap",
          color: "#10B981",
          items: ["n8n · Claude API · ChatGPT", "Prompt engineering", "Marketing workflows", "Content automation", "APIs & integrations"]
        },
        {
          title: "Data & operations",
          icon: "TrendingUp",
          color: "#0886a8",
          items: ["Reporting", "Dashboards", "Data quality", "Process mapping"]
        },
        {
          title: "Product",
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
          title: "Digital marketing",
          icon: "TrendingUp",
          color: "#FF5E3A",
          items: ["Landing pages", "Google Ads / Meta Ads", "Email marketing", "A/B testing", "Conversion analysis"]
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
          title: "MSc AI Applied to Business (work-study)",
          organization: "MSc AI Applied to Business",
          location: "Île-de-France",
          description: "Two-year work-study program, 4 days at the company / 1 day at school. AI applied to operations, data, and change management.",
          upcoming: true,
          current: false
        },
        {
          type: "job",
          year: "2025-present",
          title: "Co-founder, Product & Growth Marketing",
          organization: "Automa · AI Agency for French SMEs",
          location: "Paris, France",
          description: "Launched a comprehensive B2B offer (value prop, pricing, landing page, scripts) in under 2 months. Tested conversion angles, cold emails, optimized CPL. Deployed n8n + Claude API workflows to automate prospecting. Tracked acquisition KPIs (CTR, CPC, CPL, ROAS).",
          current: true
        },
        {
          type: "job",
          year: "Sept. 2025-present",
          title: "Sales Advisor",
          organization: "Castorama",
          location: "Paris, France",
          description: "Supporting purchase decisions on complex projects (avg basket ~€1,700) across 950 customers/day. Identifying recurring purchase barriers and turning objections into value arguments. Direct observation of customer behavior at scale: what blocks, what convinces, what reassures, insights directly applicable to messaging and copywriting.",
          marketingInsight: "Customer barriers identified → raw material for messaging and copywriting",
          current: true
        },
        {
          type: "education",
          year: "2025",
          title: "Erasmus Exchange, 1st Prize",
          organization: "Universidad de Castilla-La Mancha",
          location: "Spain",
          description: "International marketing, multicultural negotiation. 1st prize: strategic recommendation to reach Gen Z for a beer brand (target analysis, positioning, activation plan, presentation to management).",
          current: false
        },
        {
          type: "job",
          year: "2024-2025",
          title: "Sports Sales Associate",
          organization: "Décathlon - National Strategies Pilot Store",
          location: "Porte de Montreuil, Paris",
          description: "Technical advice to 60-100 customers/day in a pilot store used to test Décathlon's national commercial strategies. Direct contribution to field feedback on new merchandising approaches: concrete exposure to test-and-learn logic at scale and to reading purchase behavior by customer segment.",
          marketingInsight: "Exposure to test-and-learn at scale, reading purchase behavior by customer segment",
        },
        {
          type: "job",
          year: "2024",
          title: "Energy Renovation Advisor",
          organization: "Groupe Enervy",
          location: "France",
          description: "Supporting individuals in their energy renovation projects. Advice on suitable solutions and government subsidies (MaPrimeRénov') to facilitate purchase decisions.",
          current: false
        },
        {
          type: "education",
          year: "2022-2025",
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
      subtitle: "I'm looking for a two-year work-study program, 4 days at the company / 1 day at school, somewhere automation and data make a real difference.",
      topics: "Topics: Process automation · Data & reporting · AI applied to operations · AI agents · Supply chain & retail",
      availability: "Two-year work-study · Île-de-France",
      email: "alejomendozahermida@gmail.com",
      phone: "",
      location: "Paris, France",
      linkedin: "alejandro-mendoza-hermida-",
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
