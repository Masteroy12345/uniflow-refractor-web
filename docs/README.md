# Documentation — UniFlow Web

| Dossier | Contenu | Statut |
| --- | --- | --- |
| `deploiement/` | Configuration Vercel du frontend, configuration Firebase Web et note d’archive du backend SaaS indépendant. | Vercel/Firebase reflètent l’état partiel actuel ; le guide backend est une archive, sans étapes d’exploitation. |
| `FIREBASE_MIGRATION_STATUS.md` | Statut des parcours campus migrés et limites de la vérification Firestore live. | Le propriétaire confirme l’activation de Firestore ; accès live, règles et données de production non vérifiés ici. |
| `audits/` | Audits et validations datés (sécurité, parcours e2e, médias, navigateur de production). | Archives historiques ; ils ne décrivent pas nécessairement le code ou les services actuellement actifs. |
| `technique/` | Diagnostics historiques des requêtes Appwrite et persistance de session IndexedDB. | Références legacy, pas des consignes d’activation Appwrite. |
| `n8n/` | Workflows et procédure historique de l’assistant et des messages de bienvenue. | Documents datés ; ne pas confondre avec un parcours Web migré ou une intégration actuellement validée. |
| `seo/` | Recherches de mots-clés, analyse concurrentielle et plan SEO. | Documents d’étude. |
| `communication/` | Fiche et livrable Devpost. | Support de communication. |
| `historique/` | Suivi des améliorations livrées. | Historique. |
| `legacy/` | Spécifications et schémas SQL d’anciens backends. | Référence seulement ; pas de déploiement actif depuis ce dépôt. |

Pour l’état de migration courant, la configuration et les vérifications locales,
consulter le [README Web](../README.md). Les fonctions campus Firebase y sont
décrites comme partielles : Firestore n’a pas été déployé ou validé en live dans
cette tâche.
