import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowClockwise,
  ArrowRight,
  CheckCircle,
  MagnifyingGlass,
  PaperPlaneTilt,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import { useUserRole } from '../utils/userRole'
import { useAuth } from '../hooks/useAuth'
import {
  CAMPUS_UNIVERSITIES,
  formatLevelOption,
  getFaculty,
  getProgram,
  getUniversity,
} from '../lib/uy1Catalog'
import CampusDataTable from '../components/campus/CampusDataTable'
import WeeklyTimetableMatrix from '../components/campus/WeeklyTimetableMatrix'
import AdminValidationCenter from '../components/campus/AdminValidationCenter'
import { getAdminValidationActions } from '../lib/adminValidationModel'
import {
  createAssignmentSubmission,
  createCourseEnrollment,
  applyAdminValidation,
  loadAdminValidationHub,
  type AdminHubSectionKey,
  loadCampusModule,
  loadDashboard,
  updateCampusProfile,
  type CampusProfile,
  type CampusRow,
} from '../lib/firebaseCampus'

type ModuleDef = {
  title: string
  description: string
  iconSrc: string
  module?: string
  route: string
}

const definitions: Record<string, ModuleDef> = {
  dashboard: { title: 'Vue d’ensemble', description: 'Synthèse en temps réel de votre activité académique sur Cloud Firestore.', iconSrc: '/icons/nav/dashboard.png', route: '/app' },
  courses: { title: 'Cours & unités d’enseignement', description: 'Catalogue des cours publiés pour votre programme et votre niveau.', iconSrc: '/icons/nav/courses.png', module: 'courses', route: '/app/cours' },
  schedule: { title: 'Emploi du temps', description: 'Séances de cours et horaires officiels de votre établissement.', iconSrc: '/icons/nav/schedule.png', module: 'schedule', route: '/app/emploi-du-temps' },
  enrollments: { title: 'Inscriptions pédagogiques', description: 'Suivi de vos demandes et inscriptions aux unités d’enseignement.', iconSrc: '/icons/nav/inscriptions.png', module: 'enrollments', route: '/app/inscriptions' },
  assignments: { title: 'Devoirs & rendus', description: 'Travaux publiés pour votre cursus et dépôt de vos rendus.', iconSrc: '/icons/nav/assignments.png', module: 'assignments', route: '/app/devoirs' },
  grades: { title: 'Notes & résultats', description: 'Évaluations et résultats académiques validés.', iconSrc: '/icons/nav/grades.png', module: 'grades', route: '/app/notes' },
  attendance: { title: 'Présences', description: 'Historique d’assiduité et relevés d’émargement.', iconSrc: '/icons/nav/attendance.png', module: 'attendance', route: '/app/presences' },
  attendance_sessions: { title: 'Séances d’appel', description: 'Registre des séances d’émargement du campus.', iconSrc: '/icons/nav/coordination.png', module: 'attendance_sessions', route: '/app/gestion-presences' },
  library: { title: 'Bibliothèque académique', description: 'Supports de cours, ouvrages et ressources publiées par le campus.', iconSrc: '/icons/nav/library.png', module: 'library', route: '/app/bibliotheque' },
  notifications: { title: 'Notifications', description: 'Annonces et alertes institutionnelles adressées à votre compte.', iconSrc: '/icons/nav/notifications.png', module: 'notifications', route: '/app/notifications' },
  classrooms: { title: 'Salles de cours', description: 'Amphithéâtres, salles de TD et capacités du campus.', iconSrc: '/icons/nav/rooms.png', module: 'classrooms', route: '/app/salles' },
  students: { title: 'Comptes & rôles', description: 'Gestion des comptes étudiants, délégués, enseignants et administrateurs.', iconSrc: '/icons/nav/students.png', module: 'users_all', route: '/app/etudiants' },
  validations: { title: 'Centre de validations', description: 'Traitement centralisé des demandes et publications du campus.', iconSrc: '/icons/nav/coordination.png', route: '/app/validations' },
  submissions: { title: 'Dépôts & rendus', description: 'Rendus des travaux et suivi des évaluations.', iconSrc: '/icons/nav/assignments.png', module: 'submissions', route: '/app/depots' },
  tuition: { title: 'Frais de scolarité', description: 'Suivi des paiements et reçus institutionnels.', iconSrc: '/icons/nav/paiements.png', module: 'tuition', route: '/app/paiements' },
  scholarships: { title: 'Bourses', description: 'Dispositifs d’aide et bourses publiés par l’établissement.', iconSrc: '/icons/nav/bourses.png', module: 'scholarships', route: '/app/bourses' },
  profile: { title: 'Mon profil campus', description: 'Identité universitaire et coordonnées synchronisées dans users/{uid}.', iconSrc: '/icons/nav/settings.png', route: '/app/profil' },
}

const aliases: Record<string, string> = {
  '/app': 'dashboard',
  '/admin': 'validations', '/admin/validations': 'validations', '/app/validations': 'validations',
  '/app/depots': 'submissions',
  '/app/accueil-compact': 'dashboard',
  '/app/cours': 'courses',
  '/app/emploi-du-temps': 'schedule',
  '/app/inscriptions': 'enrollments',
  '/app/devoirs': 'assignments',
  '/app/notes': 'grades',
  '/app/presences': 'attendance',
  '/app/gestion-presences': 'attendance_sessions',
  '/app/bibliotheque': 'library',
  '/app/notifications': 'notifications',
  '/app/salles': 'classrooms',
  '/app/etudiants': 'students',
  '/app/paiements': 'tuition',
  '/app/bourses': 'scholarships',
  '/app/profil': 'profile',
}

function profileFor(user: NonNullable<ReturnType<typeof useUserRole>['authUser']>): CampusProfile {
  const [firstName = '', ...rest] = (user.firstName || user.fullName || '').split(/\s+/)
  return {
    uid: user.id,
    email: user.email,
    displayName: user.fullName || user.email,
    firstName,
    lastName: user.lastName || rest.join(' '),
    role: user.role === 'admin' || user.role === 'teacher' || user.role === 'delegate' ? user.role : 'student',
    status: user.status === 'active' ? 'active' : user.status === 'suspended' ? 'suspended' : 'pending',
    universityId: user.universityCode || user.university || '',
    facultyId: user.faculty || '',
    programId: user.program || '',
    level: user.level || '',
    studentNumber: user.student?.matricule || '',
    phone: user.phone || '',
    photoUrl: user.photoUrl || '',
  }
}

const FIELD_LABELS: Record<string, string> = {
  day: 'Jour',
  timeRange: 'Horaire',
  startsAt: 'Début',
  endsAt: 'Fin',
  classroom: 'Salle',
  teachers: 'Enseignant(s)',
  courseCode: 'Code UE',
  courseName: 'Intitulé',
  type: 'Type',
  group: 'Groupe',
  level: 'Niveau',
  academicYear: 'Année académique',
  semester: 'Semestre',
  capacity: 'Capacité',
  building: 'Bâtiment',
  kind: 'Catégorie',
  code: 'Code',
  status: 'Statut',
}

const WEEKDAYS_ORDER = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
const LEVEL_SORT_ORDER = ['L1', 'L2', 'L3', 'M1', 'M2', 'D1', 'D2', 'D3']

const human = (key: string) =>
  FIELD_LABELS[key] ||
  key
    .replace(/([A-Z])/g, ' $1')
    .replace(/[_-]/g, ' ')
    .replace(/^./, (letter) => letter.toUpperCase())

function displayValue(value: unknown): string {
  if (value == null || value === '') return '—'
  if (typeof value === 'object' && value && 'toDate' in value && typeof (value as { toDate?: unknown }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate().toLocaleString('fr-FR')
  }
  if (typeof value === 'object') return JSON.stringify(value)
  if (typeof value === 'boolean') return value ? 'Oui' : 'Non'
  return String(value)
}

function cleanFields(row: CampusRow) {
  const ignored = new Set([
    'id', 'uid', 'studentUid', 'universityId', 'programId', 'facultyId',
    'photoUrl', 'fileUrl', 'createdAt', 'updatedAt', 'submittedAt', 'title', 'name',
    'weekday', 'term', 'source', 'isPublished', 'isOptional', 'startsAt', 'endsAt',
    'courseName', 'programCodeOriginal',
  ])
  return Object.entries(row)
    .filter(([key, value]) => !ignored.has(key) && value !== undefined && value !== null && value !== '' && typeof value !== 'object')
    .slice(0, 6)
}

function sortScheduleRows(items: CampusRow[]): CampusRow[] {
  return [...items].sort((a, b) => {
    const dayIndex = (row: CampusRow) => { const raw = String(row.day || row.weekday || ''); const names = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']; const named = names.indexOf(raw.toLocaleLowerCase('fr')); return named >= 0 ? named + 1 : Number(raw) || 9 }
    const wa = dayIndex(a)
    const wb = dayIndex(b)
    if (wa !== wb) return wa - wb
    const sa = String(a.startsAt || a.timeRange || '')
    const sb = String(b.startsAt || b.timeRange || '')
    if (sa !== sb) return sa.localeCompare(sb, 'fr')
    return String(a.courseCode || a.title || '').localeCompare(String(b.courseCode || b.title || ''), 'fr')
  })
}

function statusPillClass(status: string): string {
  const s = status.toLowerCase()
  if (['active', 'approved', 'paid', 'present', 'published', 'validated'].includes(s)) {
    return 'bg-teal-50 text-teal-700 ring-1 ring-teal-200/80 dark:bg-teal-950/60 dark:text-teal-300 dark:ring-teal-800/80'
  }
  if (['pending', 'late', 'submitted', 'draft'].includes(s)) {
    return 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/80'
  }
  if (['suspended', 'rejected', 'absent', 'overdue'].includes(s)) {
    return 'bg-red-50 text-red-700 ring-1 ring-red-200/80 dark:bg-red-950/60 dark:text-red-300 dark:ring-red-800/80'
  }
  return 'bg-slate-100 text-slate-600 ring-1 ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
}

export default function FirebaseCampusPage() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { authUser } = useUserRole()
  const { completeProfile, loading: authBusy } = useAuth()
  const [onboardFirstName, setOnboardFirstName] = useState('')
  const [onboardLastName, setOnboardLastName] = useState('')
  const [onboardUniversity, setOnboardUniversity] = useState(CAMPUS_UNIVERSITIES[0].id)
  const [onboardFaculty, setOnboardFaculty] = useState(CAMPUS_UNIVERSITIES[0].faculties[0].id)
  const [onboardProgram, setOnboardProgram] = useState(CAMPUS_UNIVERSITIES[0].faculties[0].programs[0].id)
  const [onboardLevel, setOnboardLevel] = useState(CAMPUS_UNIVERSITIES[0].faculties[0].programs[0].levels[0])
  const [onboardStudentNumber, setOnboardStudentNumber] = useState('')
  const [onboardPhone, setOnboardPhone] = useState('')
  const [onboardError, setOnboardError] = useState('')
  const moduleKey = aliases[pathname] || (pathname.startsWith('/app/cours/') ? 'courses' : 'dashboard')
  const definition = definitions[moduleKey] || definitions.dashboard

  const [rows, setRows] = useState<CampusRow[]>([])
  const [dashboard, setDashboard] = useState<Record<string, CampusRow[]> | null>(null)
  const [hubData, setHubData] = useState<Record<AdminHubSectionKey, CampusRow[]> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [rowBusy, setRowBusy] = useState('')
  const [search, setSearch] = useState('')
  const [facultyFilter, setFacultyFilter] = useState('')
  const [programFilter, setProgramFilter] = useState('')
  const [levelFilter, setLevelFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [dayFilter, setDayFilter] = useState('')
  const [optionalFilter, setOptionalFilter] = useState('')
  const [kindFilter, setKindFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [availableCourses, setAvailableCourses] = useState<CampusRow[]>([])
  const [enrollmentSearch, setEnrollmentSearch] = useState('')
  const [submittingFor, setSubmittingFor] = useState<CampusRow | null>(null)
  const [submissionText, setSubmissionText] = useState('')
  const [submissionUrl, setSubmissionUrl] = useState('')

  const profile = useMemo(() => (authUser ? profileFor(authUser) : null), [authUser])
  const isStaff = profile?.role === 'admin' || profile?.role === 'teacher' || profile?.role === 'delegate'
  const showAcademicScopeFilters = isStaff && (moduleKey === 'schedule' || moduleKey === 'courses')
  const [editFirstName, setEditFirstName] = useState('')
  const [editLastName, setEditLastName] = useState('')
  const [editPhone, setEditPhone] = useState('')

  useEffect(() => {
    if (profile) {
      setEditFirstName(profile.firstName)
      setEditLastName(profile.lastName)
      setEditPhone(profile.phone || '')
      setOnboardFirstName((prev) => prev || profile.firstName)
      setOnboardLastName((prev) => prev || profile.lastName)
    }
  }, [profile])

  const refresh = useCallback(async () => {
    if (!profile) return
    setLoading(true)
    setError('')
    try {
      if (moduleKey === 'dashboard') {
        setDashboard(await loadDashboard(profile))
      } else if (moduleKey === 'validations') {
        setHubData(await loadAdminValidationHub(profile))
      } else if (moduleKey === 'profile') {
        setRows([])
      } else {
        setRows(await loadCampusModule(definition.module || '', profile))
      }
      if (moduleKey === 'enrollments') {
        setAvailableCourses(await loadCampusModule('courses', profile))
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'La lecture Firestore a échoué.')
    } finally {
      setLoading(false)
    }
  }, [profile, moduleKey, definition.module])

  useEffect(() => {
    setSearch('')
    setFacultyFilter('')
    setProgramFilter('')
    setLevelFilter('')
    setTypeFilter('')
    setDayFilter('')
    setOptionalFilter('')
    setKindFilter('')
    setStatusFilter('')
    setSubmittingFor(null)
    void refresh()
  }, [refresh])

  const facultyOptions = useMemo(() => {
    if (!showAcademicScopeFilters) return []
    const ids = new Set<string>()
    for (const row of rows) {
      const f = typeof row.facultyId === 'string' ? row.facultyId.trim() : ''
      if (f) ids.add(f)
    }
    const univId = profile?.universityId || 'uy1'
    return Array.from(ids)
      .map((id) => {
        const fac = getUniversity(univId).faculties.find((item) => item.id === id)
        return { id, label: fac ? `${fac.shortName} — ${fac.name.replace(/\s*\([^)]+\)\s*$/, '')}` : id.toUpperCase() }
      })
      .sort((a, b) => a.label.localeCompare(b.label, 'fr'))
  }, [rows, showAcademicScopeFilters, profile?.universityId])

  const programOptions = useMemo(() => {
    if (!showAcademicScopeFilters) return []
    const set = new Set<string>()
    for (const row of rows) {
      if (facultyFilter && String(row.facultyId || '') !== facultyFilter) continue
      const p = typeof row.programId === 'string' ? row.programId.trim() : ''
      if (p) set.add(p)
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'fr'))
  }, [rows, facultyFilter, showAcademicScopeFilters])

  const levelOptions = useMemo(() => {
    if (!showAcademicScopeFilters) return []
    const set = new Set<string>()
    for (const row of rows) {
      if (facultyFilter && String(row.facultyId || '') !== facultyFilter) continue
      if (programFilter && String(row.programId || '') !== programFilter) continue
      const lvl = typeof row.level === 'string' ? row.level.trim() : ''
      if (lvl) set.add(lvl)
    }
    return Array.from(set).sort((a, b) => {
      const ia = LEVEL_SORT_ORDER.indexOf(a)
      const ib = LEVEL_SORT_ORDER.indexOf(b)
      if (ia >= 0 && ib >= 0) return ia - ib
      if (ia >= 0) return -1
      if (ib >= 0) return 1
      return a.localeCompare(b, 'fr')
    })
  }, [rows, facultyFilter, programFilter, showAcademicScopeFilters])

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = rows.filter((row) => {
      if (showAcademicScopeFilters && facultyFilter && String(row.facultyId || '') !== facultyFilter) return false
      if (showAcademicScopeFilters && programFilter && String(row.programId || '') !== programFilter) return false
      if (showAcademicScopeFilters && levelFilter && String(row.level || '') !== levelFilter) return false
      if (moduleKey === 'schedule' && typeFilter && String(row.type || '').toUpperCase() !== typeFilter) return false
      if (moduleKey === 'schedule' && dayFilter) {
        const rawDay = String(row.day || row.weekday || '')
        const weekdayNames = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
        const dayName = /^\d+$/.test(rawDay) ? weekdayNames[Number(rawDay) === 0 ? 6 : Number(rawDay) - 1] : rawDay
        if (dayName?.toLocaleLowerCase('fr') !== dayFilter.toLocaleLowerCase('fr')) return false
      }
      if ((moduleKey === 'schedule' || moduleKey === 'courses') && optionalFilter && Boolean(row.isOptional) !== (optionalFilter === 'optional')) return false
      if (moduleKey === 'classrooms' && facultyFilter && String(row.facultyId || '') !== facultyFilter) return false
      if (moduleKey === 'classrooms' && kindFilter && String(row.kind || '') !== kindFilter) return false
      if (statusFilter && String(row.status || '') !== statusFilter) return false
      if (!q) return true
      return JSON.stringify(row).toLowerCase().includes(q)
    })
    return moduleKey === 'schedule' ? sortScheduleRows(list) : list
  }, [rows, search, showAcademicScopeFilters, facultyFilter, programFilter, levelFilter, typeFilter, dayFilter, optionalFilter, kindFilter, statusFilter, moduleKey])

  const hasActiveFilter = Boolean(search.trim() || facultyFilter || programFilter || levelFilter || typeFilter || dayFilter || optionalFilter || kindFilter || statusFilter)

  if (!authUser) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-red-200 bg-white shadow-sm dark:border-red-900/50 dark:bg-[#131C31] p-8 text-center">
        <h1 className="text-lg font-semibold text-slate-900">Session indisponible</h1>
        <p className="mt-2 text-sm text-slate-500">Reconnectez-vous avec Firebase Authentication pour accéder à votre espace campus.</p>
      </div>
    )
  }

  if (authUser.status === 'profile-missing') {
    const handleCompleteGoogleProfile = async (event: FormEvent) => {
      event.preventDefault()
      setOnboardError('')
      if (
        [onboardFirstName, onboardLastName, onboardUniversity, onboardFaculty, onboardProgram, onboardLevel, onboardStudentNumber].some(
          (value) => !value.trim(),
        )
      ) {
        setOnboardError('Complétez tous les champs institutionnels et votre matricule étudiant.')
        return
      }
      try {
        await completeProfile({
          firstName: onboardFirstName.trim(),
          lastName: onboardLastName.trim(),
          universityId: onboardUniversity.trim(),
          facultyId: onboardFaculty.trim(),
          programId: onboardProgram.trim(),
          level: onboardLevel.trim(),
          studentNumber: onboardStudentNumber.trim(),
          phone: onboardPhone.trim(),
        })
      } catch (err) {
        setOnboardError(err instanceof Error ? err.message : 'Enregistrement du profil campus impossible.')
      }
    }

    return (
      <section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-[#23314D] dark:bg-[#131C31] sm:p-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <img src="/mascot/uni_wave.webp" alt="Uni" className="h-20 w-20 shrink-0 object-contain" />
          <div>
            <h1 className="break-words text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
              Finalisez votre profil campus
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Vous êtes connecté avec <strong className="font-semibold text-slate-900 dark:text-slate-100">{authUser.email}</strong>. Renseignez vos informations universitaires pour activer immédiatement votre espace étudiant.
            </p>
          </div>
        </div>

        {onboardError && (
          <div role="alert" className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
            <WarningCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-red-600" />
            <span>{onboardError}</span>
          </div>
        )}

        <form onSubmit={handleCompleteGoogleProfile} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="g-first" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Prénom</label>
              <input id="g-first" required value={onboardFirstName} onChange={(e) => setOnboardFirstName(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100" />
            </div>
            <div>
              <label htmlFor="g-last" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Nom</label>
              <input id="g-last" required value={onboardLastName} onChange={(e) => setOnboardLastName(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="g-univ" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Université</label>
              <select
                id="g-univ"
                value={onboardUniversity}
                onChange={(e) => {
                  const u = getUniversity(e.target.value)
                  const f = u.faculties[0]
                  const p = f.programs[0]
                  setOnboardUniversity(u.id)
                  setOnboardFaculty(f.id)
                  setOnboardProgram(p.id)
                  setOnboardLevel(p.levels[0])
                }}
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100"
              >
                {CAMPUS_UNIVERSITIES.map((u) => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="g-faculty" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Faculté / École</label>
              <select
                id="g-faculty"
                value={onboardFaculty}
                onChange={(e) => {
                  const f = getFaculty(onboardUniversity, e.target.value)
                  const p = f.programs[0]
                  setOnboardFaculty(f.id)
                  setOnboardProgram(p.id)
                  setOnboardLevel(p.levels[0])
                }}
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100"
              >
                {getUniversity(onboardUniversity).faculties.map((f) => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="g-program" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Filière / Programme</label>
              <select
                id="g-program"
                value={onboardProgram}
                onChange={(e) => {
                  const p = getProgram(onboardUniversity, onboardFaculty, e.target.value)
                  setOnboardProgram(p.id)
                  setOnboardLevel(p.levels[0])
                }}
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100"
              >
                {getFaculty(onboardUniversity, onboardFaculty).programs.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="g-level" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Niveau</label>
              <select
                id="g-level"
                value={onboardLevel}
                onChange={(e) => setOnboardLevel(e.target.value)}
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100"
              >
                {getProgram(onboardUniversity, onboardFaculty, onboardProgram).levels.map((lv) => (
                  <option key={lv} value={lv}>{formatLevelOption(lv)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="g-matricule" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Matricule officiel</label>
              <input id="g-matricule" required placeholder="Matricule étudiant" value={onboardStudentNumber} onChange={(e) => setOnboardStudentNumber(e.target.value.trimStart())} className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100" />
            </div>
            <div>
              <label htmlFor="g-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Téléphone (optionnel)</label>
              <input id="g-phone" placeholder="+237 6XX XXX XXX" value={onboardPhone} onChange={(e) => setOnboardPhone(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100" />
            </div>
          </div>

          <button
            type="submit"
            disabled={authBusy}
            className="mwg-trim min-h-11 w-full cursor-pointer rounded-xl bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0a7167] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {authBusy ? 'Enregistrement du profil…' : 'Enregistrer mon profil étudiant'}
          </button>
        </form>
      </section>
    )
  }

  if (authUser.status === 'profile-error') {
    return (
      <section className="mx-auto max-w-2xl rounded-3xl border border-amber-200 bg-white shadow-sm dark:border-amber-900/50 dark:bg-[#131C31] p-8">
        <div className="flex gap-4">
          <WarningCircle size={28} className="shrink-0 text-amber-500" />
          <div>
            <h1 className="text-lg font-semibold text-slate-900">Profil campus introuvable</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Votre compte Firebase Auth est connecté, mais le document <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">users/{authUser.id}</code> est inaccessible. Vérifiez l’existence du profil et le déploiement de <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">firestore.rules</code>.
            </p>
            {authUser.profileError && (
              <pre className="mt-4 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">{authUser.profileError}</pre>
            )}
          </div>
        </div>
      </section>
    )
  }

  if (authUser.status === 'suspended') {
    return (
      <section className="mx-auto max-w-xl rounded-3xl border border-red-200 bg-white shadow-sm dark:border-red-900/50 dark:bg-[#131C31] p-8">
        <h1 className="text-lg font-semibold text-red-700">Accès suspendu</h1>
        <p className="mt-2 text-sm text-slate-600">Votre compte universitaire est actuellement suspendu. Contactez la scolarité ou l’administration de votre établissement.</p>
      </section>
    )
  }

  if (authUser.status === 'pending') {
    return (
      <section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-[#23314D] dark:bg-[#131C31] p-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <img src="/mascot/uni_wave.webp" alt="Uni" className="h-24 w-24 shrink-0 object-contain" />
          <div>
            <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
              Validation institutionnelle en attente
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">Votre demande est bien enregistrée</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Votre profil étudiant est enregistré dans Firestore avec le statut <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">pending</code>. L’accès complet aux cours, notes et services sera ouvert dès validation par votre établissement.
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-sm dark:border-[#23314D] dark:bg-[#0B1120]/70 sm:grid-cols-2">
          <div><span className="text-xs text-slate-400">Université</span><p className="font-semibold text-slate-800">{authUser.university || '—'}</p></div>
          <div><span className="text-xs text-slate-400">Faculté</span><p className="font-semibold text-slate-800">{authUser.faculty || '—'}</p></div>
          <div><span className="text-xs text-slate-400">Programme</span><p className="font-semibold text-slate-800">{authUser.program || '—'}</p></div>
          <div><span className="text-xs text-slate-400">Niveau</span><p className="font-semibold text-slate-800">{authUser.level || '—'}</p></div>
        </div>
      </section>
    )
  }

  const onEnroll = async (course: CampusRow) => {
    if (!profile) return
    try {
      await createCourseEnrollment(profile, course)
      setNotice('Votre demande d’inscription a été enregistrée dans Firestore.')
      await refresh()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Demande d’inscription refusée par Firestore.')
    }
  }

  const onSubmitAssignment = async (e: FormEvent) => {
    e.preventDefault()
    if (!profile || !submittingFor) return
    if (!submissionText.trim() && !submissionUrl.trim()) {
      setError('Renseignez une réponse ou un lien vers votre rendu.')
      return
    }
    try {
      await createAssignmentSubmission(profile, submittingFor, submissionText, submissionUrl)
      setNotice('Votre rendu a été transmis avec succès dans Firestore.')
      setSubmittingFor(null)
      setSubmissionText('')
      setSubmissionUrl('')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Envoi du rendu refusé par Firestore.')
    }
  }

  const onSaveProfile = async (e: FormEvent) => {
    e.preventDefault()
    if (!profile) return
    try {
      const displayName = `${editFirstName.trim()} ${editLastName.trim()}`.trim() || profile.displayName
      await updateCampusProfile(profile.uid, {
        displayName,
        firstName: editFirstName,
        lastName: editLastName,
        phone: editPhone,
      })
      setNotice('Vos coordonnées ont été mises à jour dans Firestore.')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Mise à jour du profil refusée par Firestore.')
    }
  }

  const dashboardMetrics: Array<{ label: string; count: number; to: string; accent: string; iconSrc: string }> = [
    { label: 'Cours & UE', count: dashboard?.courses?.length ?? 0, to: '/app/cours', accent: 'text-[#1E3A8A]', iconSrc: '/icons/nav/courses.png' },
    { label: 'Séances', count: dashboard?.schedule?.length ?? 0, to: '/app/emploi-du-temps', accent: 'text-[#0D9488]', iconSrc: '/icons/nav/schedule.png' },
    { label: 'Devoirs', count: dashboard?.assignments?.length ?? 0, to: '/app/devoirs', accent: 'text-[#1E3A8A]', iconSrc: '/icons/nav/assignments.png' },
    { label: 'Notes', count: dashboard?.grades?.length ?? 0, to: '/app/notes', accent: 'text-[#0D9488]', iconSrc: '/icons/nav/grades.png' },
    { label: 'Présences', count: dashboard?.attendance?.length ?? 0, to: '/app/presences', accent: 'text-slate-900', iconSrc: '/icons/nav/attendance.png' },
    { label: 'Inscriptions', count: dashboard?.enrollments?.length ?? 0, to: '/app/inscriptions', accent: 'text-slate-900', iconSrc: '/icons/nav/inscriptions.png' },
    { label: 'Notifications', count: dashboard?.notifications?.length ?? 0, to: '/app/notifications', accent: 'text-amber-600', iconSrc: '/icons/nav/notifications.png' },
    { label: 'Bourses publiées', count: dashboard?.scholarships?.length ?? 0, to: '/app/bourses', accent: 'text-[#0D9488]', iconSrc: '/icons/nav/bourses.png' },
  ]

  const renderAdminActions = (collectionName: string) => (row: CampusRow) => {
    if (!profile) return null
    const actions = getAdminValidationActions(collectionName, row, profile.role, profile.uid)
    const change = async (patch: Record<string, unknown>, label: string, notify?: { title: string; message: string }) => {
      const key = `${collectionName}:${row.id}`
      setRowBusy(key)
      try {
        const recipientUid = String(row.studentUid || row.uid || row.id)
        await applyAdminValidation(profile, collectionName, row.id, patch, notify ? { ...notify, recipientUid } : undefined)
        setNotice(`${label} — ${String(row.title || row.displayName || row.courseCode || row.id)}`)
        await refresh()
      } catch (reason) { setError(reason instanceof Error ? reason.message : 'La mise à jour a échoué.') }
      finally { setRowBusy('') }
    }
    return <div className="flex flex-wrap items-center gap-2" onClick={(event) => event.stopPropagation()}>
      {collectionName === 'users' && String(row.uid || row.id) !== profile.uid && <>
        <select aria-label={`Rôle de ${String(row.displayName || row.email || row.id)}`} value={String(row.role || 'student')} onChange={(event) => void change({ role: event.target.value }, 'Rôle mis à jour')} className="min-h-11 rounded-lg border border-slate-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white">{['student','delegate','teacher','admin'].map((role) => <option key={role}>{role}</option>)}</select>
        <button type="button" className="min-h-11 rounded-lg border border-slate-300 px-3 text-xs font-semibold dark:border-slate-600" onClick={() => navigate(`/app/validations?edit=${encodeURIComponent(String(row.uid || row.id))}`)}>Éditer cursus</button>
      </>}
      {rowBusy === `${collectionName}:${row.id}` && <ArrowClockwise className="animate-spin" size={17} />}
      {actions.map((action) => <button type="button" key={action.id} disabled={Boolean(rowBusy)} onClick={() => void change(action.patch, action.label, action.notifyTitle ? { title: action.notifyTitle, message: action.notifyMessage || action.label } : undefined)} className={`min-h-11 rounded-lg border px-3 text-xs font-semibold disabled:opacity-50 ${action.tone === 'success' ? 'border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950 dark:text-teal-200' : action.tone === 'warning' ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200' : action.tone === 'danger' ? 'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-200' : 'border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'}`}>{action.label}</button>)}
    </div>
  }

  if (moduleKey === 'validations' && profile) return <div className="space-y-5"><header className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-2xl font-bold tracking-tight">{definition.title}</h1><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{definition.description}</p></div><div className="flex flex-wrap gap-2"><input value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Rechercher dans les validations" placeholder="Rechercher…" className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"/><button type="button" onClick={() => void refresh()} disabled={loading} className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-800 disabled:opacity-50 dark:border-slate-600 dark:text-white">{loading ? 'Actualisation…' : 'Actualiser'}</button></div></header><AdminValidationCenter profile={profile} hubData={hubData} loading={loading} search={search} statusPillClass={statusPillClass} onRefresh={refresh} onNotify={setNotice} onError={setError} />{notice && <p role="status" className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-sm text-teal-900 dark:border-teal-800 dark:bg-teal-950 dark:text-teal-100">{notice}</p>}{error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100">{error}</p>}</div>

  return (
    <div className="space-y-8">
      {/* Page header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <img
            src={definition.iconSrc}
            alt=""
            aria-hidden="true"
            className="h-12 w-12 shrink-0 object-contain drop-shadow-sm"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="break-words text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
                {definition.title}
              </h1>
              {moduleKey !== 'dashboard' && moduleKey !== 'profile' && !loading && !error && (
                <span className="mwg-trim rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {hasActiveFilter ? `${filteredRows.length} / ${rows.length}` : `${rows.length}`}
                </span>
              )}
            </div>
            <p className="mt-1 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-400">{definition.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {moduleKey !== 'dashboard' && moduleKey !== 'profile' && (
            <div className="relative">
              <MagnifyingGlass size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filtrer…"
                aria-label={`Filtrer ${definition.title.toLowerCase()}`}
                className="min-h-11 w-44 rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15 dark:border-[#23314D] dark:bg-[#131C31] dark:text-slate-100 dark:focus:border-blue-400 sm:w-56"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Effacer le filtre"
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-slate-400 transition-colors hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X aria-hidden="true" size={14} />
                </button>
              )}
            </div>
          )}
          <button
            type="button"
            onClick={() => void refresh()}
            disabled={loading}
            className="mwg-trim inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#23314D] dark:bg-[#131C31] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowClockwise className={loading ? 'animate-spin' : ''} size={15} />
            Actualiser
          </button>
        </div>
      </header>

      {/* Alerts */}
      {notice && (
        <div role="status" className="flex items-center gap-2.5 rounded-2xl border border-teal-200 bg-teal-50/80 px-4 py-3 text-sm text-teal-900 dark:border-teal-900/60 dark:bg-teal-950/40 dark:text-teal-200">
          <CheckCircle size={18} weight="fill" className="shrink-0 text-teal-600" />
          <span>{notice}</span>
        </div>
      )}
      {error && (
        <div role="alert" className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50/80 px-4 py-3.5 text-sm text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
          <WarningCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-red-600" />
          <div>
            <p className="font-semibold">La requête Firestore a échoué</p>
            <p className="mt-0.5 break-words text-xs leading-relaxed text-red-800 dark:text-red-300">{error}</p>
          </div>
        </div>
      )}

      {/* Dashboard */}
      {moduleKey === 'dashboard' && !error && (
        <div className="space-y-8">
          {profile?.role === 'admin' && <section className="rounded-3xl border border-[#1E3A8A]/20 bg-gradient-to-br from-white via-blue-50 to-teal-50 p-5 dark:border-blue-900/70 dark:from-[#131C31] dark:via-[#17233C] dark:to-teal-950/40"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-300">Administration campus</p><h2 className="mt-1 text-xl font-bold">Centre de validations administrateur</h2><p className="mt-1 text-sm text-slate-700 dark:text-slate-200 tabular-nums">{(dashboard?.enrollments || []).filter(r => ['pending','submitted','draft'].includes(String(r.status || '').toLowerCase())).length} inscriptions · {(dashboard?.tuition || []).filter(r => ['pending','submitted','draft'].includes(String(r.status || '').toLowerCase())).length} paiements en attente</p></div><div className="flex flex-wrap gap-2">{[['Ouvrir les validations','/app/validations'],['Inscriptions','/app/inscriptions'],['Paiements','/app/paiements'],['Comptes','/app/etudiants']].map(([label,to])=><button key={to} type="button" onClick={()=>navigate(to)} className="min-h-11 rounded-xl bg-[#1E3A8A] px-3 text-sm font-semibold text-white hover:bg-[#172E6E]">{label}</button>)}</div></div></section>}
          <section className="relative flex items-center justify-between gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-blue-50/60 to-teal-50/70 p-6 shadow-sm dark:border-[#23314D] dark:from-[#131C31] dark:via-[#17233C] dark:to-teal-950/30 sm:p-8">
            <div className="relative z-10 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-300">{getUniversity(profile?.universityId || 'uy1').name}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Bonjour, {profile?.firstName || profile?.displayName}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{[getFaculty(profile?.universityId || 'uy1', profile?.facultyId || '').shortName, getProgram(profile?.universityId || 'uy1', profile?.facultyId || '', profile?.programId || '').id, profile?.level ? formatLevelOption(profile.level) : ''].filter(Boolean).join(' · ')}</p>
              <div className="mt-5 flex flex-wrap gap-2">{[['Grille emploi du temps', '/app/emploi-du-temps'], ['Catalogue cours', '/app/cours'], ['Salles', '/app/salles']].map(([label, to]) => <button key={to} type="button" onClick={() => navigate(to)} className="min-h-11 rounded-xl bg-white/90 px-4 text-xs font-semibold text-[#1E3A8A] shadow-sm hover:bg-white dark:bg-slate-900/70 dark:text-blue-300">{label}</button>)}</div>
            </div>
            <img src="/mascot/uni_wave.webp" alt="Uni" className="hidden h-36 w-36 shrink-0 object-contain sm:block" />
          </section>

          {/* KPI Grid */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dashboardMetrics.map((metric) => (
              <button
                key={metric.label}
                type="button"
                onClick={() => navigate(metric.to)}
                className="mwg-trim group flex min-h-11 cursor-pointer flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition-colors hover:border-[#1E3A8A]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:border-[#23314D] dark:bg-[#131C31] dark:hover:border-blue-400/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <img src={metric.iconSrc} alt="" aria-hidden="true" className="h-9 w-9 shrink-0 object-contain transition-transform duration-150 group-hover:scale-105" />
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{metric.label}</span>
                  </div>
                  <ArrowRight size={14} className="text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1E3A8A] dark:text-slate-600 dark:group-hover:text-blue-400" />
                </div>
                {loading ? (
                  <div className="mt-3 h-9 w-16 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
                ) : (
                  <p className={`mt-3 text-3xl font-bold tracking-tight tabular-nums ${metric.accent} dark:text-slate-100`}>
                    {metric.count}
                  </p>
                )}
              </button>
            ))}
          </section>

          {/* Recent schedule & notifications */}
          <div className="grid gap-6 lg:grid-cols-12">
            <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm lg:col-span-7 dark:border-[#23314D] dark:bg-[#131C31]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-[#23314D]">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Aperçu emploi du temps</h2>
                <button type="button" onClick={() => navigate('/app/emploi-du-temps')} className="mwg-trim inline-flex min-h-11 cursor-pointer items-center rounded-lg px-2 text-xs font-semibold text-[#1E3A8A] hover:bg-blue-50 hover:underline dark:text-blue-400 dark:hover:bg-blue-950/40">
                  Tout voir
                </button>
              </div>
              {loading ? (
                <RowsSkeleton count={3} />
              ) : dashboard?.schedule?.length ? (
                <div className="divide-y divide-slate-100 dark:divide-[#23314D]">{sortScheduleRows(dashboard.schedule).slice(0, 6).map((session) => <button key={session.id} type="button" onClick={() => navigate('/app/emploi-du-temps')} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50"><span className={`h-10 w-1 shrink-0 rounded-full ${String(session.type || '').toUpperCase() === 'TP' ? 'bg-indigo-500' : String(session.type || '').toUpperCase() === 'TD' ? 'bg-teal-500' : 'bg-blue-800'}`} aria-hidden="true"/><span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold dark:bg-slate-800">{String(session.day || session.weekday || 'Jour')}</span><span className="tabular-nums text-xs text-slate-500">{String(session.startsAt || '')}–{String(session.endsAt || '')}</span><span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] font-semibold dark:bg-blue-950">{String(session.type || 'Cours')}</span></span><span className="mt-1 block truncate text-sm font-semibold">{String(session.courseCode || '')} — {String(session.courseName || session.title || '')}</span><span className="block truncate text-xs text-slate-500">{String(session.classroom || 'Salle à confirmer')}</span></span></button>)}</div>
              ) : (
                <Empty text="Aucune séance publiée pour votre cursus." compact />
              )}
            </section>

            <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm lg:col-span-5 dark:border-[#23314D] dark:bg-[#131C31]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-[#23314D]">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Dernières notifications</h2>
                <button type="button" onClick={() => navigate('/app/notifications')} className="mwg-trim inline-flex min-h-11 cursor-pointer items-center rounded-lg px-2 text-xs font-semibold text-[#1E3A8A] hover:bg-blue-50 hover:underline dark:text-blue-400 dark:hover:bg-blue-950/40">
                  Tout voir
                </button>
              </div>
              {loading ? (
                <RowsSkeleton count={3} />
              ) : dashboard?.notifications?.length ? (
                <Rows rows={dashboard.notifications.slice(0, 4)} />
              ) : (
                <Empty text="Vous êtes à jour — aucune notification." compact />
              )}
            </section>
          </div>
        </div>
      )}

      {/* Profile */}
      {moduleKey === 'profile' && profile && (
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-[#23314D] dark:bg-[#131C31] lg:col-span-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Identité institutionnelle</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              {Object.entries({
                'Nom complet': profile.displayName,
                Email: profile.email,
                Rôle: profile.role,
                Statut: profile.status,
                Université: profile.universityId,
                Faculté: profile.facultyId,
                Programme: profile.programId,
                Niveau: profile.level,
                Matricule: profile.studentNumber,
              }).map(([label, value]) => (
                <div key={label} className="min-w-0 rounded-xl bg-slate-50/70 px-4 py-3 dark:bg-[#0B1120]/70">
                  <dt className="text-[11px] font-medium text-slate-400">{label}</dt>
                  <dd className="mt-0.5 min-w-0 break-words text-sm font-semibold leading-relaxed text-slate-800 dark:text-slate-200">{value || '—'}</dd>
                </div>
              ))}
            </dl>
          </section>

          <form onSubmit={onSaveProfile} className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-[#23314D] dark:bg-[#131C31]">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Mettre à jour mes coordonnées</h2>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">Prénom</label>
              <input
                value={editFirstName}
                onChange={(e) => setEditFirstName(e.target.value)}
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">Nom</label>
              <input
                value={editLastName}
                onChange={(e) => setEditLastName(e.target.value)}
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">Téléphone</label>
              <input
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="+237 6XX XXX XXX"
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              className="mwg-trim min-h-11 w-full rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#172e6e]"
            >
              Enregistrer dans Firestore
            </button>
          </form>
        </div>
      )}

      {/* Collection views */}
      {moduleKey !== 'dashboard' && moduleKey !== 'profile' && (
        <div className="space-y-4">
          {submittingFor && (
            <form onSubmit={onSubmitAssignment} className="space-y-3 rounded-3xl border border-[#1E3A8A]/20 bg-white p-5 shadow-sm dark:border-blue-900/60 dark:bg-[#131C31]">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">
                  Soumettre un rendu : {String(submittingFor.title || submittingFor.name || submittingFor.id)}
                </h2>
                <button type="button" onClick={() => setSubmittingFor(null)} className="mwg-trim min-h-11 rounded-lg px-2 text-xs text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800">
                  Annuler
                </button>
              </div>
              <textarea
                rows={3}
                value={submissionText}
                onChange={(e) => setSubmissionText(e.target.value)}
                placeholder="Commentaire ou réponse texte…"
                className="min-h-24 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100"
              />
              <input
                type="url"
                value={submissionUrl}
                onChange={(e) => setSubmissionUrl(e.target.value)}
                placeholder="Lien vers le document (optionnel, ex: https://…)"
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-100"
              />
              <button
                type="submit"
                className="mwg-trim inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0b7e74]"
              >
                <PaperPlaneTilt size={15} />
                Envoyer le rendu
              </button>
            </form>
          )}

          <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm dark:border-[#23314D] dark:bg-[#131C31]">
            {showAcademicScopeFilters && !loading && rows.length > 0 && (
              <div className="flex flex-wrap items-end gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 dark:border-[#23314D] dark:bg-[#0B1120]/60">
                <div className="min-w-[175px] flex-1 sm:max-w-xs">
                  <label htmlFor="scope-faculty-filter" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Faculté / École
                  </label>
                  <select
                    id="scope-faculty-filter"
                    value={facultyFilter}
                    onChange={(e) => {
                      setFacultyFilter(e.target.value)
                      setProgramFilter('')
                      setLevelFilter('')
                    }}
                    className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#131C31] dark:text-slate-100"
                  >
                    <option value="">Toutes les facultés ({facultyOptions.length})</option>
                    {facultyOptions.map((fac) => (
                      <option key={fac.id} value={fac.id}>{fac.label}</option>
                    ))}
                  </select>
                </div>

                <div className="min-w-[155px] flex-1 sm:max-w-xs">
                  <label htmlFor="scope-program-filter" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Filière
                  </label>
                  <select
                    id="scope-program-filter"
                    value={programFilter}
                    onChange={(e) => {
                      setProgramFilter(e.target.value)
                      setLevelFilter('')
                    }}
                    className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#131C31] dark:text-slate-100"
                  >
                    <option value="">Toutes les filières ({programOptions.length})</option>
                    {programOptions.map((prog) => (
                      <option key={prog} value={prog}>{prog}</option>
                    ))}
                  </select>
                </div>

                <div className="min-w-[130px] flex-1 sm:max-w-[190px]">
                  <label htmlFor="scope-level-filter" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Niveau
                  </label>
                  <select
                    id="scope-level-filter"
                    value={levelFilter}
                    onChange={(e) => setLevelFilter(e.target.value)}
                    className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#1E3A8A] focus:outline-none dark:border-[#23314D] dark:bg-[#131C31] dark:text-slate-100"
                  >
                    <option value="">Tous les niveaux</option>
                    {levelOptions.map((lvl) => (
                      <option key={lvl} value={lvl}>{formatLevelOption(lvl)}</option>
                    ))}
                  </select>
                </div>

                {(facultyFilter || programFilter || levelFilter) && (
                  <button
                    type="button"
                    onClick={() => {
                      setFacultyFilter('')
                      setProgramFilter('')
                      setLevelFilter('')
                    }}
                    className="mwg-trim min-h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-[#23314D] dark:bg-[#131C31] dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Réinitialiser
                  </button>
                )}
              </div>
            )}

            {!loading && rows.length > 0 && moduleKey !== 'dashboard' && moduleKey !== 'profile' && (
              <div className="flex flex-wrap items-end gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 dark:border-[#23314D] dark:bg-[#0B1120]/60">
                {moduleKey === 'classrooms' && <FilterSelect label="Faculté" value={facultyFilter} onChange={setFacultyFilter} options={[...new Set(rows.map((row) => String(row.facultyId || '')).filter(Boolean))]} allLabel="Toutes les facultés" />}
                {moduleKey === 'classrooms' && <FilterSelect label="Catégorie" value={kindFilter} onChange={setKindFilter} options={[...new Set(rows.map((row) => String(row.kind || '')).filter(Boolean))]} allLabel="Toutes les catégories" />}
                {moduleKey === 'schedule' && <FilterSelect label="Type" value={typeFilter} onChange={setTypeFilter} options={['CM', 'TD', 'TP']} allLabel="Tous" />}
                {moduleKey === 'schedule' && <FilterSelect label="Jour" value={dayFilter} onChange={setDayFilter} options={['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']} allLabel="Tous" />}
                {(moduleKey === 'schedule' || moduleKey === 'courses') && <FilterSelect label="Cours" value={optionalFilter} onChange={setOptionalFilter} options={['required', 'optional']} optionLabels={['Obligatoires', 'Optionnelles']} allLabel="Tous" />}
                {[...new Set(rows.map((row) => String(row.status || '')).filter(Boolean))].length > 1 && <FilterSelect label="Statut" value={statusFilter} onChange={setStatusFilter} options={[...new Set(rows.map((row) => String(row.status || '')).filter(Boolean))]} allLabel="Tous les statuts" />}
              </div>
            )}

            {hasActiveFilter && <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 px-5 py-3 dark:border-[#23314D]">
              <span className="mr-1 text-xs font-semibold text-slate-500">Filtres actifs</span>
              {[[search, () => setSearch('')], [facultyFilter, () => { setFacultyFilter(''); setProgramFilter(''); setLevelFilter('') }], [programFilter, () => { setProgramFilter(''); setLevelFilter('') }], [levelFilter, () => setLevelFilter('')], [typeFilter, () => setTypeFilter('')], [dayFilter, () => setDayFilter('')], [optionalFilter, () => setOptionalFilter('')], [kindFilter, () => setKindFilter('')], [statusFilter, () => setStatusFilter('')]].filter(([value]) => Boolean(value)).map(([value, remove], index) => <button key={`${String(value)}-${index}`} type="button" onClick={remove as () => void} className="inline-flex min-h-8 items-center gap-1 rounded-full bg-blue-50 px-3 text-xs font-medium text-blue-900 dark:bg-blue-950 dark:text-blue-200">{String(value) === 'required' ? 'Obligatoires' : String(value) === 'optional' ? 'Optionnelles' : String(value)}<X aria-hidden="true" size={13} /></button>)}
              <button type="button" onClick={() => { setSearch(''); setFacultyFilter(''); setProgramFilter(''); setLevelFilter(''); setTypeFilter(''); setDayFilter(''); setOptionalFilter(''); setKindFilter(''); setStatusFilter('') }} className="ml-auto min-h-8 rounded-full px-3 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">Tout effacer</button>
            </div>}

            {moduleKey === 'enrollments' && profile?.role === 'student' && availableCourses.length > 0 && (
              <div className="border-b border-slate-100 bg-slate-50/70 p-4 dark:border-[#23314D] dark:bg-[#0B1120]/60">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Demander une inscription à un cours publié
                </h2>
                {availableCourses.length > 36 && <input type="search" value={enrollmentSearch} onChange={(event) => setEnrollmentSearch(event.target.value)} placeholder="Rechercher un cours…" aria-label="Rechercher un cours pour inscription" className="mt-3 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs dark:border-[#23314D] dark:bg-[#131C31]" />}
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {availableCourses.filter((course) => !enrollmentSearch || JSON.stringify(course).toLocaleLowerCase('fr').includes(enrollmentSearch.toLocaleLowerCase('fr'))).slice(0, 36).map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => void onEnroll(course)}
                      className="mwg-trim min-h-11 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#1E3A8A] transition-colors hover:border-[#1E3A8A] hover:bg-blue-50/40 dark:border-[#23314D] dark:bg-[#0B1120] dark:text-blue-300"
                    >
                      + {String(course.code || course.title || course.name || course.id)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading ? (
              <RowsSkeleton count={5} />
            ) : error ? null : filteredRows.length ? (
              moduleKey === 'schedule' ? (
                <WeeklyTimetableMatrix rows={filteredRows} showProgramBadge={true} statusPillClass={statusPillClass} renderSessionActions={profile?.role === 'admin' || profile?.role === 'teacher' ? renderAdminActions('academic_schedules') : undefined} />
              ) : (
                <CampusDataTable
                  moduleKey={moduleKey}
                  rows={filteredRows}
                  title={definition.title}
                  statusPillClass={statusPillClass}
                  onAction={
                    moduleKey === 'assignments' && profile?.role === 'student'
                      ? (row) => setSubmittingFor(row)
                      : undefined
                  }
                  actionLabel="Déposer un rendu"
                  renderRowActions={profile ? renderAdminActions(moduleKey === 'students' ? 'users' : moduleKey === 'courses' ? 'academic_courses' : moduleKey === 'schedule' ? 'academic_schedules' : moduleKey === 'assignments' ? 'academic_assignments' : moduleKey === 'enrollments' ? 'academic_enrollments' : moduleKey === 'tuition' ? 'tuition_payments' : moduleKey === 'submissions' ? 'academic_submissions' : moduleKey === 'grades' ? 'academic_grades' : moduleKey === 'attendance' ? 'attendance_records' : moduleKey === 'attendance_sessions' ? 'attendance_sessions' : moduleKey === 'classrooms' ? 'classrooms' : moduleKey === 'scholarships' ? 'scholarships' : moduleKey === 'library' ? 'academic_library' : '') : undefined}
                />
              )
            ) : (
              <Empty
                text={
                  hasActiveFilter
                    ? 'Aucun document ne correspond à votre filtre.'
                    : `Aucun document Firestore n’est disponible pour ${definition.title.toLowerCase()}.`
                }
              />
            )}
          </section>
        </div>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-4 text-[11px] text-slate-400">
        <span>Cloud Firestore · Université {profile?.universityId || 'non renseignée'}</span>
        <span>Accès filtré par les règles de sécurité campus</span>
      </footer>
    </div>
  )
}

function RowsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="divide-y divide-slate-100 dark:divide-[#23314D]" aria-busy="true" aria-label="Chargement des données">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="space-y-2.5 px-5 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="h-4 w-48 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
            <div className="h-5 w-16 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800" />
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            <div className="h-3 w-32 animate-pulse rounded bg-slate-100/80 dark:bg-slate-800/70" />
            <div className="h-3 w-28 animate-pulse rounded bg-slate-100/80 dark:bg-slate-800/70" />
            <div className="h-3 w-24 animate-pulse rounded bg-slate-100/80 dark:bg-slate-800/70" />
          </div>
        </div>
      ))}
    </div>
  )
}

function Empty({ text, compact = false }: { text: string; compact?: boolean }) {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${compact ? 'px-6 py-8' : 'px-6 py-12'}`}>
      {!compact && <img src="/mascot/uni_wave.webp" alt="Uni" className="mb-3 h-20 w-20 object-contain opacity-90" />}
      <p className="text-sm font-semibold text-slate-700">Aucun résultat</p>
      <p className="mt-1 max-w-md text-xs text-slate-500">{text}</p>
    </div>
  )
}

function FilterSelect({ label, value, onChange, options, optionLabels, allLabel }: {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
  optionLabels?: string[]
  allLabel: string
}) {
  return <label className="min-w-[140px] flex-1 sm:max-w-xs">
    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</span>
    <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 dark:border-[#23314D] dark:bg-[#131C31] dark:text-slate-100">
      <option value="">{allLabel}</option>
      {options.map((option, index) => <option key={option} value={option}>{optionLabels?.[index] || option}</option>)}
    </select>
  </label>
}

function ScheduleGrid({ rows, showProgramBadge }: { rows: CampusRow[]; showProgramBadge: boolean }) {
  const grouped = useMemo(() => {
    const map = new Map<string, CampusRow[]>()
    for (const row of rows) {
      const dayLabel = typeof row.day === 'string' && row.day.trim() ? row.day.trim() : 'Autre'
      const list = map.get(dayLabel)
      if (list) list.push(row)
      else map.set(dayLabel, [row])
    }
    const orderedKeys = [
      ...WEEKDAYS_ORDER.filter((d) => map.has(d)),
      ...Array.from(map.keys()).filter((d) => !WEEKDAYS_ORDER.includes(d)),
    ]
    return orderedKeys.map((day) => ({ day, items: map.get(day) || [] }))
  }, [rows])

  return (
    <div className="divide-y divide-slate-200/80 dark:divide-[#23314D]">
      {grouped.map(({ day, items }) => (
        <section key={day} aria-label={day}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-5 py-3 dark:border-[#23314D] dark:bg-[#0B1120]/70">
            <h2 className="text-sm font-bold tracking-tight text-[#1E3A8A] dark:text-blue-300">{day}</h2>
            <span className="mwg-trim rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-slate-600 ring-1 ring-slate-200/80 dark:bg-[#131C31] dark:text-slate-300 dark:ring-[#23314D]">
              {items.length} séance{items.length > 1 ? 's' : ''}
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-[#23314D]">
            {items.map((row) => {
              const startsAt = typeof row.startsAt === 'string' ? row.startsAt : ''
              const endsAt = typeof row.endsAt === 'string' ? row.endsAt : ''
              const timeLabel = startsAt && endsAt ? `${startsAt}–${endsAt}` : displayValue(row.timeRange)
              const sessionType = typeof row.type === 'string' && row.type ? row.type : 'CM'
              const courseCode = typeof row.courseCode === 'string' && row.courseCode ? row.courseCode : ''
              const courseName = typeof row.courseName === 'string' ? row.courseName : ''
              const headline =
                courseCode && courseName && courseName !== courseCode
                  ? `${courseCode} — ${courseName}`
                  : String(row.title || courseCode || row.name || row.id)
              const classroom = typeof row.classroom === 'string' ? row.classroom.trim() : ''
              const group = typeof row.group === 'string' ? row.group.trim() : ''
              const teachers = typeof row.teachers === 'string' ? row.teachers.trim() : ''
              const facultyId = typeof row.facultyId === 'string' ? row.facultyId.trim().toUpperCase() : ''
              const programId = typeof row.programId === 'string' ? row.programId.trim() : ''
              const level = typeof row.level === 'string' ? row.level.trim() : ''
              const academicYear = typeof row.academicYear === 'string' ? row.academicYear.trim() : ''
              const semesterVal = row.semester != null && row.semester !== '' ? `S${String(row.semester)}` : ''
              const editionLabel = [academicYear, semesterVal].filter(Boolean).join(' · ')
              const isOptional = row.isOptional === true

              return (
                <article
                  key={row.id}
                  className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/40 sm:flex-row sm:items-start sm:gap-5"
                >
                  <div className="flex flex-wrap items-center gap-2 sm:w-40 sm:shrink-0 sm:flex-col sm:items-start sm:gap-1.5">
                    <span className="mwg-trim inline-flex rounded-lg bg-[#1E3A8A]/10 px-2.5 py-1 text-xs font-bold tabular-nums text-[#1E3A8A] dark:bg-blue-500/15 dark:text-blue-300">
                      {timeLabel}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`mwg-trim rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          sessionType === 'TD' || sessionType === 'TP'
                            ? 'bg-teal-50 text-[#0D9488] ring-1 ring-teal-200/80 dark:bg-teal-950/60 dark:text-teal-300 dark:ring-teal-800/80'
                            : 'bg-slate-100 text-slate-700 ring-1 ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                        }`}
                      >
                        {sessionType}
                      </span>
                      {group && (
                        <span className="mwg-trim rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/80">
                          Groupe {group}
                        </span>
                      )}
                      {isOptional && (
                        <span className="mwg-trim rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          Optionnelle
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="min-w-0 break-words text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                        {headline}
                      </h3>
                      <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                        {showProgramBadge && (facultyId || programId || level) && (
                          <span className="mwg-trim rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                            {[facultyId, programId, level].filter(Boolean).join(' · ')}
                          </span>
                        )}
                        {editionLabel && (
                          <span className="mwg-trim rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#1E3A8A] ring-1 ring-blue-200/70 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/70">
                            {editionLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      <span className="min-w-0 break-words">
                        <strong className="font-medium text-slate-800 dark:text-slate-200">Salle :</strong>{' '}
                        {classroom || 'Non précisée'}
                      </span>
                      {teachers && (
                        <span className="min-w-0 break-words">
                          <strong className="font-medium text-slate-800 dark:text-slate-200">Enseignant(s) :</strong>{' '}
                          {teachers}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

function Rows({
  rows,
  onAction,
  actionLabel,
}: {
  rows: CampusRow[]
  onAction?: (row: CampusRow) => void
  actionLabel?: string
}) {
  return (
    <div className="divide-y divide-slate-100 dark:divide-[#23314D]">
      {rows.map((row) => {
        const fields = cleanFields(row)
        const title = row.title || row.name || row.courseName || row.code || row.subject || row.studentNumber || `Enregistrement ${row.id}`
        const status = typeof row.status === 'string' ? row.status : null
        return (
          <article key={row.id} className="px-5 py-4 transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                <h3 className="min-w-0 break-words text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">{String(title)}</h3>
                {status && (
                  <span className={`mwg-trim shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${statusPillClass(status)}`}>
                    {status}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {onAction && actionLabel && (
                  <button
                    type="button"
                    onClick={() => onAction(row)}
                    className="mwg-trim min-h-11 rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-2 text-xs font-medium text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
                  >
                    {actionLabel}
                  </button>
                )}
                <span className="min-w-0 break-all font-mono text-[10px] leading-relaxed text-slate-400">{row.id}</span>
              </div>
            </div>
            {fields.length > 0 && (
              <div className="mt-2.5 grid gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
                {fields.map(([key, value]) => (
                  <p key={key} className="min-w-0 break-words text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    <span className="font-medium text-slate-800 dark:text-slate-200">{human(key)} :</span> {displayValue(value)}
                  </p>
                ))}
              </div>
            )}
          </article>
        )
      })}
    </div>
  )
}
