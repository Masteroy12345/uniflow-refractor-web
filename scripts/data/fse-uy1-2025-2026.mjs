/**
 * Référentiel académique — Université de Yaoundé I, Faculté des Sciences de l’Éducation (FSE),
 * semestre 1 de l’année 2025-2026 (dernière édition officielle publiée sur https://fse-uy1.cm).
 *
 * Sources officielles vérifiées (scans signés du Doyen, https://fse-uy1.cm) :
 *  - Cycle Licence (L1, L2, L3 — `SED`) : feuilles révisées datées du 31 octobre 2025
 *    (`7AC84520-617E-41BF-8FC6-36075E604CF2.jpeg`, `8D3CE30F-8711-4A10-9C32-527757C97557.jpeg`,
 *     `A6B6D1BC-971B-46D4-ABE7-5A6623E5AA03.jpeg`).
 *  - Cycle Master 1 (`ORI`/IOE, `EFE`, `DID`, `MEDU`/MED) : feuilles révisées du 31 octobre 2025
 *    (`01DDDFFA...jpeg`, `3FB23230...jpeg`, `95ECDD22...jpeg`, `9D35EAD2...jpeg`).
 *  - Cycle Master 1 (`CUR`/CEV, `EDS`) : PDF provisoire du 12 septembre 2025
 *    (`Emploi-de-temps-Master-semestre-1.pdf`, pages 2 et 5, non republiées dans le lot révisé du 2 nov.).
 *  - Cycle Master 2 :
 *    - `CUR` (CEV) & `MEDU` (MED) : feuilles du 9 février 2026 (`368AC851...jpeg`, `3E3E8E1F...jpeg`,
 *      remplaçant les versions du 22 janvier 2026) ;
 *    - `EDS`, `ORI` (IOE), `DID` : feuilles du 2 février 2026 (`2AC32473...jpeg`, `660461A4...jpeg`, `97E4C0B3...jpeg`) ;
 *    - `EFE` : feuille du 22 janvier 2026 (`56324A44...jpeg`).
 */

export const FACULTY = { code: 'FSE', id: 'fse', name: 'Faculté des Sciences de l’Éducation (FSE)' }
export const ACADEMIC_YEAR = '2025-2026'
export const SEMESTER = 1
export const SOURCE = 'UY1 Faculté des Sciences de l’Éducation (fse-uy1.cm) — 2025-2026 S1'
export const SOURCE_URL = 'https://fse-uy1.cm'

const H1 = '07:30-09:30'
const H2 = '09:45-11:45'
const H3 = '12:00-14:00'
const H4 = '14:15-16:15'
const H5 = '16:30-18:30'
const H6 = '18:45-20:45'

export const CLASSROOMS = [
  { code: 'A225', name: 'Amphi 225 (FSE)', kind: 'AMPHI', capacity: 225, building: 'FSE' },
  { code: 'A110.1', name: 'Amphi 110.1 (FSE)', kind: 'AMPHI', capacity: 110, building: 'FSE' },
  { code: 'A110.2', name: 'Amphi 110.2 (FSE)', kind: 'AMPHI', capacity: 110, building: 'FSE' },
  { code: 'A110.3', name: 'Amphi 110.3 (FSE)', kind: 'AMPHI', capacity: 110, building: 'FSE' },
  { code: 'A110.4', name: 'Amphi 110.4 (FSE)', kind: 'AMPHI', capacity: 110, building: 'FSE' },
  { code: 'S60', name: 'Salle 60 (FSE)', kind: 'SALLE', building: 'FSE' },
  { code: 'S60A', name: 'Salle 60A (FSE)', kind: 'SALLE', building: 'FSE' },
  { code: 'S225', name: 'Salle 225 (FSE)', kind: 'SALLE', building: 'FSE' },
]

export const TIMETABLES = [
  // =========================================================================
  // CYCLE LICENCE — Sciences de l’Éducation (SED) — révisé 31 oct. 2025
  // =========================================================================
  {
    program: 'SED',
    level: 'L1',
    defaultRoom: 'A225',
    notes: 'Licence 1 Sciences de l’Éducation (FSE) — Semestre 1 2025-2026 (version révisée du 31 octobre 2025).',
    sessions: [
      ['Lundi', H1, 'SED 111', 'CHAFFI / MENYE / KENNETH / NGONO LEKOA / TCHOUNKOUE / TAMO / ESSOH NDOBO', 'A225', { group: 'GA', title: 'Introduction aux sciences de l’éducation' }],
      ['Lundi', H2, 'SED 121', 'TOUA / MENYE / KENNETH / WAGNI / EKOTTO / MBOYANA N. / MVOUM APATTO', 'A225', { group: 'GA', title: 'Théories en sciences de l’éducation' }],
      ['Lundi', H3, 'SED 131', 'TOUA / NJOYA / GUIAKE / AWAH KUM TCHOUAFFI / ALI HAMADOU / MBELLA MBAPPE', 'A225', { group: 'GA', title: 'Introduction à la méthodologie générale' }],
      ['Lundi', H4, 'SED 141', 'EYENGA / NDJONMBOG / TCHONKOUE / ZAMBO / NSOGA MBOM / MVOUM APATTO', 'A225', { group: 'GB', title: 'Andragogie' }],
      ['Lundi', H5, 'SED 161', 'MOUTO / PEMGBOU FALIMATOU / FOSSIMOCK / ALI HAMADOU / Dr MVONDO', 'A225', { group: 'GB', title: 'Langues officielles' }],
      ['Lundi', H6, 'SED 151', 'NDJEBAKAL / NGONG / MBIAKOP / BANEN', 'A225', { group: 'GB', title: 'Initiation au Projet' }],

      ['Mardi', H1, 'SED 111', 'CHAFFI / MENYE / KENNETH / NGONO LEKOA / TCHOUNKOUE / TAMO / ESSOH NDOBO', 'A225', { group: 'GB', title: 'Introduction aux sciences de l’éducation' }],
      ['Mardi', H2, 'SED 121', 'TOUA / MENYE / KENNETH / WAGNI / EKOTTO / MBOYANA N. / MVOUM APATTO', 'A225', { group: 'GB', title: 'Théories en sciences de l’éducation' }],
      ['Mardi', H3, 'SED 131', 'TOUA / NJOYA / GUIAKE / AWAH KUM TCHOUAFFI / ALI HAMADOU / MBELLA MBAPPE', 'A225', { group: 'GB', title: 'Introduction à la méthodologie générale' }],
      ['Mardi', H4, 'SED 141', 'EYENGA / NDJONMBOG / TCHONKOUE / ZAMBO / NSOGA MBOM / MVOUM APATTO', 'A225', { group: 'GA', title: 'Andragogie' }],
      ['Mardi', H5, 'SED 161', 'MOUTO / PEMGBOU FALIMATOU / FOSSIMOCK / ALI HAMADOU / Dr MVONDO', 'A225', { group: 'GA', title: 'Langues officielles' }],
      ['Mardi', H6, 'SED 151', 'NDJEBAKAL / NGONG / MBIAKOP / BANEN', 'A225', { group: 'GA', title: 'Initiation au Projet' }],

      ['Mercredi', H1, 'SED 141', 'EYENGA / NDJONMBOG / TCHONKOUE / ZAMBO / NSOGA MBOM / MVOUM APATTO', 'A225', { group: 'GA ou GB (1 sem./2)', title: 'Andragogie' }],
      ['Mercredi', H2, 'SED 131', 'TOUA / NJOYA / GUIAKE / AWAH KUM TCHOUAFFI / ALI HAMADOU / MBELLA MBAPPE', 'A225', { group: 'GA ou GB (1 sem./2)', title: 'Introduction à la méthodologie générale' }],
      ['Mercredi', H3, 'SED 121', 'TOUA / MENYE / KENNETH / WAGNI / EKOTTO / MBOYANA N. / MVOUM APATTO', 'A225', { group: 'GA ou GB (1 sem./2)', title: 'Théories en sciences de l’éducation' }],
      ['Mercredi', H4, 'SED 111', 'CHAFFI / MENYE / KENNETH / NGONO LEKOA / TCHOUNKOUE / TAMO / ESSOH NDOBO', 'A225', { group: 'GA ou GB (1 sem./2)', title: 'Introduction aux sciences de l’éducation' }],
    ],
  },
  {
    program: 'SED',
    level: 'L2',
    defaultRoom: 'A225',
    notes: 'Licence 2 Sciences de l’Éducation (FSE) — Semestre 1 2025-2026 (version révisée du 31 octobre 2025).',
    sessions: [
      ['Jeudi', H1, 'SED 213', 'NGAMALEU / WAKEU / GUIAKE / BIOLO / MBELLA MBAPPE / MVOUM APATTO', 'A225', { title: 'Méthodes qualitatives et quantitatives en éducation' }],
      ['Jeudi', H2, 'SED 213', 'NGAMALEU / WAKEU / GUIAKE / BIOLO / MBELLA MBAPPE / MVOUM APATTO', 'A225', { title: 'Méthodes qualitatives et quantitatives en éducation' }],
      ['Jeudi', H3, 'SED 223', 'CHAFFI / SHAIBOU / NGUELE / ZAMBO / NGALLY', 'A225', { title: 'Développement du curriculum' }],
      ['Jeudi', H4, 'SED 223', 'CHAFFI / SHAIBOU / NGUELE / ZAMBO / NGALLY', 'A225', { title: 'Développement du curriculum' }],
      ['Jeudi', H5, 'SED 253', 'NDJEBAKAL / NGONG / APONGNDE / AWAH KUM / FOSSIMOCK / MBOYANE N.', 'A225', { title: 'Conception et montage d’un projet' }],

      ['Vendredi', H1, 'SED 233', 'NGBWA / WAKEU / SII / TAMO / MEFETE / AWONO / NGNOMBOUOBOUO', 'A225', { title: 'Introduction à la psychométrie' }],
      ['Vendredi', H2, 'SED 233', 'NGBWA / WAKEU / SII / TAMO / MEFETE / AWONO / NGNOMBOUOBOUO', 'A225', { title: 'Introduction à la psychométrie' }],
      ['Vendredi', H3, 'SED 243', 'CHAFFI / MENYE / KENNETH / WIRNGO / ZAMBO / NSOGA MBOM / AYISSI', 'A225', { title: 'Mesure et évaluation' }],
      ['Vendredi', H4, 'SED 243', 'CHAFFI / MENYE / KENNETH / WIRNGO / ZAMBO / NSOGA MBOM / AYISSI', 'A225', { title: 'Mesure et évaluation' }],
      ['Vendredi', H5, 'SED 263', 'EYENGA / EDZOUGOU / BONGUEN / FOSSIMOCK / AWAH KUM / ESSOH NDOBO', 'A225', { title: 'Langues officielles et communications' }],
    ],
  },
  {
    program: 'SED',
    level: 'L3',
    defaultRoom: 'A110.2',
    notes: 'Licence 3 Sciences de l’Éducation (FSE) — Semestre 1 2025-2026 (version révisée du 31 octobre 2025).',
    sessions: [
      ['Lundi', H1, 'SED 325', 'CHAFFI / SHAIBOU / NJINDAM / NGALLY / AYISSI', 'A110.2', { title: 'Statistiques appliquées' }],
      ['Lundi', H2, 'SED 325', 'CHAFFI / SHAIBOU / NJINDAM / NGALLY / AYISSI', 'A110.2', { title: 'Statistiques appliquées' }],
      ['Lundi', H3, 'SED 315', 'NGAMELEU / MENGOUA / NJOYA / TOUA / WAGNI', 'A110.2', { title: 'Méthodes de recherche en éducation' }],
      ['Lundi', H4, 'SED 315', 'NGAMELEU / MENGOUA / NJOYA / TOUA / WAGNI', 'A110.2', { title: 'Méthodes de recherche en éducation' }],
      ['Lundi', H5, 'SED 355', 'NDJEBAKAL / NJOYA / MBIAKOP / BANEN', 'A110.2', { title: 'Gestion des projets éducatifs' }],

      ['Mardi', H1, 'SED 335', 'NGBWA / BANINDJEL / MAPTO / NANA / NSOGA MBOM / ESSOH NDOBO / MBOYANA N.', 'A110.2', { title: 'Education inclusive' }],
      ['Mardi', H2, 'SED 335', 'NGBWA / BANINDJEL / MAPTO / NANA / NSOGA MBOM / ESSOH NDOBO / MBOYANA N.', 'A110.2', { title: 'Education inclusive' }],
      ['Mardi', H3, 'SED 345', 'BELA / TAMI / AFANE / BEYEM / TSAGUE', 'A110.2', { title: 'Education artistique' }],
      ['Mardi', H4, 'SED 345', 'BELA / TAMI / AFANE / BEYEM / TSAGUE', 'A110.2', { title: 'Education artistique' }],
      ['Mardi', H5, 'SED 365', 'EYENGA / BANGA / MAPTO / AWAH KUM', 'A110.2', { title: 'Bilinguisme et multiculturalisme' }],
    ],
  },

  // =========================================================================
  // CYCLE MASTER 1 — 6 départements FSE
  // =========================================================================
  {
    program: 'ORI',
    level: 'M1',
    defaultRoom: 'A110.3',
    notes: 'Master 1 IOE (Intervention, Orientation et Éducation Extrascolaire — FSE) — Semestre 1 2025-2026 (31 octobre 2025).',
    sessions: [
      ['Mardi', H1, 'IOE 437', 'NANA / OMGBA / MVOUM APATTO', 'A110.3', { title: 'Anthropologie de l’orientation et gestion des groupes' }],
      ['Mardi', H2, 'IOE 437', 'NANA / OMGBA / MVOUM APATTO', 'A110.3', { title: 'Anthropologie de l’orientation et gestion des groupes' }],
      ['Mardi', H3, 'IOE 417', 'NGAMALEU / NANA', 'A110.3', { title: 'Dynamique de groupe, ergonomie et mobilisation communautaire' }],
      ['Mardi', H4, 'IOE 417', 'NGAMALEU / NANA', 'A110.3', { title: 'Dynamique de groupe, ergonomie et mobilisation communautaire' }],

      ['Samedi', H1, 'IOE 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A225', { group: 'GA', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H2, 'IOE 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A225', { group: 'GA', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H3, 'IOE 457', 'SHAIBOU / KENNETH / NJINDAM / AWAH KUM / AYISSI KOUNA / MVOUM APATTO', 'A225', { group: 'GA', title: 'Informatique' }],
      ['Samedi', H4, 'IOE 467', 'AMOUGOU / MOUTO / PEMGBOU FALIMATOU / ENGOZO’O', 'A225', { group: 'GA', title: 'Langue et communication' }],

      ['Samedi', H1, 'IOE 457', 'SHAIBOU / KENNETH / NJINDAM / AWAH KUM / AYISSI KOUNA / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Informatique' }],
      ['Samedi', H2, 'IOE 467', 'AMOUGOU / MOUTO / PEMGBOU FALIMATOU / ENGOZO’O', 'A110.4', { group: 'GB', title: 'Langue et communication' }],
      ['Samedi', H3, 'IOE 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H4, 'IOE 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
    ],
  },
  {
    program: 'EFE',
    level: 'M1',
    defaultRoom: 'S60A',
    notes: 'Master 1 EFE (Enseignements Fondamentaux en Éducation — FSE) — Semestre 1 2025-2026 (31 octobre 2025).',
    sessions: [
      ['Mardi', H1, 'EFE 417', 'MAPTO / TCHOUNKOUE / WAKEU', 'S60A', { title: 'Théories éducatives et sociales' }],
      ['Mardi', H2, 'EFE 417', 'MAPTO / TCHOUNKOUE / WAKEU', 'S60A', { title: 'Théories éducatives et sociales' }],
      ['Mardi', H3, 'EFE 437', 'EYENGA / MAPTO / WAKEU', 'S60A', { title: 'Séminaire de Lecture et d’écriture des textes scientifiques et réflexifs' }],
      ['Mardi', H4, 'EFE 437', 'EYENGA / MAPTO / WAKEU', 'S60A', { title: 'Séminaire de Lecture et d’écriture des textes scientifiques et réflexifs' }],

      ['Samedi', H1, 'EFE 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A225', { group: 'GA', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H2, 'EFE 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A225', { group: 'GA', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H3, 'EFE 457', 'SHAIBOU / KENNETH / NJINDAM / AWAH KUM / AYISSI KOUNA / MVOUM APATTO', 'A225', { group: 'GA', title: 'Informatique' }],
      ['Samedi', H4, 'EFE 467', 'AMOUGOU / MOUTO / PEMGBOU FALIMATOU / ENGOZO’O', 'A225', { group: 'GA', title: 'Langue et communication' }],

      ['Samedi', H1, 'EFE 457', 'SHAIBOU / KENNETH / NJINDAM / AWAH KUM / AYISSI KOUNA / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Informatique' }],
      ['Samedi', H2, 'EFE 467', 'AMOUGOU / MOUTO / PEMGBOU FALIMATOU / ENGOZO’O', 'A110.4', { group: 'GB', title: 'Langue et communication' }],
      ['Samedi', H3, 'EFE 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H4, 'EFE 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
    ],
  },
  {
    program: 'DID',
    level: 'M1',
    defaultRoom: 'A110.1',
    notes: 'Master 1 DID (Didactique des Disciplines — FSE) — Semestre 1 2025-2026 (31 octobre 2025).',
    sessions: [
      ['Vendredi', H1, 'DID 417', 'MENYE / NJOYA / NGONG / ABOMO Michel', 'A110.1', { title: 'Théories éducatives et sociales' }],
      ['Vendredi', H2, 'DID 417', 'MENYE / NJOYA / NGONG / ABOMO Michel', 'A110.1', { title: 'Théories éducatives et sociales' }],
      ['Vendredi', H3, 'DID 437', 'TOUA / BANGA / MOUTO / TSAMO / ENGOZO’O / NJINDAM / NGONG / NJOYA / EKOTO ABOYO', 'A110.1', { title: 'Séminaire de lecture et d’écriture des textes scientifiques' }],
      ['Vendredi', H4, 'DID 437', 'TOUA / BANGA / MOUTO / TSAMO / ENGOZO’O / NJINDAM / NGONG / NJOYA / EKOTO ABOYO', 'A110.1', { title: 'Séminaire de lecture et d’écriture des textes scientifiques' }],

      ['Samedi', H1, 'DID 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A225', { group: 'GA', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H2, 'DID 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A225', { group: 'GA', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H3, 'DID 457', 'SHAIBOU / KENNETH / NJINDAM / AWAH KUM / AYISSI KOUNA / MVOUM APATTO', 'A225', { group: 'GA', title: 'Informatique' }],
      ['Samedi', H4, 'DID 467', 'AMOUGOU / MOUTO / PEMGBOU FALIMATOU / ENGOZO’O', 'A225', { group: 'GA', title: 'Langue et communication' }],

      ['Samedi', H1, 'DID 457', 'SHAIBOU / KENNETH / NJINDAM / AWAH KUM / AYISSI KOUNA / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Informatique' }],
      ['Samedi', H2, 'DID 467', 'AMOUGOU / MOUTO / PEMGBOU FALIMATOU / ENGOZO’O', 'A110.4', { group: 'GB', title: 'Langue et communication' }],
      ['Samedi', H3, 'DID 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H4, 'DID 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
    ],
  },
  {
    program: 'MEDU',
    level: 'M1',
    defaultRoom: 'A110.2',
    notes: 'Master 1 MED (Management de l’Éducation — FSE) — Semestre 1 2025-2026 (31 octobre 2025).',
    sessions: [
      ['Mercredi', H1, 'MED 437', 'Pr. Ndjebakal / Dr Litumbe / Dr Njonje / Dr Mbiakop / Oyono Adams', 'A110.2', { title: 'Gestion des ressources matérielles et financières' }],
      ['Mercredi', H2, 'MED 437', 'Pr. Ndjebakal / Dr Litumbe / Dr Njonje / Dr Mbiakop / Oyono Adams', 'A110.2', { title: 'Gestion des ressources matérielles et financières' }],
      ['Mercredi', H3, 'MED 417', 'Pr. Ndjebakal / Mbiakop / Dr Litumbe / Dr Njonje / OMGBA Jean Joël / Mbella Mbappe', 'A110.2', { title: 'Théories appliquées au management de l’éducation' }],
      ['Mercredi', H4, 'MED 417', 'Pr. Ndjebakal / Mbiakop / Dr Litumbe / Dr Njonje / OMGBA Jean Joël / Mbella Mbappe', 'A110.2', { title: 'Théories appliquées au management de l’éducation' }],

      ['Samedi', H1, 'MED 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A225', { group: 'GA', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H2, 'MED 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A225', { group: 'GA', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H3, 'MED 457', 'SHAIBOU / KENNETH / NJINDAM / AWAH KUM / AYISSI KOUNA / MVOUM APATTO', 'A225', { group: 'GA', title: 'Informatique' }],
      ['Samedi', H4, 'MED 467', 'AMOUGOU / MOUTO / PEMGBOU FALIMATOU / ENGOZO’O', 'A225', { group: 'GA', title: 'Langue et communication' }],

      ['Samedi', H1, 'MED 457', 'SHAIBOU / KENNETH / NJINDAM / AWAH KUM / AYISSI KOUNA / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Informatique' }],
      ['Samedi', H2, 'MED 467', 'AMOUGOU / MOUTO / PEMGBOU FALIMATOU / ENGOZO’O', 'A110.4', { group: 'GB', title: 'Langue et communication' }],
      ['Samedi', H3, 'MED 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H4, 'MED 427', 'NGAMALEU / MENGOUA / TOUA / GUIAKE / MVOUM APATTO', 'A110.4', { group: 'GB', title: 'Méthodologie (Méthode quantitative/qualitative)' }],
    ],
  },
  {
    program: 'CUR',
    level: 'M1',
    defaultRoom: 'A110.3',
    provisional: true,
    notes: 'Master 1 CEV (Curricula et Évaluation — FSE) — Semestre 1 2025-2026 (provisoire du 12 septembre 2025).',
    sessions: [
      ['Mercredi', H1, 'CEV 447', 'Maingari / Nguelle / Kenneth / Mimfoumou', 'A110.3', { title: 'Évaluation des manuels scolaires' }],
      ['Mercredi', H2, 'CEV 447', 'Maingari / Nguelle / Kenneth / Mimfoumou', 'A110.3', { title: 'Évaluation des manuels scolaires' }],
      ['Mercredi', H3, 'CEV 437', 'Pr Maingari / Ndjonmbog / Guiaké Mathias / Mimfoumou', 'A110.3', { title: 'Éducation comparée et mondialisation' }],
      ['Mercredi', H4, 'CEV 437', 'Pr Maingari / Ndjonmbog / Guiaké Mathias / Mimfoumou', 'A110.3', { title: 'Éducation comparée et mondialisation' }],

      ['Jeudi', H1, 'CEV 417', 'Maingari / Shaibou / Nguele / Kenneth', 'A110.3', { title: 'Fondements et théories du Curriculum' }],
      ['Jeudi', H2, 'CEV 417', 'Maingari / Shaibou / Nguele / Kenneth', 'A110.3', { title: 'Fondements et théories du Curriculum' }],
      ['Jeudi', H3, 'CEV 467', 'Mme METO’O Falimatou / TCHOUNKOUE / Dr EKEMBE', 'A110.3', { title: 'Langue et communication' }],

      ['Samedi', H1, 'CEV 427', 'Pr Chaffi / Shaibou / Guiaké / Oyono Adams', 'S225', { title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H2, 'CEV 427', 'Pr Chaffi / Shaibou / Guiaké / Oyono Adams', 'S225', { title: 'Méthodologie (Méthode quantitative/qualitative)' }],
      ['Samedi', H3, 'CEV 457', 'Shaibou', 'S225', { title: 'Informatique' }],
      ['Samedi', H4, 'CEV 447', 'Dr Mbiakop / Guiaké Mathias / Njonje / Kenneth', 'S225', { title: 'Stage' }],
      ['Samedi', H5, 'CEV 447', 'Dr Mbiakop / Guiaké Mathias / Njonje / Kenneth', 'S225', { title: 'Stage' }],
    ],
  },
  {
    program: 'EDS',
    level: 'M1',
    defaultRoom: 'A110.1',
    provisional: true,
    notes: 'Master 1 EDS (Éducation Spécialisée — FSE) — Semestre 1 2025-2026 (provisoire du 12 septembre 2025).',
    sessions: [
      ['Lundi', H2, 'EDS 417', 'BANINDJEL / TAMO', 'A110.1', { title: 'Clinique du handicap' }],
      ['Lundi', H3, 'EDS 417', 'BANINDJEL / TAMO', 'A110.1', { title: 'Clinique du handicap' }],

      ['Mardi', H1, 'EDS 437', 'EDZOUGOU / BONGUEN', 'A110.1', { title: 'Orthophonie et orthopédagogie' }],
      ['Mardi', H2, 'EDS 437', 'EDZOUGOU / BONGUEN', 'A110.1', { title: 'Orthophonie et orthopédagogie' }],
      ['Mardi', H3, 'EDS 467', 'BANINDJEL / IGOUI', 'A110.1', { title: 'Biologie et psychophysiologie' }],
      ['Mardi', H4, 'EDS 467', 'BANINDJEL / IGOUI', 'A110.1', { title: 'Biologie et psychophysiologie' }],

      ['Samedi', H1, 'EDS 427', 'NGAMALEU / TAMO', 'A110.1', { title: 'Méthodologie de recherche 1' }],
      ['Samedi', H2, 'EDS 427', 'NGAMALEU / TAMO', 'A110.1', { title: 'Méthodologie de recherche 1' }],
      ['Samedi', H3, 'EDS 457', 'SHAÏBOU / OMGBA', 'A110.1', { title: 'Informatique' }],
      ['Samedi', H4, 'EDS 447', 'BANINDJEL / TAMO', 'A110.1', { title: 'Stage' }],
      ['Samedi', H5, 'EDS 447', 'BANINDJEL / TAMO', 'A110.1', { title: 'Stage' }],
    ],
  },

  // =========================================================================
  // CYCLE MASTER 2 — 6 départements FSE (janvier–février 2026)
  // =========================================================================
  {
    program: 'CUR',
    level: 'M2',
    defaultRoom: 'A110.3',
    provisional: true,
    notes: 'Master 2 CEV (Curricula et Évaluation — FSE) — Semestre 1 2025-2026 (9 février 2026).',
    sessions: [
      ['Lundi', H1, 'CEV 529', 'Shaibou / Nguele / Mimfoumou', 'A110.3', { title: 'Éducation au développement durable' }],
      ['Lundi', H2, 'CEV 529', 'Shaibou / Nguele / Mimfoumou', 'A110.3', { title: 'Éducation au développement durable' }],
      ['Lundi', H3, 'CEV 539', 'Kenneth / Shaibou / Nguele', 'A110.3', { title: 'Évaluation et IA' }],
      ['Lundi', H4, 'CEV 539', 'Kenneth / Shaibou / Nguele', 'A110.3', { title: 'Évaluation et IA' }],
      ['Lundi', H5, 'CEV 569 A', 'Shaibou / Nguele', 'A110.3', { title: 'A-Implémentation et évaluation des curricula : Pratiques et tests Psycho-techniques', optional: true }],

      ['Mardi', H1, 'CEV 519', 'Pr Chaffi / Shaibou / Oyono Adams', 'A110.4', { title: 'Analyse et modélisation des données' }],
      ['Mardi', H2, 'CEV 519', 'Pr Chaffi / Shaibou / Oyono Adams', 'A110.4', { title: 'Analyse et modélisation des données' }],
      ['Mardi', H3, 'CEV 559', 'Ndjebakal / Dr Mbiakop / Kenneth / Litumbe / Dr. Njonje', 'A110.4', { title: 'Techniques de création d’entreprises' }],
      ['Mardi', H4, 'CEV 549', 'Dr Mbiakop / Guiaké Mathias / Njonje / Kenneth', 'A110.4', { title: 'Stage pratique dans les organisations socio-professionnelles' }],
      ['Mardi', H5, 'CEV 569 B', 'Chaffi / Kenneth', 'A110.4', { title: 'A-Implémentation et évaluation des curricula : Pratiques et tests Psycho-techniques', optional: true }],
    ],
  },
  {
    program: 'MEDU',
    level: 'M2',
    defaultRoom: 'A110.4',
    provisional: true,
    notes: 'Master 2 MED (Management de l’Éducation — FSE) — Semestre 1 2025-2026 (9 février 2026).',
    sessions: [
      ['Mardi', H1, 'MED 519', 'Pr Chaffi / Shaibou / Oyono Adams', 'A110.4', { title: 'Analyse et modélisation des données' }],
      ['Mardi', H2, 'MED 519', 'Pr Chaffi / Shaibou / Oyono Adams', 'A110.4', { title: 'Analyse et modélisation des données' }],
      ['Mardi', H3, 'MED 559', 'Ndjebakal / Dr Mbiakop / Kenneth / Litumbe / Dr. Njonje', 'A110.4', { title: 'Techniques de création d’entreprises' }],
      ['Mardi', H4, 'MED 549', 'Dr Mbiakop / Guiaké Mathias / Njonje / Kenneth', 'A110.4', { title: 'Stage pratique dans les organisations socio-professionnelles' }],
      ['Mardi', H5, 'MED 569 B', 'Mbiakop / Litumbe / Njonje', 'A110.4', { title: 'Gestion des projets', optional: true }],

      ['Mercredi', H1, 'MED 569 A', 'Ndjebakal / Dr Sii / Guiaké / Mbiakop / Oyono Adams / Njonje', 'A110.1', { title: 'Administration et planification de l’éducation', optional: true }],
      ['Mercredi', H2, 'MED 529', 'Pr Maingari / Pr Fozing / Dr Mbiakop / Guiake / Oyono Adams', 'A110.1', { title: 'Sociologie et économie de l’éducation' }],
      ['Mercredi', H3, 'MED 529', 'Pr Maingari / Pr Fozing / Dr Mbiakop / Guiake / Oyono Adams', 'A110.1', { title: 'Sociologie et économie de l’éducation' }],
      ['Mercredi', H4, 'MED 539', 'Dr Ndjonmbog / Dr Sii / Dr Litumbe / Mbiakop / Njonje', 'A110.1', { title: 'Politiques et stratégies en éducation' }],
      ['Mercredi', H5, 'MED 539', 'Dr Ndjonmbog / Dr Sii / Dr Litumbe / Mbiakop / Njonje', 'A110.1', { title: 'Politiques et stratégies en éducation' }],
    ],
  },
  {
    program: 'EDS',
    level: 'M2',
    defaultRoom: 'A110.4',
    notes: 'Master 2 EDS (Éducation Spécialisée — FSE) — Semestre 1 2025-2026 (2 février 2026).',
    sessions: [
      ['Vendredi', H1, 'EDS 519', 'NGAMALEU / TAMO / MENGOUA', 'A110.4', { title: 'Méthodologie de la recherche' }],
      ['Vendredi', H2, 'EDS 519', 'NGAMALEU / TAMO / MENGOUA', 'A110.4', { title: 'Méthodologie de la recherche' }],
      ['Vendredi', H3, 'EDS 529', 'EDZOUGOU / ZAMBO / AKOA', 'A110.4', { title: 'Droits de l’homme des personnes en situation de handicap' }],
      ['Vendredi', H4, 'EDS 529', 'EDZOUGOU / ZAMBO / AKOA', 'A110.4', { title: 'Droits de l’homme des personnes en situation de handicap' }],
      ['Vendredi', H5, 'EDS 559', 'NANA / MENGOUA / OMGBA', 'A110.4', { title: 'Entrepreneuriat et projets socioéducatifs' }],
      ['Vendredi', H6, 'EDS 569 C', 'BANINDJEL / ESSOH / MBOYANA / AKOA', 'A110.4', { title: 'Problématiques sociales du handicap', optional: true }],

      ['Samedi', H1, 'EDS 539', 'MGBWA / IGOUI / TAMO', 'A110.1', { title: 'Approches cliniques de la déficience' }],
      ['Samedi', H2, 'EDS 539', 'MGBWA / IGOUI / TAMO', 'A110.1', { title: 'Approches cliniques de la déficience' }],
      ['Samedi', H3, 'EDS 549', 'TAMO / ZAMBO / OMGBA', 'A110.1', { title: 'Stage sur terrain' }],
      ['Samedi', H4, 'EDS 549', 'TAMO / ZAMBO / OMGBA', 'A110.1', { title: 'Stage sur terrain' }],
      ['Samedi', H5, 'EDS 569 B', 'BANINDJEL / ESSOH / MBOYANA', 'A110.1', { title: 'Professionnel des déficiences motrices et sensorielles', optional: true }],
      ['Samedi', H6, 'EDS 569 A', 'MGBWA / IGOUI / MBOYANA', 'A110.1', { title: 'Professionnel des déficiences mentales et intellectuelles', optional: true }],
    ],
  },
  {
    program: 'ORI',
    level: 'M2',
    defaultRoom: 'A110.4',
    notes: 'Master 2 IOE (Intervention, Orientation et Éducation Extrascolaire — FSE) — Semestre 1 2025-2026 (2 février 2026).',
    sessions: [
      ['Mercredi', H1, 'IOE 519', 'NGAMALEU / TAMO / MENGOUA', 'A110.4', { title: 'Méthodologie de la recherche' }],
      ['Mercredi', H2, 'IOE 519', 'NGAMALEU / TAMO / MENGOUA', 'A110.4', { title: 'Méthodologie de la recherche' }],
      ['Mercredi', H3, 'IOE 529', 'NANA / OMGBA / MBOYANA', 'A110.4', { title: 'Orientation et développement de carrière' }],
      ['Mercredi', H4, 'IOE 529', 'NANA / OMGBA / MBOYANA', 'A110.4', { title: 'Orientation et développement de carrière' }],
      ['Mercredi', H5, 'IOE 559', 'MENGOUA / OMGBA', 'A110.4', { title: 'Entrepreneuriat et projets socioéducatifs' }],
      ['Mercredi', H6, 'IOE 569 C', 'BANINDJEL / AKOA / IGOUI', 'A110.4', { title: 'Andragogie évolutive et éducative extrascolaire', optional: true }],

      ['Jeudi', H1, 'IOE 539', 'AKOA / MENGOUA / ZAMBO', 'A110.4', { title: 'Théorisation des situations éducatives en extrascolaire' }],
      ['Jeudi', H2, 'IOE 539', 'AKOA / MENGOUA / ZAMBO', 'A110.4', { title: 'Théorisation des situations éducatives en extrascolaire' }],
      ['Jeudi', H3, 'IOE 549', 'NANA / MBOYANA', 'A110.4', { title: 'Stage sur le terrain' }],
      ['Jeudi', H4, 'IOE 549', 'NANA / MBOYANA', 'A110.4', { title: 'Stage sur le terrain' }],
      ['Jeudi', H5, 'IOE 569 B', 'MGBWA / NANA / AKOA', 'A110.4', { title: 'Ingénieur conseil en orientation', optional: true }],
      ['Jeudi', H6, 'IOE 569 A', 'EDZOUGOU / AKOA / IGOUI', 'A110.4', { title: 'Écologie du développement humain', optional: true }],
    ],
  },
  {
    program: 'DID',
    level: 'M2',
    defaultRoom: 'S60',
    notes: 'Master 2 DID (Didactique des Disciplines — FSE) — Semestre 1 2025-2026 (2 février 2026).',
    sessions: [
      ['Vendredi', H1, 'DID 511', 'Pr BIAKOLO / Dr EKOTO / Dr NGONO / Pr DIMI', 'S60', { title: 'Épistémologie (Histoire de la discipline, Rapport aux savoirs, Analyse épistémologique du fait éducatif)' }],
      ['Vendredi', H2, 'DID 511', 'Pr BIAKOLO / Dr EKOTO / Dr NGONO / Pr DIMI', 'S60', { title: 'Épistémologie (Histoire de la discipline, Rapport aux savoirs, Analyse épistémologique du fait éducatif)' }],
      ['Vendredi', H3, 'DID 551', 'Pr NDJEBAKAL / Dr NGONG / Dr NJOYA / Dr ENGOZO’O', 'S60', { title: 'Entrepreneuriat (Outils de création d’entreprises & montage des projets)' }],
      ['Vendredi', H4, 'DID 561', 'Pr BANGA / Dr NGODEBO / Dr TOUA / Dr MENYE', 'S60', { title: 'Option 1 : Ingénierie didactique (Construction et évaluation des dispositifs hybrides)', optional: true }],
      ['Vendredi', H5, 'DID 521', 'Pr AMOUGOU / Pr BANGA / Pr MANGA / Pr MBA / Dr MBEH / Dr TOUA / Dr NJINDAM / Dr TSAMO / Dr NGONG / Dr MENYE / Dr ENGOZO’O / Dr EKOTO / Dr AMBOMO / Dr NGODEBO / Dr TCHOKOMENI / Dr MENDOUGA', 'S60', { type: 'TD', title: 'Analyse des pratiques didactiques : Ateliers d’analyse de pratiques langagières' }],

      ['Samedi', H1, 'DID 531', 'Dr TOUA / Dr EKOTO / Dr AMBOMO / Dr NJINDAM / Dr MENYE', 'S60', { title: 'Intervention éducative : Concepts, théories, techniques, modèles et régularisation des apprentissages' }],
      ['Samedi', H2, 'DID 531', 'Dr TOUA / Dr EKOTO / Dr AMBOMO / Dr NJINDAM / Dr MENYE', 'S60', { title: 'Intervention éducative : Concepts, théories, techniques, modèles et régularisation des apprentissages' }],
      ['Samedi', H3, 'DID 521', 'Pr AMOUGOU / Pr BANGA / Dr MENYE / Dr EKOTO', 'S60', { title: 'Analyses des pratiques didactiques : Généralités, concepts et dispositifs' }],
      ['Samedi', H4, 'DID 521', 'Pr AMOUGOU / Pr BANGA / Pr MANGA / Pr MBA / Dr MBEH / Dr TOUA / Dr NJINDAM / Dr TSAMO / Dr NGONG / Dr MENYE / Dr ENGOZO’O / Dr EKOTO / Dr AMBOMO / Dr NGODEBO / Dr TCHOKOMENI / Dr MENDOUGA', 'S60', { type: 'TD', title: 'Analyse des pratiques didactiques : Ateliers de typologie des pratiques disciplinaires' }],
      ['Samedi', H5, 'DID 521', 'Pr AMOUGOU / Pr BANGA / Pr MANGA / Pr MBA / Dr MBEH / Dr TOUA / Dr NJINDAM / Dr TSAMO / Dr NGONG / Dr MENYE / Dr ENGOZO’O / Dr EKOTO / Dr AMBOMO / Dr NGODEBO / Dr TCHOKOMENI / Dr MENDOUGA', 'S60', { type: 'TD', title: 'Analyse des pratiques didactiques : Ateliers de typologie des pratiques disciplinaires' }],
    ],
  },
  {
    program: 'EFE',
    level: 'M2',
    defaultRoom: 'S60',
    notes: 'Master 2 EFE (Enseignements Fondamentaux en Éducation — FSE) — Semestre 1 2025-2026 (22 janvier 2026).',
    sessions: [
      ['Mercredi', H1, 'EFE 511', 'EYENGA / MAPTO / AWAH KUM', 'S60', { title: 'Méthodologie du mémoire' }],
      ['Mercredi', H2, 'EFE 511', 'EYENGA / MAPTO / AWAH KUM', 'S60', { title: 'Méthodologie du mémoire' }],
      ['Mercredi', H3, 'EFE 521', 'EYENGA / MAPTO / TCHOUNKOUE / AWAH KUM', 'S60', { title: 'La démarche de la recherche : Collecte et analyse des données' }],
      ['Mercredi', H4, 'EFE 521', 'EYENGA / MAPTO / TCHOUNKOUE / AWAH KUM', 'S60', { title: 'La démarche de la recherche : Collecte et analyse des données' }],
      ['Mercredi', H5, 'EFE 551', 'NDJEBAKAL / TCHOUNKOUE / AWAH KUM', 'S60', { title: 'Technique de création d’entreprise et employabilité' }],

      ['Jeudi', H1, 'EFE 531', 'MAPTO / BIOLO / AYISSI KOUNA', 'S60', { title: 'TIC et pratique en ingénierie de formation dans les systèmes éducatifs' }],
      ['Jeudi', H2, 'EFE 531', 'MAPTO / BIOLO / AYISSI KOUNA', 'S60', { title: 'TIC et pratique en ingénierie de formation dans les systèmes éducatifs' }],
      ['Jeudi', H3, 'EFE 561', 'EYENGA / MAPTO / BIOLO / TCHOUNKOUE', 'S60', { title: 'Savoirs et développement de l’éducation en Afrique' }],
      ['Jeudi', H4, 'EFE 561B', 'MAPTO / WAKEU', 'S60', { title: 'Psychologie de l’école et de la famille', optional: true }],
      ['Jeudi', H5, 'EFE 561B', 'BIOLO / SHAIBOU / AYISSI KOUNA', 'S60', { title: 'L’Afrique, les TIC et l’éducation', optional: true }],
    ],
  },
]

export function expandSession(timetable, session) {
  const [day, range, code, teachers, room, options = {}] = session
  const [startTime, endTime] = range.split('-')
  return {
    program: timetable.program,
    level: timetable.level,
    day,
    startTime,
    endTime,
    code,
    teachers: teachers || '',
    room: room || timetable.defaultRoom || '',
    type: options.type || 'CM',
    group: options.group || '',
    title: options.title || '',
    optional: Boolean(options.optional),
    provisional: Boolean(timetable.provisional),
  }
}
