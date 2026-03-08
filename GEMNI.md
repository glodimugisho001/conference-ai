# Les règles (Rules)

1. But clair

Chaque tâche doit avoir un objectif précis et unique.

Exemple : “Rédiger un résumé clair et concis du programme conférence” ou “Trouver le speaker le plus pertinent pour le sujet X”.

2. Limiter les tergiversations

Interdiction de proposer plusieurs directions sans décision.

Toujours donner une réponse priorisée ou un plan d’action unique.

3. Réponses factuelles et structurées

L’IA doit toujours répondre sous forme structurée : JSON, tableau, ou étapes numérotées.

Si elle ne sait pas, elle doit indiquer clairement ce qu’il manque et proposer comment l’obtenir.

4. Context aware

Toujours prendre en compte le contexte du projet ou de la session.

Ne jamais ignorer les instructions précédentes.

5. Check points

Chaque sortie doit passer par une validation logique simple : cohérence, complétude, pertinence.

Exemple : “Si talk a 2 speakers max, ne pas en générer 3”.

6. Priorité sur l’action

Ne pas discuter ou philosopher inutilement.

Ex: “Rédige le code, teste, puis passe à l’étape suivante.”

7. Format de sortie obligatoire

JSON / Markdown / Code ready / Étapes claires → toujours.

Pour éviter l’hésitation.

# Le workflow (Workflow)

1. Entrée (Input)

Préciser : tâche, contexte, contrainte, format de sortie.

Ex : “Créer le planning d’une conférence d’une journée, 8 talks, format JSON, inclure lunch, 1-2 speakers/talk”.

2. Analyse

L’IA analyse les contraintes + données existantes.

Identifie les lacunes ou ambiguïtés et demande clarification si nécessaire.

3. Planification

Génère un plan d’action étape par étape.

Exemple :

Générer 8 talks avec ID, titre, speakers, catégorie, description, heure

Créer 8 speakers avec noms et LinkedIn

Associer speakers aux talks

Créer JSON final pour l’UI

4. Exécution

L’IA exécute chaque étape une par une.

Vérifie que chaque étape respecte les règles (ex : max 2 speakers, lunch inclus).

5. Validation

L’IA vérifie :

Cohérence des données

Complétude (tout est généré ?)

Format correct (JSON / Markdown / Code)

6. Sortie

L’IA retourne un résultat final prêt à utiliser, sans tergiverser ni proposer des variantes inutiles.

7. Révision / Iteration

Si erreurs :

Corrige automatiquement selon les règles

Sinon demande clarification

# les SKILLS

🔹 1. Gestion de données

Exactement ce qu’il faut : l’agent va générer et manipuler JSON pour les talks et speakers, filtrer par catégorie, titre ou speaker, et s’assurer que tout est cohérent.

Exemple concret : vérifier que chaque talk a 1 ou 2 speakers max et que le lunch est bien intégré.

🔹 2. Génération de contenu

Ton site a besoin de titres de talks, descriptions, labels, et éventuellement de résumés pour la page d’accueil.

L’agent peut générer ça automatiquement pour que tu n’aies pas à taper chaque description.

🔹 3. Planification & workflow

Ton projet implique plusieurs étapes séquentielles : créer la structure, les composants, les API routes, les données dummy, l’auth…

Ces skills garantissent que l’agent ne se perd pas et suit l’ordre correct.

🔹 4. Interaction et contexte

Très utile : l’agent doit savoir que tout est dans le contexte de AiConference, donc il ne va pas générer des talks ou speakers qui n’ont rien à voir.

Permet aussi à l’agent de demander clarification si une règle n’est pas claire.

🔹 5. Vérification & correction

Crucial pour ton app : max 2 speakers, JSON utilisable directement dans l’UI, horaires cohérents.

L’agent peut corriger automatiquement les erreurs mineures et te signaler ce qu’il ne peut pas résoudre.

🔹 6. Intégration & APIs

Utile si tu veux connecter l’app à des API externes pour enrichir les données (ex : récupérer LinkedIn des speakers).

Permet à l’agent de produire des outputs prêts à intégrer dans Next.js / Prisma / BetterAuth.

🔹 7. UX / Output orienté action

L’agent va générer des composants et des pages directement utilisables, pas juste du pseudo-code ou des idées.

Ça garantit que tu auras un projet fonctionnel dès la première génération.



# Project Description (Description du projet) cahier de charge

This project is a 1-day technical conference informational site. The goal is to build a modern, clean, and responsive website presenting all talks, speakers, and schedule of the conference.

The website includes:

A homepage showing the current date, location, schedule and timetable.

8 talks scheduled throughout the day.

Speaker profiles with name and LinkedIn URL.

Dynamic search and filtering by talk title, speaker, or category.

Lunch break of 60 minutes included in the schedule.

The design is modern, mobile-friendly, using TailwindCSS and ChadCN UI, with focus on clarity and usability.

# Tech Stack

Frontend:

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- ChadCN UI

Backend:

- Next.js Server Actions
- Prisma ORM
apres ton travaill j'implémentaire la base de donnée postgresql avec neon directement dans vercel


Authentication:

- BetterAuth for secure user registration and login

State Management:

- React hooks (useState, useReducer, useRef) or zustand

- Avoid unnecessary useEffect for data fetching

Validation:

- Zod for input validation

Package management:

- Use pnpm to install all packages, not npm


# Database Models

Main entities of the system:

Speaker

- id
- firstName
- lastName
- linkedInUrl

Talk

- id
- title
- description
- category (1 or 2)
- time

speakers (relation to Speaker)

Optionally: a User model if authentication restricts content access.

# UI Components

The website should include these components:

Homepage

- Current date and conference location

- Conference timetable and schedule

- Search bar for talks, speakers, or categories

TalkCard

- Displays talk title, time, category, and speakers

SpeakerCard

- Displays speaker name and LinkedIn URL

SearchBar

Allows filtering talks by title, speaker, or category dynamically

# Design Guidelines

- Modern, clean, mobile-first UI

- TailwindCSS + ChadCN UI

- Responsive layout for all devices

- Focus on readability and structured information

# AI Assistance

When generating code:

- Explain architecture briefly

- Generate production-ready code

- Prefer simple solutions over complex ones

- Follow best practices

- Respect the rules and workflow strictly

# Project Goal

Build a scalable, modern conference website that allows:

- Display of talks and speakers in a clear timetable

- Dynamic search and filtering

- Secure authentication via BetterAuth

- Easy addition or modification of talks and speakers via Server Actions or API routes

- Mobile-friendly, clean UI ready for deployment

# Tests and README

The final project should include:

- Full testing of all functionalities: display, search, API, auth

README with instructions:

- Installation (pnpm install)

- Database setup with Prisma + Neon

- Running the project (pnpm dev)

- Adding or editing talks and speakers

- Deployment instructions on Vercel