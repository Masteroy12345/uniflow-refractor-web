# UniFlow Web

Plateforme numérique universitaire de l'**Université de Yaoundé I (UY1)** conçue par le collectif open source **[KERNEL FORGE](https://kernelforge.codes)**.

- **Déploiement Web (test)** : `https://uniflow-web-test.vercel.app`
- **Collectif & équipe** : `https://kernelforge.codes/team`
- **Stack** : React 18, TypeScript 5.7, Vite 6, Tailwind CSS v4 (`@tailwindcss/typography`), Firebase Auth & Cloud Firestore (`uniflow-d79e0`).

## Fonctionnalités clés

- **Authentification unifiée** : connexion e-mail/mot de passe et **Google Sign-In** direct avec complétion guidée du profil universitaire en une étape.
- **Catalogue officiel UY1 en cascade** : sélection stricte sans saisie libre parmi les **7 facultés et écoles** de l'Université de Yaoundé I (FS, FALSH, FMSB, FSE, ENSPY, ENS, IUT du Bois de Mbalmayo), leurs filières et niveaux LMD (`src/lib/uy1Catalog.ts`).
- **14 collections Cloud Firestore sécurisées** (`firestore.rules` + `firestore.indexes.json`) : cours, emplois du temps, inscriptions, devoirs, dépôts, notes, présences, séances d'appel, salles, bibliothèque, notifications, bourses, frais de scolarité et annuaire.
- **Identité visuelle unifiée** : palette académique bleu marine `#1E3A8A`, teal `#0D9488`, or `#F59E0B`, modes clair/sombre, icônes 3D solides colorées (`/icons/nav/*.png`) et illustrations éditoriales **Archlord & Uni**.
- **Page Équipe synchronisée** : les 12 membres officiels de KERNEL FORGE répartis en 4 pôles avec photos locales et liens directs vers leurs CV publics sur `kernelforge.codes/team`.

## Standards & Modern Web Guidance

L'interface Web suit les recommandations officielles de **[GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance)** (Chrome, Edge, Firefox & MDN) :

- **Typographie & lisibilité (`typography`, `@tailwindcss/typography`)** : `line-height` sans unité, `text-wrap: balance` sur les titres, `text-wrap: pretty` et `overflow-wrap: break-word` sur le corps de texte, typographie fluide `clamp()` respectant le zoom 200 % (WCAG 1.4.4 / 1.4.10 / 1.4.12) et `overflow-x: clip` global.
- **Alignement optique précis (`precise-text-alignment`)** : utilisation progressive de `text-box: trim-both cap alphabetic` (`.mwg-trim`) sur les badges et boutons pour centrer les libellés au pixel près face aux icônes.
- **Composants natifs accessibles (`accordion`)** : FAQ construite sur `<details>` / `<summary>` natifs avec animation progressive via `::details-content` et `interpolate-size: allow-keywords` (compatible `Ctrl+F` et `prefers-reduced-motion`).
- **Performance & résilience PWA (`optimize-image-priority`, `defer-rendering-heavy-content`)** : `fetchPriority="high"` sur l'illustration héro LCP, `content-visibility: auto` (`.mwg-defer`) sur les sections hors écran, code-splitting Vite (`manualChunks`), et récupération automatique anti-404 lors des nouveaux déploiements (`vite:preloadError` + signal Service Worker `UNIFLOW_STALE_CHUNK`).

## Installation et développement local

Prérequis : **Node.js 22+** et **pnpm 10+**.

```bash
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

Renseigner dans `.env.local` les variables publiques `VITE_FIREBASE_*` du projet Firebase Web (`uniflow-d79e0`). Ne jamais y placer de clé privée ou de compte de service Admin SDK.

## Vérifications & déploiement

```bash
pnpm typecheck
pnpm test
pnpm build
```

Le déploiement frontend est configuré pour **Vercel** (`vercel.json` avec en-têtes CSP, `Cross-Origin-Opener-Policy: same-origin-allow-popups` pour Google Sign-In, cache immuable sur `/assets/*` et `no-store` sur `index.html` / `sw.js`).
