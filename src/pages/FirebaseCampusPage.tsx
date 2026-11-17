import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowClockwise, BookOpenText, CalendarBlank, GraduationCap, ClipboardText, CurrencyCircleDollar, UsersThree, WarningCircle } from '@phosphor-icons/react'
import { useUserRole } from '../utils/userRole'
import { createCourseEnrollment, loadCampusModule, loadDashboard, type CampusProfile, type CampusRow } from '../lib/firebaseCampus'

const configFields = ['VITE_FIREBASE_API_KEY', 'VITE_FIREBASE_APP_ID', 'VITE_FIREBASE_AUTH_DOMAIN', 'VITE_FIREBASE_PROJECT_ID', 'VITE_FIREBASE_STORAGE_BUCKET', 'VITE_FIREBASE_MESSAGING_SENDER_ID']
const definitions: Record<string, { title: string; description: string; icon: typeof BookOpenText; module?: string }> = {
  dashboard: { title: 'Vue d’ensemble', description: 'Votre situation académique, à partir des données Firestore de votre campus.', icon: GraduationCap },
  courses: { title: 'Cours et unités d’enseignement', description: 'Cours publiés correspondant à votre programme et à votre niveau.', icon: BookOpenText, module: 'courses' },
  schedule: { title: 'Emploi du temps', description: 'Séances publiées par votre établissement.', icon: CalendarBlank, module: 'schedule' },
  enrollments: { title: 'Inscriptions pédagogiques', description: 'Vos demandes et inscriptions enregistrées dans Firestore.', icon: ClipboardText, module: 'enrollments' },
  assignments: { title: 'Devoirs', description: 'Devoirs publiés pour votre programme.', icon: ClipboardText, module: 'assignments' },
  grades: { title: 'Notes et résultats', description: 'Résultats académiques rattachés à votre compte.', icon: GraduationCap, module: 'grades' },
  attendance: { title: 'Présences', description: 'Relevés de présence enregistrés pour votre compte.', icon: CalendarBlank, module: 'attendance' },
  students: { title: 'Annuaire étudiant', description: 'Annuaire universitaire. La lecture est conditionnée par les règles Firestore.', icon: UsersThree, module: 'students' },
  tuition: { title: 'Frais de scolarité', description: 'Historique des paiements institutionnels associés à votre profil.', icon: CurrencyCircleDollar, module: 'tuition' },
  scholarships: { title: 'Bourses', description: 'Dispositifs de bourse publiés par votre université.', icon: CurrencyCircleDollar, module: 'scholarships' },
  profile: { title: 'Mon profil campus', description: 'Identité et rattachement issus de users/{uid}.', icon: UsersThree },
}
const aliases: Record<string, string> = {
  '/app': 'dashboard', '/app/accueil-compact': 'dashboard', '/app/cours': 'courses', '/app/emploi-du-temps': 'schedule',
  '/app/inscriptions': 'enrollments', '/app/devoirs': 'assignments', '/app/notes': 'grades', '/app/presences': 'attendance',
  '/app/etudiants': 'students', '/app/paiements': 'tuition', '/app/bourses': 'scholarships', '/app/profil': 'profile',
}
function profileFor(user: NonNullable<ReturnType<typeof useUserRole>['authUser']>): CampusProfile {
  const [firstName = '', ...rest] = (user.firstName || user.fullName || '').split(/\s+/)
  return {
    uid: user.id, email: user.email, displayName: user.fullName || user.email, firstName, lastName: rest.join(' '),
    role: user.role === 'admin' || user.role === 'teacher' || user.role === 'delegate' ? user.role : 'student',
    status: user.status === 'active' ? 'active' : user.status === 'suspended' ? 'suspended' : 'pending',
    universityId: user.universityCode || user.university || '', facultyId: user.faculty || '', programId: user.program || '',
    level: user.level || '', studentNumber: user.student?.matricule || '',
  }
}
const human = (key: string) => key.replace(/([A-Z])/g, ' $1').replace(/[_-]/g, ' ').replace(/^./, (letter) => letter.toUpperCase())
function displayValue(value: unknown): string {
  if (value == null || value === '') return '—'
  if (typeof value === 'object' && value && 'toDate' in value && typeof (value as { toDate?: unknown }).toDate === 'function') return (value as { toDate: () => Date }).toDate().toLocaleString('fr-FR')
  if (typeof value === 'object') return JSON.stringify(value)
  if (typeof value === 'boolean') return value ? 'Oui' : 'Non'
  return String(value)
}
function cleanFields(row: CampusRow) {
  const ignored = new Set(['id', 'uid', 'studentUid', 'universityId', 'programId', 'facultyId', 'photoUrl', 'fileUrl', 'createdAt', 'updatedAt', 'submittedAt'])
  return Object.entries(row).filter(([key, value]) => !ignored.has(key) && value !== undefined && value !== null && typeof value !== 'object').slice(0, 5)
}
export default function FirebaseCampusPage() {
  const { pathname } = useLocation()
  const { authUser } = useUserRole()
  const moduleKey = aliases[pathname] || (pathname.startsWith('/app/cours/') ? 'courses' : 'dashboard')
  const definition = definitions[moduleKey] || definitions.dashboard
  const Icon = definition.icon
  const [rows, setRows] = useState<CampusRow[]>([])
  const [dashboard, setDashboard] = useState<Record<string, CampusRow[]> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [availableCourses, setAvailableCourses] = useState<CampusRow[]>([])
  const profile = useMemo(() => authUser ? profileFor(authUser) : null, [authUser])
  const refresh = useCallback(async () => {
    if (!profile) return
    setLoading(true); setError(''); setNotice('')
    try {
      if (moduleKey === 'dashboard') setDashboard(await loadDashboard(profile))
      else if (moduleKey === 'profile') setRows([])
      else setRows(await loadCampusModule(definition.module || '', profile))
      if (moduleKey === 'enrollments') setAvailableCourses(await loadCampusModule('courses', profile))
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'La lecture Firestore a échoué.') }
    finally { setLoading(false) }
  }, [profile, moduleKey, definition.module])
  useEffect(() => { void refresh() }, [refresh])
  if (!authUser) return <div className="rounded-2xl border border-red-200 bg-white p-6"><h1 className="text-lg font-bold text-red-800">Session indisponible</h1><p className="mt-2 text-sm text-slate-600">Reconnectez-vous avec Firebase Authentication.</p></div>
  if (authUser.status === 'profile-missing' || authUser.status === 'profile-error') return <section className="mx-auto max-w-2xl rounded-2xl border border-amber-300 bg-white p-6 shadow-sm"><div className="flex gap-3"><WarningCircle size={26} className="text-amber-600"/><div><h1 className="text-lg font-bold">Profil campus introuvable</h1><p className="mt-2 text-sm leading-relaxed text-slate-600">Le compte Auth est connecté, mais la lecture de <code>users/{authUser.id}</code> n’a pas abouti. Vérifiez l’existence du profil et les règles Firestore avant de poursuivre.</p>{authUser.profileError && <pre className="mt-3 overflow-auto rounded-lg bg-slate-100 p-3 text-xs">{authUser.profileError}</pre>}</div></div></section>
  if (authUser.status === 'suspended') return <section className="rounded-2xl border border-red-200 bg-white p-6"><h1 className="font-bold text-red-800">Accès suspendu</h1><p className="mt-2 text-sm text-slate-600">Contactez l’administration de votre université.</p></section>
  if (authUser.status === 'pending') return <section className="mx-auto max-w-2xl rounded-2xl border border-blue-200 bg-white p-7 shadow-sm"><span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">Validation institutionnelle requise</span><h1 className="mt-4 text-2xl font-bold text-[#1E3A8A]">Votre demande est enregistrée</h1><p className="mt-3 leading-relaxed text-slate-600">Votre profil étudiant est enregistré dans Firestore avec le statut <code>pending</code>. Les modules académiques resteront indisponibles jusqu’à validation par une personne habilitée de votre université.</p><div className="mt-5 grid gap-2 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2"><span>Université : <b>{authUser.university || '—'}</b></span><span>Faculté : <b>{authUser.faculty || '—'}</b></span><span>Programme : <b>{authUser.program || '—'}</b></span><span>Niveau : <b>{authUser.level || '—'}</b></span></div></section>
  const onEnroll = async (course: CampusRow) => {
    if (!profile) return
    try { await createCourseEnrollment(profile, course); setNotice('Votre demande d’inscription a été enregistrée dans Firestore.'); await refresh() }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Demande d’inscription refusée par Firestore.') }
  }
  const dashboardMetrics: Array<[string, CampusRow[] | undefined]> = [
    ['Cours', dashboard?.courses], ['Séances', dashboard?.schedule], ['Devoirs', dashboard?.assignments], ['Notes', dashboard?.grades],
    ['Présences', dashboard?.attendance], ['Inscriptions', dashboard?.enrollments], ['Paiements', dashboard?.tuition], ['Bourses publiées', dashboard?.scholarships],
  ]
  return <div className="space-y-6">
    <header className="flex flex-wrap items-start justify-between gap-4"><div className="flex items-start gap-3"><span className="rounded-xl bg-[#1E3A8A] p-3 text-white"><Icon size={23}/></span><div><p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">Campus universitaire · données Firebase</p><h1 className="mt-1 text-2xl font-bold text-slate-950">{definition.title}</h1><p className="mt-1 max-w-2xl text-sm text-slate-600">{definition.description}</p></div></div><button onClick={() => void refresh()} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"><ArrowClockwise className={loading ? 'animate-spin' : ''} size={17}/>Actualiser</button></header>
    {notice && <div role="status" className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-sm text-teal-900">{notice}</div>}
    {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"><b>La requête Firestore a échoué.</b><p className="mt-1">{error}</p></div>}
    {moduleKey === 'profile' && profile && <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2">{Object.entries({ Nom: profile.displayName, Email: profile.email, Rôle: profile.role, Statut: profile.status, Université: profile.universityId, Faculté: profile.facultyId, Programme: profile.programId, Niveau: profile.level, Matricule: profile.studentNumber }).map(([key, value]) => <div key={key} className="border-b border-slate-100 py-2"><p className="text-xs text-slate-500">{key}</p><p className="mt-1 text-sm font-semibold">{value || '—'}</p></div>)}</div>}
    {moduleKey === 'dashboard' && !error && <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{dashboardMetrics.map(([label, values]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-xs font-medium text-slate-500">{label}</p><p className="mt-2 text-2xl font-bold text-[#1E3A8A]">{loading ? '…' : values?.length ?? 0}</p><p className="mt-1 text-xs text-slate-500">documents lus dans Firestore</p></div>)}</div>
      <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="font-bold">Prochaines séances</h2>{loading ? <p className="py-5 text-sm text-slate-500">Chargement Firestore…</p> : dashboard?.schedule?.length ? <Rows rows={dashboard.schedule.slice(0, 5)}/> : <Empty text="Aucune séance publiée pour votre cursus."/>}</section>
    </>}
    {moduleKey !== 'dashboard' && moduleKey !== 'profile' && <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">{moduleKey === 'enrollments' && profile?.role === 'student' && availableCourses.length > 0 && <div className="border-b border-slate-200 bg-slate-50 p-4"><h2 className="text-sm font-bold">Demander une inscription à un cours publié</h2><div className="mt-3 flex flex-wrap gap-2">{availableCourses.map((course) => <button key={course.id} onClick={() => void onEnroll(course)} className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-[#1E3A8A] hover:bg-blue-50">{String(course.code || course.title || course.name || course.id)} · Demander</button>)}</div></div>}
      {loading ? <p className="p-6 text-sm text-slate-500">Chargement des documents Firestore…</p> : error ? null : rows.length ? <Rows rows={rows}/> : <Empty text={`Aucun document Firestore n’est disponible pour ${definition.title.toLowerCase()}. Les données ne sont pas préremplies ni simulées.`}/>}
    </section>}
    <p className="text-xs text-slate-500">Source : Cloud Firestore · université {profile?.universityId || 'non renseignée'} · affichage limité aux résultats autorisés par les règles.</p>
  </div>
}
function Empty({ text }: { text: string }) { return <div className="p-8 text-center"><p className="text-sm font-semibold text-slate-700">Aucun résultat</p><p className="mt-1 text-sm text-slate-500">{text}</p></div> }
function Rows({ rows }: { rows: CampusRow[] }) {
  return <div className="divide-y divide-slate-100">{rows.map((row) => {
    const fields = cleanFields(row)
    const title = row.title || row.name || row.courseName || row.code || row.subject || row.studentNumber || `Enregistrement ${row.id}`
    return <article key={row.id} className="p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-semibold text-slate-900">{String(title)}</h3><span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-mono text-slate-500">{row.id}</span></div><div className="mt-3 grid gap-x-5 gap-y-2 sm:grid-cols-2 xl:grid-cols-3">{fields.map(([key, value]) => <p key={key} className="truncate text-xs text-slate-600"><span className="font-semibold text-slate-700">{human(key)} :</span> {displayValue(value)}</p>)}</div></article>
  })}</div>
}
