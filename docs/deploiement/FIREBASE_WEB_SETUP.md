# Configuration Firebase Web — état partiel

Ce guide permet de fournir la configuration au frontend uniquement. Le propriétaire confirme que Cloud Firestore est déjà activé dans le projet Firebase. Cette tâche ne réalise pas la migration complète, ne crée pas les collections et n’a ni vérifié l’accès live, ni déployé les règles, ni testé les données de production.

## 1. Configuration cliente locale

1. Créer ou choisir une application **Web** dans la console du projet Firebase autorisé.
2. Récupérer les valeurs de configuration cliente Web pour cette application. Le fichier Android `google-services.json` ne convient pas.
3. Copier `.env.example` vers `.env.local` et renseigner les variables `VITE_FIREBASE_*` requises. `VITE_FIREBASE_MEASUREMENT_ID` est facultative.
4. Lancer `pnpm dev` puis vérifier les messages d’état dans l’application.

Les valeurs sous le préfixe `VITE_` sont intégrées au bundle public du navigateur. Elles ne doivent contenir ni clé Admin SDK, ni compte de service, ni mot de passe, ni clé privée ou secret serveur. La configuration cliente ne remplace pas les règles de sécurité.

## 2. Parcours migrés et limites

`src/pages/FirebaseCampusPage.tsx` et `src/lib/firebaseCampus.ts` implémentent des parcours campus sur Firebase Authentication/Cloud Firestore. Ils couvrent le dashboard et les vues de cours, emploi du temps, inscriptions pédagogiques, devoirs, notes, présences, annuaire, paiements institutionnels, bourses et profil lorsque les routes sont marquées migrées dans `src/App.tsx`.

Les autres parcours campus ne sont pas migrés. L’application doit les laisser à l’état d’indisponibilité ; ne pas réactiver les composants Appwrite, les caches historiques ou des fixtures pour les rendre artificiellement complets.

À la date de cette note, `firestore.rules` et `firestore.indexes.json` n’ont pas été déployés par cette tâche et aucune connexion d’intégration n’a validé le schéma ou les permissions sur Firebase live. Le typecheck, les tests locaux et le build ne démontrent pas le fonctionnement de ces services distants.

## 3. Avant tout déploiement Firebase

Aucune commande de déploiement n’est prescrite par ce guide. Avant d’activer des fournisseurs Auth ou de déployer des règles/index, obtenir l’autorisation pour un projet de test, examiner les collections et champs réellement nécessaires, faire réviser les règles, vérifier les scénarios d’accès attendus et tester avec des comptes de test non réels. Ne pas déployer `firestore.rules` ou `firestore.indexes.json` sans cette revue. Aucun déploiement live n’est effectué par le dépôt ou les instructions de cette page.
