/**
 * Référentiel académique — Université de Yaoundé I, Faculté des Arts, Lettres et Sciences Humaines (FALSH),
 * semestre 1 de l’année 2024-2025 (dernière édition publique archivée sur Dukwat : https://dukwat.com).
 *
 * Sources officielles vérifiées (PDF signés du Doyen / Chefs de département, https://dukwat.com/uploads/) :
 *  - L1 multi-départements (04 octobre 2024, 7 pages) : `Emploi_de_Temps_L1_S1_2024-2025__1732782575.pdf`
 *    (GEO, LMF, SOC, HIS, PSY, LAL, ESP, BIA/BIF->BIL, ANT, PHI, LCA, ALL, LCC, ENG->ANG, ASC, AGP, APH).
 *  - SDL L1, L2, L3 (Département des Sciences du Langage, nov. 2024) :
 *    `Emploi_L1_sem1_2024-2025pdf_1732782577.pdf`, `Emploi_L2_2024-2025pdf_1732782574.pdf`, `Emploi_L3_2024-2025pdf_1732782572.pdf`.
 *  - PHI L3 (Département de Philosophie, 17 septembre 2024) : `Emploi_du_temps_Licence_3_1729870739.pdf`.
 *  - M1 multi-départements (12 septembre 2024, provisoire, 11 pages) : `Emplois_Temps_du_S1_M1_2024-2025__1732782570.pdf`
 *    (GEO, HIS, SOC, SDL, ALL, LMF, LAL, LCC, BIL, ANG, APH, ASC, AGP, ESP, PHI, ANT, LCA).
 *  - GEO M2 (Département de Géographie, 2024-2025) : `EMPLOI_DU_TEMPS_MASTER_II_24_-_25_(1)_1732866539.pdf`.
 *
 * Note d’intégrité : pour `SDL L1`, la feuille départementale officielle (nov. 2024) avec enseignants
 * et intitulés est privilégiée par rapport à la pré-répartition générale d’Amphi 501 (4 oct. 2024).
 */

export const FACULTY = { code: 'FALSH', id: 'falsh', name: 'Faculté des Arts, Lettres et Sciences Humaines (FALSH)' }
export const ACADEMIC_YEAR = '2024-2025'
export const SEMESTER = 1
export const SOURCE = 'UY1 FALSH (dukwat.com) — 2024-2025 S1'
export const SOURCE_URL = 'https://dukwat.com/towns/yaounde/faculte%20des%20lettres'

const H1 = '07:30-09:30'
const H2 = '09:45-11:45'
const H3 = '12:00-14:00'
const H4 = '14:15-16:15'
const H5 = '16:30-18:30'
const H6 = '18:45-20:45'

export const CLASSROOMS = [
  { code: 'A1003', name: 'Amphi 1003 (FALSH)', kind: 'AMPHI', capacity: 1000, building: 'FALSH' },
  { code: 'A702', name: 'Amphi 702 (FALSH)', kind: 'AMPHI', capacity: 700, building: 'FALSH' },
  { code: 'A501', name: 'Amphi 501 (FALSH)', kind: 'AMPHI', capacity: 500, building: 'FALSH' },
  { code: 'A300', name: 'Amphi 300 (FALSH)', kind: 'AMPHI', capacity: 300, building: 'FALSH' },
  { code: 'S05', name: 'Salle S05 (FALSH)', kind: 'SALLE', building: 'FALSH' },
  { code: 'E203', name: 'Salle E203 (FALSH)', kind: 'SALLE', building: 'FALSH' },
  { code: 'E204', name: 'Salle E204 (FALSH)', kind: 'SALLE', building: 'FALSH' },
  { code: 'E114', name: 'Salle E114 (FALSH)', kind: 'SALLE', building: 'FALSH' },
  { code: 'NB13', name: 'Nouveau Bloc 13 (NB13)', kind: 'SALLE', building: 'Nouveau Bloc FALSH' },
  { code: 'NB22', name: 'Nouveau Bloc 22 (NB22)', kind: 'SALLE', building: 'Nouveau Bloc FALSH' },
  { code: 'NBP1', name: 'Nouveau Bloc P1 (NBP1)', kind: 'SALLE', building: 'Nouveau Bloc FALSH' },
  { code: 'ANNEXE1', name: 'Annexe 1 (FALSH)', kind: 'SALLE', building: 'Annexe FALSH' },
  { code: 'ANNEXE2', name: 'Annexe 2 (FALSH)', kind: 'SALLE', building: 'Annexe FALSH' },
  { code: 'PAV1', name: 'Pavillon 1 (FALSH)', kind: 'SALLE', building: 'Pavillons FALSH' },
  { code: 'PAV2', name: 'Pavillon 2 (FALSH)', kind: 'SALLE', building: 'Pavillons FALSH' },
  { code: 'PAV3', name: 'Pavillon 3 (FALSH)', kind: 'SALLE', building: 'Pavillons FALSH' },
  { code: 'LABO APH', name: 'Laboratoire APH (FALSH)', kind: 'LABO', building: 'FALSH' },
  { code: 'LABO AGP', name: 'Laboratoire AGP (FALSH)', kind: 'LABO', building: 'FALSH' },
]

export const TIMETABLES = [
  // =========================================================================
  // L1 — multi-départements (04 octobre 2024)
  // =========================================================================
  {
    program: 'GEO',
    level: 'L1',
    defaultRoom: 'A1003',
    notes: 'Géographie L1 — Amphi 1003, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'GEO 111', '', 'A1003', {}],
      ['Lundi', H2, 'GEO 121', '', 'A1003', {}],
      ['Mercredi', H1, 'GEO 131', '', 'A1003', {}],
      ['Mercredi', H2, 'GEO 141', '', 'A1003', {}],
      ['Mercredi', H3, 'GEO 152', '', 'A1003', { title: 'Formation Bilingue' }],
    ],
  },
  {
    program: 'LMF',
    level: 'L1',
    defaultRoom: 'A1003',
    notes: 'Lettres Modernes Françaises L1 — Amphi 1003, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Mardi', H1, 'LMF 111', '', 'A1003', {}],
      ['Mardi', H2, 'LMF 121', '', 'A1003', {}],
      ['Jeudi', H3, 'LMF 131', '', 'A1003', {}],
      ['Jeudi', H4, 'LMF 141', '', 'A1003', {}],
      ['Vendredi', H1, 'SOC/LMF 152', '', 'A1003', { group: 'Tronc commun', title: 'Formation Bilingue (SOC/LMF)' }],
      ['Vendredi', H2, 'SOC/LMF 152', '', 'A1003', { group: 'Tronc commun', title: 'Formation Bilingue (SOC/LMF)' }],
    ],
  },
  {
    program: 'SOC',
    level: 'L1',
    defaultRoom: 'A1003',
    notes: 'Sociologie L1 — Amphi 1003, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Mardi', H3, 'SOC 111', '', 'A1003', {}],
      ['Mardi', H4, 'SOC 121', '', 'A1003', {}],
      ['Jeudi', H1, 'SOC 131', '', 'A1003', {}],
      ['Jeudi', H2, 'SOC 141', '', 'A1003', {}],
      ['Vendredi', H1, 'SOC/LMF 152', '', 'A1003', { group: 'Tronc commun', title: 'Formation Bilingue (SOC/LMF)' }],
      ['Vendredi', H2, 'SOC/LMF 152', '', 'A1003', { group: 'Tronc commun', title: 'Formation Bilingue (SOC/LMF)' }],
    ],
  },
  {
    program: 'HIS',
    level: 'L1',
    defaultRoom: 'A702',
    notes: 'Histoire L1 — Amphi 702, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Mardi', H1, 'HIS 111', '', 'A702', {}],
      ['Mardi', H2, 'HIS 121', '', 'A702', {}],
      ['Mardi', H3, 'HIS 152', '', 'A702', { title: 'Formation Bilingue' }],
      ['Jeudi', H1, 'HIS 131', '', 'A702', {}],
      ['Jeudi', H2, 'HIS 141', '', 'A702', {}],
    ],
  },
  {
    program: 'PSY',
    level: 'L1',
    defaultRoom: 'A501',
    notes: 'Psychologie L1 — Amphi 501, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'PSY 111', '', 'A501', {}],
      ['Lundi', H2, 'PSY 121', '', 'A501', {}],
      ['Lundi', H3, 'PSY/SDL 152', '', 'A501', { group: 'Tronc commun', title: 'Formation Bilingue (PSY/SDL)' }],
      ['Mercredi', H3, 'PSY 131', '', 'A501', {}],
      ['Mercredi', H4, 'PSY 141', '', 'A501', {}],
      ['Mercredi', H5, 'PSY/SDL 152', '', 'A501', { group: 'Tronc commun', title: 'Formation Bilingue (PSY/SDL)' }],
    ],
  },
  {
    program: 'LAL',
    level: 'L1',
    defaultRoom: 'A501',
    notes: 'Langues Africaines et Linguistique L1 — Amphi 501, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Mardi', H1, 'LAL 111', '', 'A501', {}],
      ['Mardi', H2, 'LAL 121', '', 'A501', {}],
      ['Mardi', H3, 'LAL/ESP 152', '', 'A501', { group: 'Tronc commun', title: 'Formation Bilingue (LAL/ESP)' }],
      ['Jeudi', H3, 'LAL 131', '', 'A501', {}],
      ['Jeudi', H4, 'LAL 141', '', 'A501', {}],
      ['Jeudi', H5, 'LAL/ESP 152', '', 'A501', { group: 'Tronc commun', title: 'Formation Bilingue (LAL/ESP)' }],
    ],
  },
  {
    program: 'ESP',
    level: 'L1',
    defaultRoom: 'A501',
    notes: 'Espagnol L1 — Amphi 501, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Mardi', H3, 'LAL/ESP 152', '', 'A501', { group: 'Tronc commun', title: 'Formation Bilingue (LAL/ESP)' }],
      ['Mardi', H4, 'ESP 111', '', 'A501', {}],
      ['Mardi', H5, 'ESP 121', '', 'A501', {}],
      ['Jeudi', H1, 'ESP 131', '', 'A501', {}],
      ['Jeudi', H2, 'ESP 141', '', 'A501', {}],
      ['Jeudi', H5, 'LAL/ESP 152', '', 'A501', { group: 'Tronc commun', title: 'Formation Bilingue (LAL/ESP)' }],
    ],
  },
  {
    program: 'BIL',
    level: 'L1',
    defaultRoom: 'A501',
    notes: 'Lettres Bilingues L1 (parcours BIA Anglophones & BIF Francophones) — Amphi 501, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Vendredi', H1, 'BIA 131', '', 'A501', { group: 'BIA (Anglophones)' }],
      ['Vendredi', H2, 'BIA 141', '', 'A501', { group: 'BIA (Anglophones)' }],
      ['Vendredi', H3, 'BIF 131', '', 'A501', { group: 'BIF (Francophones)' }],
      ['Vendredi', H4, 'BIF 141', '', 'A501', { group: 'BIF (Francophones)' }],
      ['Vendredi', H5, 'BIA/BIF 152', '', 'A501', { group: 'BIA & BIF', title: 'Formation Bilingue' }],

      ['Samedi', H1, 'BIF 111', '', 'A501', { group: 'BIF (Francophones)' }],
      ['Samedi', H2, 'BIF 121', '', 'A501', { group: 'BIF (Francophones)' }],
      ['Samedi', H3, 'BIA 111', '', 'A501', { group: 'BIA (Anglophones)' }],
      ['Samedi', H4, 'BIA 131', '', 'A501', { group: 'BIA (Anglophones)' }],
      ['Samedi', H5, 'BIA/BIF 152', '', 'A501', { group: 'BIA & BIF', title: 'Formation Bilingue' }],
    ],
  },
  {
    program: 'ANT',
    level: 'L1',
    defaultRoom: 'S05',
    notes: 'Anthropologie L1 — Salle S05, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'ANT 111', '', 'S05', {}],
      ['Lundi', H2, 'ANT 121', '', 'S05', {}],
      ['Lundi', H3, 'ANT/PHI 152', '', 'S05', { group: 'Tronc commun', title: 'Formation Bilingue (ANT/PHI)' }],
      ['Mercredi', H3, 'ANT 131', '', 'S05', {}],
      ['Mercredi', H4, 'ANT 141', '', 'S05', {}],
      ['Mercredi', H5, 'ANT/PHI 152', '', 'S05', { group: 'Tronc commun', title: 'Formation Bilingue (ANT/PHI)' }],
    ],
  },
  {
    program: 'PHI',
    level: 'L1',
    defaultRoom: 'S05',
    notes: 'Philosophie L1 — Salle S05, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Lundi', H3, 'ANT/PHI 152', '', 'S05', { group: 'Tronc commun', title: 'Formation Bilingue (ANT/PHI)' }],
      ['Lundi', H4, 'PHI 111', '', 'S05', {}],
      ['Lundi', H5, 'PHI 121', '', 'S05', {}],
      ['Mercredi', H1, 'PHI 131', '', 'S05', {}],
      ['Mercredi', H2, 'PHI 141', '', 'S05', {}],
      ['Mercredi', H5, 'ANT/PHI 152', '', 'S05', { group: 'Tronc commun', title: 'Formation Bilingue (ANT/PHI)' }],
    ],
  },
  {
    program: 'LCA',
    level: 'L1',
    defaultRoom: 'S05',
    notes: 'Littératures et Civilisations Africaines L1 — Salle S05, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Mardi', H1, 'LCA 111', '', 'S05', {}],
      ['Mardi', H2, 'LCA 121', '', 'S05', {}],
      ['Mardi', H3, 'LCA/ALL 152', '', 'S05', { group: 'Tronc commun', title: 'Formation Bilingue (LCA/ALL)' }],
      ['Jeudi', H3, 'LCA 131', '', 'S05', {}],
      ['Jeudi', H4, 'LCA 141', '', 'S05', {}],
      ['Jeudi', H5, 'LCA/ALL 152', '', 'S05', { group: 'Tronc commun', title: 'Formation Bilingue (LCA/ALL)' }],
    ],
  },
  {
    program: 'ALL',
    level: 'L1',
    defaultRoom: 'S05',
    notes: 'Allemand L1 — Salle S05, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Mardi', H3, 'LCA/ALL 152', '', 'S05', { group: 'Tronc commun', title: 'Formation Bilingue (LCA/ALL)' }],
      ['Mardi', H4, 'ALL 111', '', 'S05', {}],
      ['Mardi', H5, 'ALL 121', '', 'S05', {}],
      ['Jeudi', H1, 'ALL 131', '', 'S05', {}],
      ['Jeudi', H2, 'ALL 141', '', 'S05', {}],
      ['Jeudi', H5, 'LCA/ALL 152', '', 'S05', { group: 'Tronc commun', title: 'Formation Bilingue (LCA/ALL)' }],
    ],
  },
  {
    program: 'LCC',
    level: 'L1',
    defaultRoom: 'S05',
    notes: 'Langues et Cultures Camerounaises L1 — Salles S05 & E203/E204, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Mercredi', H3, 'LCC 131', '', 'E204', {}],
      ['Mercredi', H4, 'LCC 141', '', 'E204', {}],
      ['Vendredi', H1, 'LCC 111', '', 'S05', {}],
      ['Vendredi', H2, 'LCC 121', '', 'S05', {}],
    ],
  },
  {
    program: 'ANG',
    level: 'L1',
    defaultRoom: 'S05',
    notes: 'Anglais et Études Anglophones (ENG) L1 — Salles S05 & E203/E204, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Mercredi', H1, 'ENG 131', '', 'E204', {}],
      ['Mercredi', H2, 'ENG 141', '', 'E204', {}],
      ['Mercredi', H5, 'ENG/PHI 152', '', 'E204', { group: 'Tronc commun', title: 'Formation Bilingue (ENG/PHI)' }],
      ['Vendredi', H3, 'ENG/PHI 152', '', 'S05', { group: 'Tronc commun', title: 'Formation Bilingue (ENG/PHI)' }],
      ['Vendredi', H4, 'ENG 111', '', 'S05', {}],
      ['Vendredi', H5, 'ENG 121', '', 'S05', {}],
    ],
  },
  {
    program: 'ASC',
    level: 'L1',
    defaultRoom: 'PAV3',
    notes: 'Arts du Spectacle et Cinématographie L1 — Pavillon 3, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'ASC 111', '', 'PAV3', {}],
      ['Lundi', H2, 'ASC 121', '', 'PAV3', {}],
      ['Lundi', H3, 'ASC 131', '', 'PAV3', {}],
      ['Lundi', H4, 'ASC 141', '', 'PAV3', {}],
      ['Lundi', H5, 'ASC 152', '', 'PAV3', {}],
      ['Mardi', H1, 'ASC 111', '', 'PAV3', {}],
      ['Mardi', H2, 'ASC 121', '', 'PAV3', {}],
      ['Mardi', H3, 'ASC 131', '', 'PAV3', {}],
      ['Mardi', H4, 'ASC 141', '', 'PAV3', {}],
      ['Mardi', H5, 'ASC 152', '', 'PAV3', {}],
      ['Mercredi', H1, 'ASC 111', '', 'PAV3', {}],
      ['Mercredi', H2, 'ASC 121', '', 'PAV3', {}],
      ['Mercredi', H3, 'ASC 131', '', 'PAV3', {}],
      ['Mercredi', H4, 'ASC 141', '', 'PAV3', {}],
      ['Mercredi', H5, 'ASC 152', '', 'PAV3', {}],
    ],
  },
  {
    program: 'AGP',
    level: 'L1',
    defaultRoom: 'PAV1',
    notes: 'Archéologie et Gestion du Patrimoine L1 — Pavillon 1, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'AGP 111', '', 'PAV1', {}],
      ['Lundi', H2, 'AGP 121', '', 'PAV1', {}],
      ['Lundi', H3, 'AGP 131', '', 'PAV1', {}],
      ['Lundi', H4, 'AGP 141', '', 'PAV1', {}],
      ['Lundi', H5, 'AGP 152', '', 'PAV1', {}],
      ['Mardi', H1, 'AGP 111', '', 'PAV1', {}],
      ['Mardi', H2, 'AGP 121', '', 'PAV1', {}],
      ['Mardi', H3, 'AGP 131', '', 'PAV1', {}],
      ['Mardi', H4, 'AGP 141', '', 'PAV1', {}],
      ['Mardi', H5, 'AGP 152', '', 'PAV1', {}],
      ['Mercredi', H1, 'AGP 111', '', 'PAV1', {}],
      ['Mercredi', H2, 'AGP 121', '', 'PAV1', {}],
      ['Mercredi', H3, 'AGP 131', '', 'PAV1', {}],
      ['Mercredi', H4, 'AGP 141', '', 'PAV1', {}],
      ['Mercredi', H5, 'AGP 152', '', 'PAV1', {}],
    ],
  },
  {
    program: 'APH',
    level: 'L1',
    defaultRoom: 'PAV2',
    notes: 'Arts Plastiques et Histoire de l’Art L1 — Pavillon 2, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'APH 111', '', 'PAV2', {}],
      ['Lundi', H2, 'APH 121', '', 'PAV2', {}],
      ['Lundi', H3, 'APH 131', '', 'PAV2', {}],
      ['Lundi', H4, 'APH 141', '', 'PAV2', {}],
      ['Lundi', H5, 'APH 152', '', 'PAV2', {}],
      ['Mardi', H1, 'APH 111', '', 'PAV2', {}],
      ['Mardi', H2, 'APH 121', '', 'PAV2', {}],
      ['Mardi', H3, 'APH 131', '', 'PAV2', {}],
      ['Mardi', H4, 'APH 141', '', 'PAV2', {}],
      ['Mardi', H5, 'APH 152', '', 'PAV2', {}],
      ['Mercredi', H1, 'APH 111', '', 'PAV2', {}],
      ['Mercredi', H2, 'APH 121', '', 'PAV2', {}],
      ['Mercredi', H3, 'APH 131', '', 'PAV2', {}],
      ['Mercredi', H4, 'APH 141', '', 'PAV2', {}],
      ['Mercredi', H5, 'APH 152', '', 'PAV2', {}],
    ],
  },

  // =========================================================================
  // Sciences du Langage (SDL) — L1, L2, L3 (fiches départementales officielles)
  // =========================================================================
  {
    program: 'SDL',
    level: 'L1',
    defaultRoom: 'A501',
    notes: 'Sciences du Langage L1 — Département des Sciences du Langage, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Lundi', H3, 'SDL 111', 'Pr TONYE / Pr ONGUENE METE', 'A501', { title: 'Introduction aux sciences du langage (Panorama / Linguistique générale)' }],
      ['Lundi', H4, 'SDL 121', 'Pr ONGUENE METE / Dr AKONO', 'A501', { title: 'Grammaire du français (Histoire de la langue / Classes grammaticales)' }],
      ['Mercredi', H1, 'SDL 131', 'Pr TONYE / Dr KENGNE', 'A501', { title: 'Sémiotique : langage, code, signes' }],
      ['Mercredi', H2, 'SDL 141', 'Dr NJOUNGUI / Dr NGO YON MEKEME', 'A501', { title: 'Introduction aux sciences de l’information et de la communication' }],
      ['Mercredi', H5, 'SDL 152', '', 'A501', { title: 'Formation bilingue (FB)' }],
    ],
  },
  {
    program: 'SDL',
    level: 'L2',
    defaultRoom: 'NBP1',
    notes: 'Sciences du Langage L2 — Département des Sciences du Langage, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Mardi', H4, 'SDL 211', 'Pr ONGUENE METE / Dr KETCHIAMAIN', 'NBP1', { title: 'Origine et développement du langage (Les mots et les choses / Développement du langage)' }],
      ['Mardi', H5, 'SDL 221', 'Pr VESSAH / Pr ONGUENE METE', 'NBP1', { title: 'Morphosyntaxe du français (Morphologie lexicale et sémantique / Syntaxe)' }],
      ['Jeudi', H3, 'FORBI 252', '', 'NBP1', { title: 'Formation bilingue' }],
      ['Vendredi', H3, 'SDL 231', 'Pr TONYE / Pr VESSAH', 'NBP1', { title: 'Sémiotique du texte et de l’image' }],
      ['Vendredi', H4, 'SDL 241', 'Pr EKONGOLO / Dr NJOUNGUI', 'NBP1', { title: 'Technologies de l’information et de la communication (TIC)' }],
    ],
  },
  {
    program: 'SDL',
    level: 'L3',
    defaultRoom: 'NB22',
    notes: 'Sciences du Langage L3 — Département des Sciences du Langage, FALSH UY1 (2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'SDL 311', 'Dr AKONO / Dr MBARGA', 'NB22', { title: 'Histoire des Idées Linguistiques (Tendances structurales / post-structurales)' }],
      ['Lundi', H2, 'SDL 321', 'Pr ONGUENE METE / Dr KEBIHENG', 'NB22', { title: 'Analyses syntaxiques (Syntaxe fonctionnelle / distributionnelle)' }],
      ['Mercredi', H3, 'SDL 331', 'Pr TONYE / Pr VESSAH', 'NB22', { title: 'Sémiotique textuelle' }],
      ['Mercredi', H4, 'SDL 341', 'Pr NOAH / Dr ELONG', 'NB22', { title: 'Analyse du Discours des Médias' }],
      ['Jeudi', H3, 'FORBI 352', '', 'NB22', { title: 'Formation bilingue' }],
    ],
  },

  // =========================================================================
  // Philosophie (PHI) — L3 (17 septembre 2024)
  // =========================================================================
  {
    program: 'PHI',
    level: 'L3',
    defaultRoom: 'NB22',
    notes: 'Philosophie L3 — Département de Philosophie, FALSH UY1 (17 septembre 2024, 2024-2025 S1).',
    sessions: [
      ['Lundi', H4, 'PHI-321', 'Pr OWONO ZAMBO / FOUMANE / KOFFANE', 'NB22', { title: 'Histoire de la philosophie occidentale contemporaine' }],
      ['Mardi', H1, 'PHI-311', 'Pr NGAH ATEBA / Dr NGUEMETA / SIWIYNI / EKASSI', 'NB13', { title: 'Épistémologie' }],
      ['Jeudi', H1, 'PHI-341', 'Pr NGAH ATEBA / NGUEMETA / SIWIYNI / NGGUWOUO', 'NB22', { title: 'Philosophie des sciences' }],
      ['Jeudi', H2, 'PHI-331', 'Dr AZAB / BOUNOU / BIYA', 'NB22', { title: 'Éthique et philosophie politique' }],
      ['Vendredi', H3, 'PHI-351', '', 'NB22', { title: 'Formation Bilingue' }],
    ],
  },

  // =========================================================================
  // M1 — multi-départements (12 septembre 2024, provisoire)
  // =========================================================================
  {
    program: 'GEO',
    level: 'M1',
    defaultRoom: 'E114',
    provisional: true,
    notes: 'Géographie M1 — Salle E114, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Mercredi', H1, 'GEO 411', '', 'E114', {}],
      ['Mercredi', H2, 'GEO 421', '', 'E114', {}],
      ['Mercredi', H4, 'GEO 431', '', 'E114', {}],
      ['Mercredi', H5, 'GEO 441', '', 'E114', {}],
      ['Mercredi', H6, 'INF 101', '', 'E114', { title: 'Informatique (Numérique éducatif)' }],
    ],
  },
  {
    program: 'HIS',
    level: 'M1',
    defaultRoom: 'NBP1',
    provisional: true,
    notes: 'Histoire M1 — Salle NBP1, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'HIS 411', '', 'NBP1', {}],
      ['Lundi', H2, 'HIS 421', '', 'NBP1', {}],
      ['Mardi', H3, 'INF 101 (HIS)', '', 'NBP1', { title: 'Informatique (HIS)' }],
      ['Jeudi', H1, 'HIS 431', '', 'NBP1', {}],
      ['Jeudi', H2, 'HIS 441', '', 'NBP1', {}],
    ],
  },
  {
    program: 'SOC',
    level: 'M1',
    defaultRoom: 'NBP1',
    provisional: true,
    notes: 'Sociologie M1 — Salle NBP1, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Mardi', H1, 'SOC 411', '', 'NBP1', {}],
      ['Mardi', H2, 'SOC 421', '', 'NBP1', {}],
      ['Samedi', H1, 'SOC 431', '', 'NBP1', {}],
      ['Samedi', H2, 'SOC 441', '', 'NBP1', {}],
      ['Samedi', H3, 'INF 101 (SOC)', '', 'NBP1', { title: 'Informatique (SOC)' }],
    ],
  },
  {
    program: 'SDL',
    level: 'M1',
    defaultRoom: 'ANNEXE1',
    provisional: true,
    notes: 'Sciences du Langage M1 — Salle Annexe 1, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'SDL 411', '', 'ANNEXE1', {}],
      ['Lundi', H2, 'SDL 421', '', 'ANNEXE1', {}],
      ['Mardi', H1, 'INF 101 (SDL)', '', 'ANNEXE1', { title: 'Informatique (SDL)' }],
      ['Mercredi', H3, 'SDL 431', '', 'ANNEXE1', {}],
      ['Mercredi', H4, 'SDL 441', '', 'ANNEXE1', {}],
    ],
  },
  {
    program: 'ALL',
    level: 'M1',
    defaultRoom: 'ANNEXE1',
    provisional: true,
    notes: 'Allemand M1 — Salle Annexe 1, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Lundi', H3, 'ALL 411', '', 'ANNEXE1', {}],
      ['Lundi', H4, 'ALL 421', '', 'ANNEXE1', {}],
      ['Mardi', H2, 'INF 101 (ALL)', '', 'ANNEXE1', { title: 'Informatique (ALL)' }],
      ['Jeudi', H1, 'ALL 431', '', 'ANNEXE1', {}],
      ['Jeudi', H2, 'ALL 441', '', 'ANNEXE1', {}],
    ],
  },
  {
    program: 'LMF',
    level: 'M1',
    defaultRoom: 'ANNEXE2',
    provisional: true,
    notes: 'Lettres Modernes Françaises M1 — Salle Annexe 2, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'LMF 411', '', 'ANNEXE2', {}],
      ['Lundi', H2, 'LMF 421', '', 'ANNEXE2', {}],
      ['Mercredi', H2, 'INF 101 (LMF)', '', 'ANNEXE2', { title: 'Informatique (LMF)' }],
      ['Mercredi', H3, 'LMF 431', '', 'ANNEXE2', {}],
      ['Mercredi', H4, 'LMF 441', '', 'ANNEXE2', {}],
    ],
  },
  {
    program: 'LAL',
    level: 'M1',
    defaultRoom: 'ANNEXE2',
    provisional: true,
    notes: 'Langues Africaines et Linguistique M1 — Salle Annexe 2, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Lundi', H3, 'LAL 411', '', 'ANNEXE2', {}],
      ['Lundi', H4, 'LAL 421', '', 'ANNEXE2', {}],
      ['Mercredi', H1, 'INF 101 (LAL/LCC)', '', 'ANNEXE2', { title: 'Informatique (LAL/LCC)' }],
      ['Jeudi', H1, 'LAL 431', '', 'ANNEXE2', {}],
      ['Jeudi', H2, 'LAL 441', '', 'ANNEXE2', {}],
    ],
  },
  {
    program: 'LCC',
    level: 'M1',
    defaultRoom: 'ANNEXE2',
    provisional: true,
    notes: 'Langues et Cultures Camerounaises M1 — Salle Annexe 2, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Mardi', H1, 'LCC 431', '', 'ANNEXE2', {}],
      ['Mardi', H2, 'LCC 441', '', 'ANNEXE2', {}],
      ['Mercredi', H1, 'INF 101 (LAL/LCC)', '', 'ANNEXE2', { title: 'Informatique (LAL/LCC)' }],
      ['Jeudi', H3, 'LCC 411', '', 'ANNEXE2', {}],
      ['Jeudi', H4, 'LCC 421', '', 'ANNEXE2', {}],
    ],
  },
  {
    program: 'BIL',
    level: 'M1',
    defaultRoom: 'E203',
    provisional: true,
    notes: 'Lettres Bilingues M1 — Salle E203, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Mardi', H1, 'BIL 431', '', 'E203', {}],
      ['Mardi', H2, 'BIL 441', '', 'E203', {}],
      ['Jeudi', H1, 'INF 101 (BIL)', '', 'E203', { title: 'Informatique (BIL)' }],
      ['Jeudi', H2, 'BIL 411', '', 'E203', {}],
      ['Jeudi', H3, 'BIL 421', '', 'E203', {}],
    ],
  },
  {
    program: 'ANG',
    level: 'M1',
    defaultRoom: 'E203',
    provisional: true,
    notes: 'Anglais et Études Anglophones (ENG) M1 — Salle E203, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Mercredi', H1, 'ENG 411', '', 'E203', {}],
      ['Mercredi', H2, 'ENG 421', '', 'E203', {}],
      ['Vendredi', H1, 'INF 101 (ENG)', '', 'E203', { title: 'Informatique (ENG)' }],
      ['Vendredi', H2, 'ENG 411', '', 'E203', {}],
      ['Vendredi', H3, 'ENG 421', '', 'E203', {}],
    ],
  },
  {
    program: 'APH',
    level: 'M1',
    defaultRoom: 'LABO APH',
    provisional: true,
    notes: 'Arts Plastiques et Histoire de l’Art M1 — Labo APH, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Jeudi', H1, 'APH 411', '', 'LABO APH', {}],
      ['Jeudi', H2, 'APH 421', '', 'LABO APH', {}],
      ['Jeudi', H3, 'APH 431', '', 'LABO APH', {}],
      ['Jeudi', H4, 'APH 441', '', 'LABO APH', {}],
      ['Jeudi', H5, 'INF 101', '', 'LABO APH', { title: 'Informatique (Numérique éducatif)' }],
      ['Vendredi', H1, 'APH 411', '', 'LABO APH', {}],
      ['Vendredi', H2, 'APH 421', '', 'LABO APH', {}],
      ['Vendredi', H3, 'APH 431', '', 'LABO APH', {}],
      ['Vendredi', H4, 'APH 441', '', 'LABO APH', {}],
      ['Vendredi', H5, 'INF 101', '', 'LABO APH', { title: 'Informatique (Numérique éducatif)' }],
      ['Samedi', H1, 'APH 411', '', 'LABO APH', {}],
      ['Samedi', H2, 'APH 421', '', 'LABO APH', {}],
      ['Samedi', H3, 'APH 431', '', 'LABO APH', {}],
      ['Samedi', H4, 'APH 441', '', 'LABO APH', {}],
      ['Samedi', H5, 'INF 101', '', 'LABO APH', { title: 'Informatique (Numérique éducatif)' }],
    ],
  },
  {
    program: 'ASC',
    level: 'M1',
    defaultRoom: 'PAV3',
    provisional: true,
    notes: 'Arts du Spectacle et Cinématographie M1 — Pavillon 3, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Jeudi', H1, 'ASC 411', '', 'PAV3', {}],
      ['Jeudi', H2, 'ASC 421', '', 'PAV3', {}],
      ['Jeudi', H3, 'ASC 431', '', 'PAV3', {}],
      ['Jeudi', H4, 'ASC 441', '', 'PAV3', {}],
      ['Jeudi', H5, 'INF 101', '', 'PAV3', { title: 'Informatique (Numérique éducatif)' }],
      ['Vendredi', H1, 'ASC 411', '', 'PAV3', {}],
      ['Vendredi', H2, 'ASC 421', '', 'PAV3', {}],
      ['Vendredi', H3, 'ASC 431', '', 'PAV3', {}],
      ['Vendredi', H4, 'ASC 441', '', 'PAV3', {}],
      ['Vendredi', H5, 'INF 101', '', 'PAV3', { title: 'Informatique (Numérique éducatif)' }],
      ['Samedi', H1, 'ASC 411', '', 'PAV3', {}],
      ['Samedi', H2, 'ASC 421', '', 'PAV3', {}],
      ['Samedi', H3, 'ASC 431', '', 'PAV3', {}],
      ['Samedi', H4, 'ASC 441', '', 'PAV3', {}],
      ['Samedi', H5, 'INF 101', '', 'PAV3', { title: 'Informatique (Numérique éducatif)' }],
    ],
  },
  {
    program: 'AGP',
    level: 'M1',
    defaultRoom: 'LABO AGP',
    provisional: true,
    notes: 'Archéologie et Gestion du Patrimoine M1 — Labo AGP, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'AGP 411', '', 'LABO AGP', {}],
      ['Lundi', H2, 'AGP 421', '', 'LABO AGP', {}],
      ['Lundi', H3, 'AGP 431', '', 'LABO AGP', {}],
      ['Lundi', H4, 'AGP 441', '', 'LABO AGP', {}],
      ['Lundi', H5, 'INF 101', '', 'LABO AGP', { title: 'Informatique (Numérique éducatif)' }],
      ['Mardi', H1, 'AGP 411', '', 'LABO AGP', {}],
      ['Mardi', H2, 'AGP 421', '', 'LABO AGP', {}],
      ['Mardi', H3, 'AGP 431', '', 'LABO AGP', {}],
      ['Mardi', H4, 'AGP 441', '', 'LABO AGP', {}],
      ['Mardi', H5, 'INF 101', '', 'LABO AGP', { title: 'Informatique (Numérique éducatif)' }],
      ['Mercredi', H1, 'AGP 411', '', 'LABO AGP', {}],
      ['Mercredi', H2, 'AGP 421', '', 'LABO AGP', {}],
      ['Mercredi', H3, 'AGP 431', '', 'LABO AGP', {}],
      ['Mercredi', H4, 'AGP 441', '', 'LABO AGP', {}],
      ['Mercredi', H5, 'INF 101', '', 'LABO AGP', { title: 'Informatique (Numérique éducatif)' }],
    ],
  },
  {
    program: 'ESP',
    level: 'M1',
    defaultRoom: 'NB22',
    provisional: true,
    notes: 'Espagnol M1 — Salle NB22, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Mardi', H3, 'ESP 411', '', 'NB22', {}],
      ['Mardi', H4, 'ESP 421', '', 'NB22', {}],
      ['Mardi', H5, 'INF 101 (ESP)', '', 'NB22', { title: 'Informatique (ESP)' }],
      ['Mercredi', H1, 'ESP 414', '', 'NB22', {}],
      ['Mercredi', H2, 'ESP 424', '', 'NB22', {}],
      ['Vendredi', H4, 'ESP 412', '', 'NB22', {}],
      ['Vendredi', H5, 'ESP 422', '', 'NB22', {}],
    ],
  },
  {
    program: 'PHI',
    level: 'M1',
    defaultRoom: 'NB13',
    provisional: true,
    notes: 'Philosophie M1 — Salle NB13, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Lundi', H1, 'PHI 411', '', 'NB13', {}],
      ['Lundi', H2, 'PHI 421', '', 'NB13', {}],
      ['Mercredi', H3, 'PHI 431', '', 'NB13', {}],
      ['Mercredi', H4, 'PHI 441', '', 'NB13', {}],
      ['Mercredi', H5, 'INF 101 (PHI)', '', 'NB13', { title: 'Informatique (PHI)' }],
    ],
  },
  {
    program: 'ANT',
    level: 'M1',
    defaultRoom: 'NB13',
    provisional: true,
    notes: 'Anthropologie M1 — Salle NB13, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Mercredi', H1, 'ANT 411', '', 'NB13', {}],
      ['Mercredi', H2, 'ANT 421', '', 'NB13', {}],
      ['Vendredi', H1, 'ANT 431', '', 'NB13', {}],
      ['Vendredi', H2, 'ANT 441', '', 'NB13', {}],
      ['Vendredi', H3, 'INF 101 (ANT)', '', 'NB13', { title: 'Informatique (ANT)' }],
    ],
  },
  {
    program: 'LCA',
    level: 'M1',
    defaultRoom: 'NB13',
    provisional: true,
    notes: 'Littératures et Civilisations Africaines M1 — Salle NB13, FALSH UY1 (provisoire, 2024-2025 S1).',
    sessions: [
      ['Lundi', H3, 'LCA 411', '', 'NB13', {}],
      ['Lundi', H4, 'LCA 421', '', 'NB13', {}],
      ['Jeudi', H1, 'LCA 431', '', 'NB13', {}],
      ['Jeudi', H2, 'LCA 441', '', 'NB13', {}],
      ['Jeudi', H3, 'INF 101 (LCA)', '', 'NB13', { title: 'Informatique (LCA)' }],
    ],
  },

  // =========================================================================
  // Géographie (GEO) — Master 2 (2024-2025)
  // =========================================================================
  {
    program: 'GEO',
    level: 'M2',
    defaultRoom: 'A300',
    notes: 'Géographie Master II — Amphi 300, FALSH UY1 (2024-2025).',
    sessions: [
      ['Samedi', H1, 'INFO 251 GEO', 'Pr EVOUNG', 'A300', { title: 'Informatique appliquée à la géographie' }],
      ['Samedi', H2, 'GEO 511', 'Pr TCHAWA / Pr DEFO', 'A300', {}],
      ['Samedi', H3, 'GEO 521', 'Pr NGOUFO / Pr MOUPOU', 'A300', {}],
      ['Samedi', H4, 'GEO 531', 'Pr NGOUFO / Pr OJUKU', 'A300', {}],
      ['Samedi', H5, 'GEO 541', 'Pr TCHAWA / Pr MOUPOU', 'A300', {}],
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
