# Contrat cible — UniFlow Campus sur Firebase

## Périmètre produit

UniFlow devient un campus numérique institutionnel. Les comptes applicatifs sont rattachés à une université et portent un rôle parmi `student`, `delegate`, `teacher` et `admin`. Un rôle de plateforme `superadmin` peut rester nécessaire pour les opérations globales et ne doit pas être confondu avec un compte personnel.

La création de compte publique reste sur une page dédiée. L’auto-inscription crée uniquement un profil étudiant en attente de validation et collecte les informations institutionnelles requises (université, faculté/filière, niveau, matricule). Les comptes enseignant et administration sont créés ou validés par une personne habilitée. Ne jamais permettre au client de s’attribuer un rôle privilégié.

Le produit ne doit plus exposer les espaces ou comptes personnels/indépendants, les abonnements, le checkout de plateforme, la gamification, les badges, les quêtes ou les streaks. Les paiements de frais de scolarité et les bourses restent dans le périmètre de gestion universitaire.

## Référentiel visuel

Respecter les planches présentes dans `new_design_andinterface/export (6).zip` (Web), `export (7).zip` (Mobile) et `export (8).zip` (Desktop). Palette de référence : bleu `#1E3A8A`, turquoise `#0D9488`, accent `#F59E0B`, fond clair `#F3F4F6` et surfaces blanches. Privilégier des tableaux et listes académiques lisibles, une navigation cohérente par rôle, des états vides explicites et des avatars sobres à initiales lorsqu’aucune photo de profil n’existe.

Préserver l’identité Windows Store déjà enregistrée, sans renommer ni réidentifer le package : `KERNELFORGE.Uniflowwork`, éditeur `CN=200A91F7-4B15-441F-9332-83F216885B09`, Publisher Display Name `KERNEL FORGE`, PFN `KERNELFORGE.Uniflowwork_3wyzhk1x8xr0a`, Store ID `9NGZKFGK98K6`.

## Configuration Firebase côté client

Les fichiers de configuration client Firebase (Firebase Web SDK config et `google-services.json`) ne sont pas des identifiants de compte de service. Aucune clé privée Admin SDK, aucun mot de passe, ni aucun jeton privilégié ne doit être embarqué dans les applications ou versionné.

Les champs Web attendus sont `apiKey`, `appId`, `authDomain`, `projectId`, `storageBucket` et `messagingSenderId`, avec `measurementId` facultatif. Ils sont fournis à l’application Web par variables d’environnement `VITE_FIREBASE_*`; le build doit expliquer clairement quelles variables manquent. Le projet/ID fourni est `uniflow-d79e0`. Le `google-services.json` fourni couvre le client Android `com.uniflow.kernelforge`; il ne configure pas le SDK Web.

La configuration mobile et l’intégration desktop ne doivent pas utiliser une clé Admin SDK. L’application JavaFX s’authentifie par un mécanisme client avec jeton utilisateur, puis appelle les API Firebase protégées par les règles du projet. Les droits restent imposés côté serveur par Firestore Security Rules et Cloud Functions, jamais par le seul filtrage d’interface.

## Modèle Firestore logique minimal

- `users/{uid}` : identité de profil, `role`, `status`, `universityId`, `facultyId`, `programId`, `level`, `studentNumber`, `createdAt`, `updatedAt`. Seule la fonction de confiance peut promouvoir un rôle ou valider un profil.
- `universities/{universityId}` et sous-collections/référentiels `faculties`, `programs`, `levels` : structure institutionnelle.
- `academic_courses/{courseId}` : cours/UE, programme, niveau, enseignant, semestre, crédits, publication.
- `academic_schedules/{scheduleId}` : cours, date/jour, heures, salle, période, statut de publication.
- `academic_enrollments/{enrollmentId}` : `studentUid`, `courseId`, université, état et dates.
- `academic_assignments/{assignmentId}` et `academic_submissions/{submissionId}` : devoirs publiés et rendus.
- `academic_grades/{gradeId}` : évaluation, résultat et état de publication.
- `attendance_sessions/{sessionId}` et `attendance_records/{recordId}` : séance et pointage rattaché à une inscription.
- `classrooms/{classroomId}` : salle, campus et capacité.
- `notifications/{notificationId}` : destinataire et message institutionnel.
- `academic_library/{resourceId}` : ressource académique publiée.
- `tuition_payments/{paymentId}` et `scholarships/{scholarshipId}` : gestion financière institutionnelle, avec écriture contrôlée par l’administration.

Les identifiants Firebase UID deviennent les identifiants stables des profils. Les listes sont paginées; toute requête doit être filtrée par université/programme/niveau lorsque les données ne sont pas publiques.

## Migration et sécurité

Ne supprimer, vider, ni renommer aucune base, collection ou bucket Appwrite existant pendant cette refonte locale. Ne pas exécuter de migration de données sans export sauvegardé, plan de correspondance, environnement Firebase provisionné et validation d’un essai d’import idempotent. Ne pas déployer de règles ou de fonctions sur le projet réel avant validation.

Chaque plateforme peut être convertie par module, mais aucun écran n’est déclaré « migré » tant que ses lectures/écritures, son contrôle d’accès, sa gestion des erreurs et ses tests utilisent Firebase de bout en bout. Pendant l’étape préparatoire, signaler toute fonctionnalité qui dépend encore d’Appwrite plutôt que de masquer la dépendance.
