/**
 * Référentiel officiel de l'Université de Yaoundé I (UY1) — Facultés, Grandes Écoles,
 * Instituts, Filières / Programmes et Niveaux LMD.
 * Utilisé pour la sélection stricte (sans saisie libre) lors de l'inscription et de
 * la finalisation de profil après connexion Google.
 */

export type CampusProgramOption = {
  id: string
  name: string
  levels: readonly string[]
}

export type CampusFacultyOption = {
  id: string
  shortName: string
  name: string
  programs: readonly CampusProgramOption[]
}

export type CampusUniversityOption = {
  id: string
  shortName: string
  name: string
  faculties: readonly CampusFacultyOption[]
}

const LMD_FULL = ['L1', 'L2', 'L3', 'M1', 'M2', 'D1', 'D2', 'D3'] as const
const L_TO_M2 = ['L1', 'L2', 'L3', 'M1', 'M2'] as const
const LICENCE_ONLY = ['L1', 'L2', 'L3'] as const
const MASTER_ONLY = ['M1', 'M2'] as const
const L2_TO_D3 = ['L2', 'L3', 'M1', 'M2', 'D1', 'D2', 'D3'] as const

export const LEVEL_LABELS: Record<string, string> = {
  L1: 'L1 — Licence 1 / 1re année',
  L2: 'L2 — Licence 2 / 2e année',
  L3: 'L3 — Licence 3 / 3e année',
  M1: 'M1 — Master 1 / 4e année',
  M2: 'M2 — Master 2 / 5e année',
  D1: 'D1 — Doctorat 1 / 6e année',
  D2: 'D2 — Doctorat 2 / 7e année',
  D3: 'D3 — Doctorat 3',
}

export const CAMPUS_UNIVERSITIES: readonly CampusUniversityOption[] = [
  {
    id: 'uy1',
    shortName: 'UY1',
    name: 'Université de Yaoundé I',
    faculties: [
      {
        id: 'fs',
        shortName: 'FS',
        name: 'Faculté des Sciences (FS)',
        programs: [
          { id: 'ICT4D', name: 'ICT4D — TIC pour le Développement (Licence Pro)', levels: LICENCE_ONLY },
          { id: 'SIGL', name: 'SIGL — Systèmes d’Information et Génie Logiciel (Master Pro)', levels: MASTER_ONLY },
          { id: 'INF', name: 'Informatique (Fondamentale)', levels: LMD_FULL },
          { id: 'MAT', name: 'Mathématiques', levels: LMD_FULL },
          { id: 'PHY', name: 'Physique', levels: LMD_FULL },
          { id: 'CHM', name: 'Chimie (Organique & Inorganique)', levels: LMD_FULL },
          { id: 'BIOS', name: 'Biosciences (Tronc commun)', levels: LICENCE_ONLY },
          { id: 'BCH', name: 'Biochimie', levels: L2_TO_D3 },
          { id: 'BOA', name: 'Biologie et Physiologie Animales', levels: L2_TO_D3 },
          { id: 'BOV', name: 'Biologie et Physiologie Végétales', levels: L2_TO_D3 },
          { id: 'MCB', name: 'Microbiologie', levels: L2_TO_D3 },
          { id: 'STU', name: 'Sciences de la Terre et de l’Univers (Géologie)', levels: LMD_FULL },
          { id: 'ENR', name: 'Énergies Renouvelables', levels: LICENCE_ONLY },
        ],
      },
      {
        id: 'falsh',
        shortName: 'FALSH',
        name: 'Faculté des Arts, Lettres et Sciences Humaines (FALSH)',
        programs: [
          { id: 'ANG', name: 'Anglais et Études Anglophones', levels: LMD_FULL },
          { id: 'LMF', name: 'Lettres Modernes Françaises', levels: LMD_FULL },
          { id: 'BIL', name: 'Lettres Bilingues', levels: L_TO_M2 },
          { id: 'ALL', name: 'Allemand', levels: L_TO_M2 },
          { id: 'ESP', name: 'Espagnol', levels: L_TO_M2 },
          { id: 'HIS', name: 'Histoire', levels: LMD_FULL },
          { id: 'GEO', name: 'Géographie', levels: LMD_FULL },
          { id: 'SOC', name: 'Sociologie', levels: LMD_FULL },
          { id: 'ANT', name: 'Anthropologie', levels: LMD_FULL },
          { id: 'PHI', name: 'Philosophie', levels: LMD_FULL },
          { id: 'PSY', name: 'Psychologie', levels: LMD_FULL },
          { id: 'ART', name: 'Arts et Archéologie', levels: L_TO_M2 },
          { id: 'AGP', name: 'Archéologie et Gestion du Patrimoine', levels: L_TO_M2 },
          { id: 'APH', name: 'Arts Plastiques et Histoire de l’Art', levels: L_TO_M2 },
          { id: 'ASC', name: 'Arts du Spectacle et Cinématographie', levels: L_TO_M2 },
          { id: 'LLA', name: 'Langues et Littératures Africaines', levels: L_TO_M2 },
          { id: 'LAL', name: 'Langues Africaines et Linguistique', levels: L_TO_M2 },
          { id: 'LCC', name: 'Langues et Cultures Camerounaises', levels: L_TO_M2 },
          { id: 'LCA', name: 'Littératures et Civilisations Africaines', levels: L_TO_M2 },
          { id: 'SDL', name: 'Sciences du Langage', levels: LMD_FULL },
          { id: 'COM', name: 'Information et Communication', levels: L_TO_M2 },
        ],
      },
      {
        id: 'fmsb',
        shortName: 'FMSB',
        name: 'Faculté de Médecine et des Sciences Biomédicales (FMSB)',
        programs: [
          { id: 'MED', name: 'Médecine Générale', levels: ['L1', 'L2', 'L3', 'M1', 'M2', 'D1', 'D2'] },
          { id: 'PHA', name: 'Pharmacie', levels: ['L1', 'L2', 'L3', 'M1', 'M2', 'D1'] },
          { id: 'ODO', name: 'Odontostomatologie (Chirurgie Dentaire)', levels: ['L1', 'L2', 'L3', 'M1', 'M2', 'D1'] },
          { id: 'SBM', name: 'Sciences Biomédicales', levels: L_TO_M2 },
          { id: 'SPU', name: 'Santé Publique', levels: MASTER_ONLY },
        ],
      },
      {
        id: 'fse',
        shortName: 'FSE',
        name: 'Faculté des Sciences de l’Éducation (FSE)',
        programs: [
          { id: 'SED', name: 'Sciences de l’Éducation', levels: LMD_FULL },
          { id: 'CUR', name: 'Curricula et Évaluation', levels: L_TO_M2 },
          { id: 'MEDU', name: 'Management de l’Éducation', levels: L_TO_M2 },
          { id: 'DID', name: 'Didactique des Disciplines', levels: L_TO_M2 },
          { id: 'ORI', name: 'Orientation Scolaire et Professionnelle', levels: L_TO_M2 },
          { id: 'EFE', name: 'Enseignements Fondamentaux en Éducation', levels: MASTER_ONLY },
          { id: 'EDS', name: 'Éducation Spécialisée', levels: MASTER_ONLY },
        ],
      },
      {
        id: 'enspy',
        shortName: 'ENSPY',
        name: 'École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)',
        programs: [
          { id: 'GI', name: 'Génie Informatique', levels: L_TO_M2 },
          { id: 'GTEL', name: 'Génie des Télécommunications', levels: L_TO_M2 },
          { id: 'GC', name: 'Génie Civil', levels: L_TO_M2 },
          { id: 'GE', name: 'Génie Électrique', levels: L_TO_M2 },
          { id: 'GM', name: 'Génie Mécanique', levels: L_TO_M2 },
          { id: 'GIND', name: 'Génie Industriel', levels: L_TO_M2 },
          { id: 'AHN', name: 'Arts et Humanités Numériques', levels: L_TO_M2 },
          { id: 'MSP', name: 'Mathématiques et Sciences Physiques', levels: L_TO_M2 },
        ],
      },
      {
        id: 'ens',
        shortName: 'ENS',
        name: 'École Normale Supérieure de Yaoundé (ENS)',
        programs: [
          { id: 'ENS-INF', name: 'Informatique (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-MAT', name: 'Mathématiques (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-PHY', name: 'Physique (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-CHM', name: 'Chimie (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-BIO', name: 'Biologie (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-BIL', name: 'Lettres Bilingues (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-LMF', name: 'Lettres Modernes Françaises (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-ANG', name: 'Lettres Modernes Anglaises (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-HIS', name: 'Histoire (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-GEO', name: 'Géographie (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-PHI', name: 'Philosophie (DIPES)', levels: L_TO_M2 },
          { id: 'ENS-CO', name: 'Conseillers d’Orientation (DIPCO)', levels: MASTER_ONLY },
        ],
      },
      {
        id: 'iut-bois',
        shortName: 'IUT Bois',
        name: 'IUT du Bois de Mbalmayo',
        programs: [
          { id: 'GCB', name: 'Génie Civil et Construction Bois', levels: LICENCE_ONLY },
          { id: 'TIB', name: 'Transformation Industrielle du Bois', levels: LICENCE_ONLY },
          { id: 'EAB', name: 'Ébénisterie et Ameublement', levels: LICENCE_ONLY },
          { id: 'GEF', name: 'Gestion Forestière et Environnement', levels: LICENCE_ONLY },
        ],
      },
    ],
  },
]

export function getUniversity(universityId: string): CampusUniversityOption {
  return CAMPUS_UNIVERSITIES.find((u) => u.id === universityId) ?? CAMPUS_UNIVERSITIES[0]
}

export function getFaculty(universityId: string, facultyId: string): CampusFacultyOption {
  const univ = getUniversity(universityId)
  return univ.faculties.find((f) => f.id === facultyId) ?? univ.faculties[0]
}

export function getProgram(universityId: string, facultyId: string, programId: string): CampusProgramOption {
  const fac = getFaculty(universityId, facultyId)
  return fac.programs.find((p) => p.id === programId) ?? fac.programs[0]
}

export function formatLevelOption(level: string): string {
  return LEVEL_LABELS[level] ?? level
}
