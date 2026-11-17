# Statut de migration Firebase campus

## État confirmé et limites

Le propriétaire du projet confirme que Cloud Firestore est déjà activé dans le projet Firebase. Cette confirmation n’est pas une vérification technique live effectuée par cette tâche.

Nous n’avons pas vérifié que le frontend peut joindre le projet en production, ni authentifié un compte live, ni lu ou écrit des données de production. Nous n’avons pas déployé `firestore.rules` ou `firestore.indexes.json`. Aucune validation des permissions, du schéma distant ou de la configuration d’authentification live ne doit être déduite de `pnpm typecheck`, `pnpm test` ou `pnpm build`.

## Portée du code Web

La migration reste partielle. Les routes marquées migrées dans `src/App.tsx` utilisent `FirebaseCampusPage` et `src/lib/firebaseCampus.ts` pour les vues campus de dashboard, cours, emploi du temps, inscriptions pédagogiques, devoirs, notes, présences, annuaire étudiant, paiements institutionnels, bourses et profil. Les routes non migrées de l’espace connecté affichent un état d’indisponibilité ; elles ne doivent pas revenir à des fixtures ou à des caches Appwrite présentés comme des données campus à jour.

Les autres intégrations Appwrite encore présentes dans le dépôt sont legacy/non migrées. Leur code peut subsister pour des tests ou références historiques, mais cette présence ne vaut pas activation ni validation de production.

## Avant activation/publication

Avec l’autorisation du propriétaire, vérifier les fournisseurs Firebase Authentication, les collections et champs effectivement utilisés, les règles de sécurité et les index sur un projet de test. Tester les parcours avec des comptes et documents de test contrôlés avant toute publication. Aucun déploiement de règles ou de données n’est réalisé par cette note.
