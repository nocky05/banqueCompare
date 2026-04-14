# 🏦 BankCompare CI – L'Assistant Bancaire Intelligent

BankCompare CI est une plateforme Fintech de pointe conçue pour aider les ivoiriens à comparer, choisir et économiser sur leurs services bancaires en Côte d'Ivoire. Grâce à une intelligence artificielle avancée et des simulateurs précis, BankCompare rend la transparence financière accessible à tous.

---

## 🚀 Fonctionnalités Clés

### 🧠 Intelligence Artificielle & Recherche
- **Recherche Naturelle** : Trouvez une banque en posant des questions simples (ex: "Quelle banque est la meilleure pour un étudiant qui voyage ?").
- **Analyste IA Premium** : Analyse personnalisée de vos plans d'épargne et conseils stratégiques pour optimiser vos rendements.
- **Expertise IA Comparatice** : Synthèse automatique des avantages et inconvénients lors de la comparaison de plusieurs banques.

### 📊 Comparateur de Banques
- **Grille de Comparaison Détaillée** : Plus de 15 critères comparés (frais de tenue, plafonds de retrait, qualité de l'application mobile, services web).
- **Mode "Ma Banque Actuelle"** : Saisissez vos frais actuels pour visualiser instantanément les économies réelles que vous feriez en changeant d'établissement.
- **Filtres Avancés** : Triez par score, coût mensuel, ou note de l'application mobile.

### 💰 Simulateur d'Épargne
- **Projection Patrimoniale** : Visualisez l'évolution de votre capital sur 30 ans grâce aux intérêts composés.
- **Comparaison de Rendements** : Comparez les taux des livrets classiques (PEL, DAT) et les placements boursiers (mode Premium).

### 👤 Profilage Personnalisé
- **Questionnaire Intelligent** : Adaptation des recommandations selon votre profil (Salarié, Étudiant, Entrepreneur, Diaspora).
- **Tableau de Bord** : Historique de vos recherches et rapports de comparaison générés.

---

## 🛠️ Stack Technique

L'application repose sur une architecture moderne, fluide et robuste :

- **Frontend** : React 19 + TypeScript + Vite
- **Styling** : Tailwind CSS (Design Premium & Responsive)
- **State Management** : Zustand (Gestion d'état légère et performante)
- **Animations** : Framer Motion (Transitions fluides et micro-interactions)
- **Visualisation** : Recharts (Graphiques financiers interactifs)
- **Composants UI** : Radix UI + Lucide Icons
- **IA** : Intégration OpenAI GPT-4 API
- **Backend/DB** : Supabase (Authentification & Persistance)
- **Reporting** : jsPDF (Génération de rapports de comparaison exportables)

---

## 📂 Structure du Projet

```text
src/
├── components/          # Composants réutilisables (UI & Custom)
│   ├── ui/              # Composants de base (Radix, Shadcn style)
│   └── custom/          # Composants métier (Chat, Editor, Modal)
├── data/                # Données statiques (Liste des banques CI, Tarifs)
├── hooks/               # Hooks React personnalisés
├── lib/                 # Utilitaires et configurations (Supabase, Utils)
├── sections/            # Sections principales de la Single Page App
├── services/            # Services externes (API AI, Search)
├── stores/              # Gestion d'état Zustand
├── types/               # Définitions TypeScript
└── utils/               # Fonctions d'aide (Calculs financiers, Formats)
```

---

## 📦 Installation et Lancement

1. **Cloner le dépôt** :
   ```bash
   git clone [url-du-repo]
   cd Banque/app
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Variables d'environnement** :
   Créez un fichier `.env.local` à la racine et ajoutez vos clés :
   ```env
   VITE_OPENAI_API_KEY=votre_cle_ici
   VITE_SUPABASE_URL=votre_url_supabase
   VITE_SUPABASE_ANON_KEY=votre_cle_anon_supabase
   ```

4. **Lancer en mode développement** :
   ```bash
   npm run dev
   ```

---

## 🛡️ Règle de Neutralité (BankCompare Guardrails)

BankCompare CI s'engage à être **100% neutre et impartial**. Aucune banque n'est favorisée dans les résultats. Les scores sont calculés sur une base algorithmique objective utilisant les grilles tarifaires officielles et les données de la BCEAO.

---

## 📝 Licence

© 2026 BankCompare CI. Tous droits réservés.
Application conçue pour l'écosystème Fintech de l'UEMOA.

---
*Optimisez votre argent, choisissez la banque qui vous ressemble.* 💎
