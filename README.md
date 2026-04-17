📌 Présentation du projet

Ce projet est une application fullstack SaaS permettant de générer un dossier de déclaration de succession via un wizard multi-étapes, avec :

Collecte des données administratives
Gestion des héritiers et actifs
Paiement sécurisé via Stripe
Génération d’un PDF officiel
Envoi automatique par email
Backend sécurisé avec JWT
Base de données PostgreSQL (Prisma)
🧱 Architecture

Le projet est organisé en monorepo :

livrable-efraima/
│
├── frontend/        Application React (Vite + Tailwind)
├── backend/         API Node.js (Express)
├── docker-compose.yml
├── .env.example
└── README.md
⚙️ Stack technique
Frontend
React (Vite)
TailwindCSS
Zustand (state management)
Axios
Backend
Node.js + Express
JWT Authentication
Stripe PaymentIntent
Prisma ORM
PostgreSQL
PDFKit / pdf-lib
Services externes
Stripe (paiement)
Claude AI (génération de contenu juridique)
SMTP (envoi email)
🚀 Installation du projet
1. Cloner le projet
git clone https://github.com/Avosoa/livrable-efraima.git
cd livrable-efraima
2. Backend
cd backend
npm install

Créer le fichier .env :

cp .env.example .env

Lancer le serveur :

node src/index.js
3. Frontend
cd frontend
npm install
npm run dev
4. Base de données

Avec Docker :

docker-compose up -d

Puis Prisma :

npx prisma migrate dev
🔐 Variables d’environnement

Exemple .env.example :

JWT_SECRET=
STRIPE_SECRET=
STRIPE_WEBHOOK_SECRET=
DATABASE_URL=
ANTHROPIC_API_KEY=
SMTP_USER=
SMTP_PASS=
📊 Fonctionnalités principales
1. Wizard multi-étapes
Défunt
Héritiers (jusqu’à 6)
Actifs (biens immobiliers, véhicules, etc.)
Coordonnées déclarant
Validation finale
2. Logique métier
Détection des héritiers mineurs
Validation des champs en temps réel
Calcul des actifs
3. Paiement Stripe
PaymentIntent sécurisé
Webhook Stripe obligatoire
Accès PDF uniquement après paiement
4. Génération PDF
Récapitulatif complet
Lettre administrative générée par IA
Checklist personnalisée
5. Sécurité
Authentification JWT
Hash bcrypt (12 rounds)
Rate limiting API
Validation serveur (Zod/Joi)
Webhook Stripe vérifié
📁 Structure backend
backend/src/
├── routes/
│   ├── auth.js
│   ├── payment.js
│   ├── pdf.js
│
├── middleware/
│   ├── auth.js
│   ├── rateLimit.js
│
├── services/
│   ├── stripe.js
│   ├── pdf.js
│   ├── email.js
│   ├── claude.js
│
├── prisma/
│   └── schema.prisma
│
└── index.js
📁 Structure frontend
frontend/src/
├── components/
│   ├── Step1.jsx
│   ├── Step2.jsx
│   ├── Step3.jsx
│   ├── Step4.jsx
│   ├── Step5.jsx
│
├── store/
│   └── useStore.js
│
├── services/
│   └── api.js
│
└── App.jsx
⏱️ Temps de développement estimé
Wizard frontend : 1h
Backend API : 1h
Stripe integration : 45 min
PDF + IA : 45 min
Setup + debug : 30 min
🧠 Choix techniques
Zustand : gestion d’état simple et rapide
Express : API légère et rapide
Prisma : ORM moderne et sécurisé
Stripe PaymentIntent : standard industriel sécurisé
pdf-lib : génération PDF serveur sans dépendance HTML
📤 Livraison

Le projet est livré sous forme de :

Repository GitHub
Monorepo complet
Prêt à exécuter localement
Compatible production après ajout des clés réelles
🔒 Sécurité
Aucune clé API commitée
Variables sensibles dans .env
Webhook Stripe vérifié côté serveur
Données validées côté backend uniquement