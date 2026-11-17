# Configuration Vercel — frontend UniFlow Web

Ce guide décrit uniquement la configuration de build du frontend Vite. Il ne déploie aucun backend et ne rend pas les modules Appwrite legacy actifs.

## État de validation

La migration campus Firebase est partielle. Le propriétaire confirme que Cloud Firestore est déjà activé dans le projet Firebase. Nous n’avons cependant pas vérifié l’accès live, déployé les règles Firestore ou testé les données de production. Un build réussi ne prouve pas que l’application peut s’authentifier ou lire/écrire les données du projet distant. Aucun déploiement Vercel n’est effectué par ce dépôt ou par ce guide.

## Paramètres de build

Dans les réglages du projet Vercel frontend :

- Framework : `Vite`
- Répertoire racine : `./`
- Installation : `pnpm install --frozen-lockfile`
- Build : `pnpm build`
- Répertoire de sortie : `dist`
- Version Node : `22`

Le fichier `vercel.json` présent dans le dépôt contient les réglages de routage et d’en-têtes retenus par le projet. Ne pas copier une ancienne configuration d’API backend ou des variables d’API historiques.

## Variables d’environnement

Les seules variables applicatives nécessaires aux parcours Firebase sont les paramètres **publics du client Web Firebase** `VITE_FIREBASE_*` du fichier `.env.example`. Renseigner les valeurs correspondant à l’application Web créée dans Firebase Console, pour les environnements Vercel concernés.

Toute variable `VITE_*` est intégrée au code envoyé au navigateur. N’y placer aucun secret, mot de passe, jeton serveur, clé Admin SDK ou fichier de compte de service. `google-services.json` concerne Android et ne configure pas le client Web.

Les paramètres ne configurent pas la base Firestore et ne déploient pas ses règles ou index. Avant d’activer ou publier des parcours Firebase, faire réviser les règles et tester les accès sur un projet autorisé. Les modules historiques Appwrite/SaaS indépendant sont non migrés et ne doivent pas être configurés ou annoncés comme des services Web actifs dans le cadre de ce guide.
