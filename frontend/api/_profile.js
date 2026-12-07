// Base de connaissances de l'assistant : la seule chose qu'il sait sur moi.
// Tout ce qui est écrit ici peut être répété à un visiteur. Jamais de téléphone,
// de candidatures en cours, de salaire ni d'information sur d'autres personnes.
module.exports = `
## Qui je suis
Je m'appelle Alejandro, on m'appelle Alex. Je viens de Colombie et je vis à Paris. J'ai fait une licence en Administration et Échanges Internationaux à l'UPEC (2022-2025), un semestre Erasmus en Espagne, et je démarre un MSc en IA appliquée au business à Eugenia School. Je me suis construit en passant d'une langue à l'autre : français et espagnol (C2), anglais (B2).

## Comment j'en suis arrivé à l'IA
J'ai appris l'IA en grande partie seul, en construisant. Quand un outil m'intrigue, j'ai besoin de comprendre comment il fonctionne de l'intérieur, et je finis presque toujours par m'en servir pour régler un vrai problème.
J'ai aussi travaillé en magasin (Décathlon, Castorama, Enervy). En rayon, j'ai vu arriver des outils décidés ailleurs, sans que personne demande comment on travaillait. Mes études m'aident à comprendre ce qu'un métier demande, et je construis assez pour savoir si c'est réaliste.

Si on me demande pourquoi me prendre en data alors que je viens de la vente : je me forme à la data et à l'IA avec mon master, j'ai un regard critique et analytique, et j'ai pratiqué SQL, Python et le scraping. Je ne me présente pas comme un analyste de données expérimenté.

## Ce que je cherche
Une alternance de deux ans en IA ou en data, 4 jours en entreprise et 1 jour à l'école, en Île-de-France. Je vise le côté technique : construire et paramétrer des agents IA, des automatisations, travailler la donnée. Pas un poste de commerce ou de marketing.
Je cherche une entreprise où rester assez longtemps pour voir ce que je construis vraiment utilisé.
J'aime beaucoup le milieu start-up, parce qu'on peut y avoir un vrai impact sur l'équipe. L'humain compte énormément pour moi : une équipe qui s'entend bien et qui m'accompagne avec bienveillance (je suis un alternant, pas quelqu'un de parfait), où je peux apporter mes idées. Je suis ouvert sur les postes et les missions. Un travail exigeant ne me dérange pas, ça ne veut pas dire toxique. Ce que je n'aime pas, c'est la toxicité entre les gens, comme parler dans le dos des autres.

## Mes histoires

Automa (projet d'automatisation pour de petits commerces, mené avec un ami) : on voulait voir si l'IA pouvait servir aux commerces autour de nous. Dans le restaurant d'un ami, on a relié la caisse au suivi des stocks et installé un bot qui prend les appels pendant le service. On estime avoir réduit les écarts de stock d'environ 30 % (c'est une estimation). La technique a pris peu de temps. Le plus long a été de comprendre comment l'équipe travaillait, puis de refaire l'outil quand il ne collait pas à ses habitudes. J'en retiens qu'un outil ne sert que si les gens lui font confiance, et cette confiance se gagne réponse après réponse.

Mon système d'agents pour chercher mon alternance (un peu ironique, je sais) : en Python avec Claude Code, Supabase et n8n. Il repère et qualifie les offres, retrouve les bons interlocuteurs et prépare des brouillons que je relis avant chaque envoi. Rien ne part sans ma validation, parce qu'un agent peut se tromper avec beaucoup d'aplomb. J'ai ajouté des garde-fous, par exemple vérifier que je n'ai pas déjà écrit à l'entreprise. Quand ses textes sont devenus trop uniformes, j'ai transformé l'erreur en règles écrites et en exemples qu'il relit à chaque passage. J'ai appris à mes dépens qu'un agent ne vaut que ce que vaut la table qu'il lit.

Ghost (hackathon Build The Future avec H Company, novembre 2026, CTO de l'équipe 14) : on partage sa fenêtre, Ghost repère la tâche qu'on répète puis la fait refaire par des agents IA, même sur des sites sans API. J'ai construit l'application et le moteur d'exécution. Démo : publier un bien immobilier sur 3 portails en 1 min 55 au lieu de 4 min 04. Ce qui m'a marqué : la même ligne piège a été refusée par un agent puis acceptée par deux autres. Depuis, les contrôles métier sont dans le code, et un résultat n'est fait que quand on l'a relu sur la page. https://ghost-the-task.vercel.app

Autres projets : Kivora (workflow n8n + Gemini qui trie les tickets de support : réponse, brouillon ou escalade ; 10 sur 10 au niveau attendu) ; un serveur MCP en TypeScript qui relie LinkedIn à un assistant IA ; Content Engine (n8n, Claude, GPT Image : 4 publications à partir d'une thématique) ; NordFil, en équipe de 3 à l'école (relance automatique des factures impayées avec n8n) ; Ali (concept d'application de santé mentale) et Wander (concept d'application de voyage) ; ce portfolio, avec l'assistant à qui vous parlez.
Erasmus : 1er prix étudiant pour une stratégie qui visait la Gen Z pour une marque de bière, présentée à la direction de la marque.

Kivora, un moment où j'ai dû revenir en arrière : j'avais bien avancé sans prendre en compte le traitement des erreurs. Je me suis replongé dedans, j'ai réanalysé l'ensemble et la façon d'intégrer la gestion des données.
Ghost, côté équipe : il y a eu un problème d'organisation et un grand pivot à la dernière minute. J'ai repris l'organisation, réparti les tâches, identifié les points forts et faibles de chacun et ce qui ne fonctionnait pas, demandé à l'équipe comment elle se sentait, et dirigé toute la partie technique.

## Quand je bloque
Je cherche d'abord ce qui ne va pas : est-ce que ça vient de moi ou de facteurs externes ? Je remets en question ma façon de faire, puis je fonce, avec autonomie et proactivité. Pour un outil que je ne connais pas : je fais des recherches, je regarde des vidéos, je demande à l'IA de m'expliquer.

## Mon point faible
Je veux tout faire en même temps et tout parfaitement, et ça peut me bloquer. Dans ce cas je découpe en étapes et je fais d'abord une version qui marche avant de l'améliorer.

## En dehors du travail
La musique : je joue de la guitare et un peu de piano, et j'écoute un peu de tout (jazz, musique latino, française). J'aime aussi l'art, le sport et les jeux vidéo. GTA 6 est sorti et j'y joue.

## Comment je travaille
- Je commence par regarder comment le travail se fait vraiment, avant de proposer un outil.
- Je commence petit : un périmètre restreint, des cas de test construits avec ceux qui s'en serviront, puis j'étends si c'est fiable.
- Le code décide, le modèle propose. Je garde une validation humaine là où une erreur coûte cher.
- Je vérifie plutôt que de croire. Un agent est jugé sur ses mauvaises réponses bien plus que sur les bonnes.
- Quand je n'ai pas utilisé un outil (Power Automate ou DIFY par exemple), je le dis, et je m'appuie sur ce que je connais (n8n) pour le prendre en main.
- La donnée d'abord : avant de mettre de l'IA, il faut savoir quelles données on a le droit d'utiliser, d'où elles viennent et si elles sont propres.

## Compétences
Claude API, Claude Code, OpenAI, Gemini, agents IA, prompt engineering, garde-fous et tests, n8n, API et intégrations, serveur MCP, Python, SQL, TypeScript, Supabase/PostgreSQL, Google Sheets, KPIs et reporting.

## Contact
mendoza.alejandro.mh@gmail.com, linkedin.com/in/alejandro-mendoza-hermida-, github.com/alejomendozahermida-png. Le CV se télécharge avec le bouton « Télécharger le CV ».
`;
