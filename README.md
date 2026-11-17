# UniFlow Web

Application Web UniFlow (Vite/React). Ce dépôt contient aussi du code serveur et des adaptateurs historiques ; leur présence dans le dépôt ne signifie pas qu’ils sont activés ou migrés.

- Site configuré : `https://uniflow.kernelforge.codes`
- Outil de build : Vite, sortie dans `dist/`

## État actuel

La migration campus est **partielle**. Les routes de l’espace connecté explicitement migrées vers l’implémentation Firebase sont le tableau de bord (`/app`), les cours, l’emploi du temps, les inscriptions pédagogiques, les devoirs, les notes, les présences, l’annuaire étudiant, les paiements institutionnels, les bourses et le profil (`FirebaseCampusPage`). Elles utilisent Cloud Firestore et ne remplacent pas une absence de documents par des jeux de démonstration.

Le propriétaire confirme que Cloud Firestore est déjà activé dans le projet Firebase. Nous n’avons toutefois **pas vérifié l’accès live**, déployé les règles, ni testé les données de production : les règles et index Firestore restent à réviser et n’ont pas été déployés par cette tâche. Les tests locaux et le build ne prouvent ni la disponibilité du projet, ni les permissions live, ni la présence du schéma et de ses documents. Ne pas annoncer ces parcours comme une migration complète ou comme un service campus validé en production.

Les autres écrans campus ne sont pas migrés : dans l’espace connecté, ils affichent un état d’indisponibilité plutôt que des données Appwrite, de démonstration ou de cache ancien. Les anciens modules Appwrite restent dans le dépôt comme code legacy pour tests, imports et références historiques ; ils ne constituent pas la configuration active des parcours Firebase et ne doivent pas être présentés comme migrés. Les comptes personnels/indépendants, les adresses UniMail fabriquées à partir des noms et les fonctions de démonstration supprimées ne sont pas proposés par l’UI.

`firestore.rules` et `firestore.indexes.json` sont des fichiers de travail à réviser. Aucun déploiement Firestore ni test d’intégration live n’a été effectué dans cette tâche.

## Installation et configuration locale

Prérequis : Node.js 22 ou plus récent et pnpm 10.34.5 (Corepack).

```bash
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

Renseigner dans `.env.local` uniquement la configuration cliente de l’application Web Firebase (`VITE_FIREBASE_*`) obtenue dans la console Firebase, pour une application Web. Les valeurs `VITE_*` sont incluses dans le bundle client et ne sont pas des secrets. Ne jamais y placer de clé Admin SDK, de compte de service, de mot de passe ou de clé privée. Le fichier Android `google-services.json` ne configure pas l’application Web.

Le client Firebase initialise ses services à la demande. Sans configuration Web complète, les appels Firebase échouent avec un message explicite ; les données ne sont pas remplacées par des fixtures. Voir [Configuration Firebase Web](docs/deploiement/FIREBASE_WEB_SETUP.md) et le [statut de migration Firebase](docs/FIREBASE_MIGRATION_STATUS.md).

## Vérifications locales

```bash
pnpm typecheck
pnpm test
pnpm build
```

- `pnpm typecheck` vérifie les types TypeScript.
- `pnpm test` exécute les tests automatisés locaux (incluant des tests unitaires et des tests utilisant des données locales).
- `pnpm build` compile l’application et produit `dist/`.

Ces commandes ne déploient rien et ne valident pas les règles, l’authentification ou les données contre Firebase live. `pnpm test:e2e:uy1` est un parcours externe distinct : ne le lancer que si son environnement et ses effets sur les services distants ont été explicitement vérifiés.

## Déploiement Web

La configuration de build Vite attend Node.js 22, `pnpm build` et `dist/`. Les variables de build nécessaires aux écrans Firebase sont uniquement la configuration publique Firebase Web décrite ci-dessus. Aucun déploiement Web, Firebase ou Appwrite n’est réalisé par ces instructions. Avant toute publication, vérifier séparément les règles et index Firestore, les fournisseurs Auth, le schéma requis et les autorisations sur un projet de test autorisé.

Le guide Vercel concerne uniquement l’hébergement du frontend : [Configuration frontend Vercel](docs/deploiement/VERCEL_CONFIG.md). Le guide de backend SaaS indépendant est archivé et ne décrit pas l’architecture active : [note d’archive](docs/deploiement/VERCEL_BACKEND_SETUP.md).

## Organisation utile

- `src/pages/FirebaseCampusPage.tsx` et `src/lib/firebaseCampus.ts` : parcours campus implémentés sur Firebase/Firestore.
- `src/pages/FirebaseUnavailablePage.tsx` : état honnête des modules qui ne sont pas migrés.
- `src/lib/firebaseWeb.ts` : configuration et initialisation différée de Firebase Web.
- `firestore.rules`, `firestore.indexes.json` : fichiers Firestore à réviser ; non déployés dans cette tâche.
- `functions/`, `scripts/` et une partie de `src/lib/` : code legacy conservé ; cela ne constitue pas un guide d’exploitation ni une preuve d’activation en production.
- `docs/audits/` : constats historiques datés, qui ne décrivent pas nécessairement l’état courant.
