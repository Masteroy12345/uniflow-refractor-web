import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowClockwise,
  ArrowRight,
  Bell,
  BookOpenText,
  Books,
  Buildings,
  CalendarBlank,
  CheckCircle,
  ClipboardText,
  CurrencyCircleDollar,
  GraduationCap,
  MagnifyingGlass,
  PaperPlaneTilt,
  UsersThree,
  WarningCircle,
} from '@phosphor-icons/react'
import { useUserRole } from '../utils/userRole'
import {
  createAssignmentSubmission,
  createCourseEnrollment,
  loadCampusModule,
  loadDashboard,
  updateCampusProfile,
  type CampusProfile,
  type CampusRow,
} from '../lib/firebaseCampus'

type ModuleDef = {
  title: string
  description: string
  icon: typeof BookOpenText
  module?: string
  route: string
}

const definitions: Record<string, ModuleDef> = {
  dashboard: { title: 'Vue d’ensemble', description: 'Synthèse en temps réel de votre activité académique sur Cloud Firestore.', icon: GraduationCap, route: '/app' },
  courses: { title: 'Cours & unités d’enseignement', description: 'Catalogue des cours publiés pour votre programme et votre niveau.', icon: BookOpenText, module: 'courses', route: '/app/cours' },
  schedule: { title: 'Emploi du temps', description: 'Séances de cours et horaires officiels de votre établissement.', icon: CalendarBlank, module: 'schedule', route: '/app/emploi-du-temps' },
  enrollments: { title: 'Inscriptions pédagogiques', description: 'Suivi de vos demandes et inscriptions aux unités d’enseignement.', icon: ClipboardText, module: 'enrollments', route: '/app/inscriptions' },
  assignments: { title: 'Devoirs & rendus', description: 'Travaux publiés pour votre cursus et dépôt de vos rendus.', icon: ClipboardText, module: 'assignments', route: '/app/devoirs' },
  grades: { title: 'Notes & résultats', description: 'Évaluations et résultats académiques validés.', icon: GraduationCap, module: 'grades', route: '/app/notes' },
  attendance: { title: 'Présences', description: 'Historique d’assiduité et relevés d’émargement.', icon: CalendarBlank, module: 'attendance', route: '/app/presences' },
  attendance_sessions: { title: 'Séances d’appel', description: 'Registre des séances d’émargement du campus.', icon: CalendarBlank, module: 'attendance_sessions', route: '/app/gestion-presences' },
  library: { title: 'Bibliothèque académique', description: 'Supports de cours, ouvrages et ressources publiées par le campus.', icon: Books, module: 'library', route: '/app/bibliotheque' },
  notifications: { title: 'Notifications', description: 'Annonces et alertes institutionnelles adressées à votre compte.', icon: Bell, module: 'notifications', route: '/app/notifications' },
  classrooms: { title: 'Salles de cours', description: 'Amphithéâtres, salles de TD et capacités du campus.', icon: Buildings, module: 'classrooms', route: '/app/salles' },
  students: { title: 'Annuaire étudiant', description: 'Annuaire universitaire réservé à l’administration du campus.', icon: UsersThree, module: 'students', route: '/app/etudiants' },
  tuition: { title: 'Frais de scolarité', description: 'Suivi des paiements et reçus institutionnels.', icon: CurrencyCircleDollar, module: 'tuition', route: '/app/paiements' },
  scholarships: { title: 'Bourses', description: 'Dispositifs d’aide et bourses publiés par l’établissement.', icon: CurrencyCircleDollar, module: 'scholarships', route: '/app/bourses' },
  profile: { title: 'Mon profil campus', description: 'Identité universitaire et coordonnées synchronisées dans users/{uid}.', icon: UsersThree, route: '/app/profil' },
}

const aliases: Record<string, string> = {
  '/app': 'dashboard',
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

const human = (key: string) =>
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
  ])
  return Object.entries(row)
    .filter(([key, value]) => !ignored.has(key) && value !== undefined && value !== null && typeof value !== 'object')
    .slice(0, 6)
}

function statusPillClass(status: string): string {
  const s = status.toLowerCase()
  if (['active', 'approved', 'paid', 'present', 'published', 'validated'].includes(s)) {
    return 'bg-teal-50 text-teal-700 ring-1 ring-teal-200/80'
  }
  if (['pending', 'late', 'submitted', 'draft'].includes(s)) {
    return 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/80'
  }
  if (['suspended', 'rejected', 'absent', 'overdue'].includes(s)) {
    return 'bg-red-50 text-red-700 ring-1 ring-red-200/80'
  }
  return 'bg-slate-100 text-slate-600'
}

export default function FirebaseCampusPage() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { authUser } = useUserRole()
  const moduleKey = aliases[pathname] || (pathname.startsWith('/app/cours/') ? 'courses' : 'dashboard')
  const definition = definitions[moduleKey] || definitions.dashboard
  const Icon = definition.icon

  const [rows, setRows] = useState<CampusRow[]>([])
  const [dashboard, setDashboard] = useState<Record<string, CampusRow[]> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [availableCourses, setAvailableCourses] = useState<CampusRow[]>([])
  const [submittingFor, setSubmittingFor] = useState<CampusRow | null>(null)
  const [submissionText, setSubmissionText] = useState('')
  const [submissionUrl, setSubmissionUrl] = useState('')

  const profile = useMemo(() => (authUser ? profileFor(authUser) : null), [authUser])
  const [editFirstName, setEditFirstName] = useState('')
  const [editLastName, setEditLastName] = useState('')
  const [editPhone, setEditPhone] = useState('')

  useEffect(() => {
    if (profile) {
      setEditFirstName(profile.firstName)
      setEditLastName(profile.lastName)
      setEditPhone(profile.phone || '')
    }
  }, [profile])

  const refresh = useCallback(async () => {
    if (!profile) return
    setLoading(true)
    setError('')
    setNotice('')
    try {
      if (moduleKey === 'dashboard') {
        setDashboard(await loadDashboard(profile))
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
    setSubmittingFor(null)
    void refresh()
  }, [refresh])

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((row) => JSON.stringify(row).toLowerCase().includes(q))
  }, [rows, search])

  if (!authUser) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center">
        <h1 className="text-lg font-semibold text-slate-900">Session indisponible</h1>
        <p className="mt-2 text-sm text-slate-500">Reconnectez-vous avec Firebase Authentication pour accéder à votre espace campus.</p>
      </div>
    )
  }

  if (authUser.status === 'profile-missing' || authUser.status === 'profile-error') {
    return (
      <section className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-white p-8">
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
      <section className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-8">
        <h1 className="text-lg font-semibold text-red-700">Accès suspendu</h1>
        <p className="mt-2 text-sm text-slate-600">Votre compte universitaire est actuellement suspendu. Contactez la scolarité ou l’administration de votre établissement.</p>
      </section>
    )
  }

  if (authUser.status === 'pending') {
    return (
      <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8">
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
        <div className="mt-6 grid gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-sm sm:grid-cols-2">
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

  const dashboardMetrics: Array<{ label: string; count: number; to: string; accent: string }> = [
    { label: 'Cours & UE', count: dashboard?.courses?.length ?? 0, to: '/app/cours', accent: 'text-[#1E3A8A]' },
    { label: 'Séances', count: dashboard?.schedule?.length ?? 0, to: '/app/emploi-du-temps', accent: 'text-[#0D9488]' },
    { label: 'Devoirs', count: dashboard?.assignments?.length ?? 0, to: '/app/devoirs', accent: 'text-[#1E3A8A]' },
    { label: 'Notes', count: dashboard?.grades?.length ?? 0, to: '/app/notes', accent: 'text-[#0D9488]' },
    { label: 'Présences', count: dashboard?.attendance?.length ?? 0, to: '/app/presences', accent: 'text-slate-900' },
    { label: 'Inscriptions', count: dashboard?.enrollments?.length ?? 0, to: '/app/inscriptions', accent: 'text-slate-900' },
    { label: 'Notifications', count: dashboard?.notifications?.length ?? 0, to: '/app/notifications', accent: 'text-amber-600' },
    { label: 'Bourses publiées', count: dashboard?.scholarships?.length ?? 0, to: '/app/bourses', accent: 'text-[#0D9488]' },
  ]

  return (
    <div className="space-y-6">
      {/* Page header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E3A8A]/8 text-[#1E3A8A]">
            <Icon size={22} weight="duotone" />
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{definition.title}</h1>
            <p className="mt-0.5 text-sm text-slate-500">{definition.description}</p>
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
                className="w-44 rounded-lg border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none sm:w-56"
              />
            </div>
          )}
          <button
            type="button"
            onClick={() => void refresh()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
          >
            <ArrowClockwise className={loading ? 'animate-spin' : ''} size={15} />
            Actualiser
          </button>
        </div>
      </header>

      {/* Alerts */}
      {notice && (
        <div role="status" className="flex items-center gap-2.5 rounded-xl border border-teal-200 bg-teal-50/80 px-4 py-3 text-sm text-teal-900">
          <CheckCircle size={18} weight="fill" className="shrink-0 text-teal-600" />
          <span>{notice}</span>
        </div>
      )}
      {error && (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3.5 text-sm text-red-900">
          <WarningCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-red-600" />
          <div>
            <p className="font-semibold">La requête Firestore a échoué</p>
            <p className="mt-0.5 text-xs text-red-800">{error}</p>
          </div>
        </div>
      )}

      {/* Dashboard */}
      {moduleKey === 'dashboard' && !error && (
        <div className="space-y-6">
          {/* Calm welcome card */}
          <section className="flex items-center justify-between gap-6 rounded-2xl border border-slate-200/80 bg-white p-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">Espace campus synchronisé</p>
              <h2 className="text-xl font-bold text-slate-900">Bonjour, {profile?.firstName || profile?.displayName}</h2>
              <p className="max-w-xl text-sm text-slate-500">
                Accédez à vos cours, séances, devoirs, notes et services universitaires directement depuis Cloud Firestore.
              </p>
            </div>
            <img src="/mascot/uni_wave.webp" alt="Uni" className="hidden h-24 w-24 shrink-0 object-contain sm:block" />
          </section>

          {/* KPI Grid */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dashboardMetrics.map((metric) => (
              <button
                key={metric.label}
                type="button"
                onClick={() => navigate(metric.to)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left transition-all hover:border-[#1E3A8A]/30 hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">{metric.label}</span>
                  <ArrowRight size={14} className="text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1E3A8A]" />
                </div>
                <p className={`mt-3 text-3xl font-bold tracking-tight ${metric.accent}`}>
                  {loading ? '…' : metric.count}
                </p>
              </button>
            ))}
          </section>

          {/* Recent schedule & notifications */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-semibold text-slate-900">Prochaines séances</h2>
                <button type="button" onClick={() => navigate('/app/emploi-du-temps')} className="text-xs font-medium text-[#1E3A8A] hover:underline">
                  Tout voir
                </button>
              </div>
              {loading ? (
                <p className="p-6 text-sm text-slate-400">Chargement…</p>
              ) : dashboard?.schedule?.length ? (
                <Rows rows={dashboard.schedule.slice(0, 4)} />
              ) : (
                <Empty text="Aucune séance publiée pour votre cursus." compact />
              )}
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-semibold text-slate-900">Dernières notifications</h2>
                <button type="button" onClick={() => navigate('/app/notifications')} className="text-xs font-medium text-[#1E3A8A] hover:underline">
                  Tout voir
                </button>
              </div>
              {loading ? (
                <p className="p-6 text-sm text-slate-400">Chargement…</p>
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
          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 lg:col-span-2">
            <h2 className="text-sm font-semibold text-slate-900">Identité institutionnelle</h2>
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
                <div key={label} className="rounded-xl bg-slate-50/70 px-4 py-3">
                  <dt className="text-[11px] font-medium text-slate-400">{label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-slate-800">{value || '—'}</dd>
                </div>
              ))}
            </dl>
          </section>

          <form onSubmit={onSaveProfile} className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-900">Mettre à jour mes coordonnées</h2>
            <div>
              <label className="block text-xs font-medium text-slate-600">Prénom</label>
              <input
                value={editFirstName}
                onChange={(e) => setEditFirstName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Nom</label>
              <input
                value={editLastName}
                onChange={(e) => setEditLastName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Téléphone</label>
              <input
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="+237 6XX XXX XXX"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#172e6e]"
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
            <form onSubmit={onSubmitAssignment} className="space-y-3 rounded-2xl border border-[#1E3A8A]/20 bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">
                  Soumettre un rendu : {String(submittingFor.title || submittingFor.name || submittingFor.id)}
                </h2>
                <button type="button" onClick={() => setSubmittingFor(null)} className="text-xs text-slate-400 hover:text-slate-600">
                  Annuler
                </button>
              </div>
              <textarea
                rows={3}
                value={submissionText}
                onChange={(e) => setSubmissionText(e.target.value)}
                placeholder="Commentaire ou réponse texte…"
                className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:border-[#1E3A8A] focus:outline-none"
              />
              <input
                type="url"
                value={submissionUrl}
                onChange={(e) => setSubmissionUrl(e.target.value)}
                placeholder="Lien vers le document (optionnel, ex: https://…)"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1E3A8A] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0b7e74]"
              >
                <PaperPlaneTilt size={15} />
                Envoyer le rendu
              </button>
            </form>
          )}

          <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
            {moduleKey === 'enrollments' && profile?.role === 'student' && availableCourses.length > 0 && (
              <div className="border-b border-slate-100 bg-slate-50/70 p-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Demander une inscription à un cours publié
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {availableCourses.map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => void onEnroll(course)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#1E3A8A] transition-colors hover:border-[#1E3A8A] hover:bg-blue-50/40"
                    >
                      + {String(course.code || course.title || course.name || course.id)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading ? (
              <div className="p-8 text-center text-sm text-slate-400">Chargement des données Firestore…</div>
            ) : error ? null : filteredRows.length ? (
              <Rows
                rows={filteredRows}
                onAction={
                  moduleKey === 'assignments' && profile?.role === 'student'
                    ? (row) => setSubmittingFor(row)
                    : undefined
                }
                actionLabel="Déposer un rendu"
              />
            ) : (
              <Empty
                text={
                  search
                    ? 'Aucun document ne correspond à votre recherche.'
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

function Empty({ text, compact = false }: { text: string; compact?: boolean }) {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${compact ? 'px-6 py-8' : 'px-6 py-12'}`}>
      {!compact && <img src="/mascot/uni_wave.webp" alt="Uni" className="mb-3 h-20 w-20 object-contain opacity-90" />}
      <p className="text-sm font-semibold text-slate-700">Aucun résultat</p>
      <p className="mt-1 max-w-md text-xs text-slate-500">{text}</p>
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
    <div className="divide-y divide-slate-100">
      {rows.map((row) => {
        const fields = cleanFields(row)
        const title = row.title || row.name || row.courseName || row.code || row.subject || row.studentNumber || `Enregistrement ${row.id}`
        const status = typeof row.status === 'string' ? row.status : null
        return (
          <article key={row.id} className="px-5 py-4 transition-colors hover:bg-slate-50/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <h3 className="text-sm font-semibold text-slate-900">{String(title)}</h3>
                {status && (
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusPillClass(status)}`}>
                    {status}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {onAction && actionLabel && (
                  <button
                    type="button"
                    onClick={() => onAction(row)}
                    className="rounded-lg border border-teal-200 bg-teal-50/70 px-2.5 py-1 text-xs font-medium text-teal-800 hover:bg-teal-100"
                  >
                    {actionLabel}
                  </button>
                )}
                <span className="font-mono text-[10px] text-slate-400">{row.id}</span>
              </div>
            </div>
            {fields.length > 0 && (
              <div className="mt-2.5 grid gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
                {fields.map(([key, value]) => (
                  <p key={key} className="truncate text-xs text-slate-500">
                    <span className="font-medium text-slate-700">{human(key)} :</span> {displayValue(value)}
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
