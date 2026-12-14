export type CampusRecord = Record<string, unknown> & { id: string }
export type ValidationTone = 'success' | 'warning' | 'danger' | 'neutral'
export type ValidationAction = {
  id: string
  label: string
  tone: ValidationTone
  patch: Record<string, unknown>
  notifyTitle?: string
  notifyMessage?: string
}

export const ALLOWED_ADMIN_USER_UPDATE_KEYS = new Set([
  'displayName', 'firstName', 'lastName', 'phone', 'photoUrl', 'facultyId',
  'programId', 'level', 'studentNumber', 'role', 'status',
])

export function resolveCollectionForModule(moduleKey: string): string | null {
  const collections: Record<string, string> = {
    validations: 'users', users_all: 'users', students: 'users',
    enrollments: 'academic_enrollments', tuition: 'tuition_payments',
    grades: 'academic_grades', submissions: 'academic_submissions',
    courses: 'academic_courses', schedule: 'academic_schedules',
    assignments: 'academic_assignments', attendance: 'attendance_records',
    attendance_sessions: 'attendance_sessions', classrooms: 'classrooms',
    scholarships: 'scholarships', library: 'academic_library',
  }
  return collections[moduleKey] ?? null
}

export function sanitizeAdminUserPatch(patch: Record<string, unknown>): Record<string, unknown> {
  const safe: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(patch)) {
    if (!ALLOWED_ADMIN_USER_UPDATE_KEYS.has(key)) continue
    if (key === 'role') {
      const role = typeof value === 'string' ? value.trim() : value
      safe.role = role === 'delegate' || role === 'teacher' || role === 'admin' ? role : 'student'
    } else if (key === 'status') {
      const status = typeof value === 'string' ? value.trim() : value
      safe.status = status === 'active' || status === 'suspended' ? status : 'pending'
    } else if (typeof value === 'string') {
      safe[key] = value.trim()
    } else {
      safe[key] = value
    }
  }
  return safe
}

export function isPendingValidation(collectionName: string, row: CampusRecord): boolean {
  const status = typeof row.status === 'string' ? row.status.toLowerCase() : ''
  return ['pending', 'submitted', 'draft'].includes(status)
    || (['academic_courses', 'academic_schedules', 'academic_assignments'].includes(collectionName) && row.isPublished === false)
}

function statusOf(row: CampusRecord): string {
  return typeof row.status === 'string' ? row.status.toLowerCase() : ''
}

function makeAction(id: string, label: string, tone: ValidationTone, patch: Record<string, unknown>, notify = false): ValidationAction {
  return notify
    ? { id, label, tone, patch, notifyTitle: label, notifyMessage: `Votre dossier a été mis à jour : ${label.toLowerCase()}.` }
    : { id, label, tone, patch }
}

export function getAdminValidationActions(collectionName: string, row: CampusRecord, actorRole: string, actorUid: string): ValidationAction[] {
  const adminOnly = new Set(['users', 'academic_enrollments', 'tuition_payments', 'classrooms', 'scholarships', 'academic_library'])
  const teacherOrAdmin = new Set(['academic_courses', 'academic_schedules', 'academic_assignments', 'academic_grades', 'academic_submissions', 'attendance_records', 'attendance_sessions'])
  const attendanceOnly = new Set(['attendance_records', 'attendance_sessions'])
  if (actorRole === 'admin') {
    // admins can act on all explicitly supported collections
  } else if (actorRole === 'teacher') {
    if (!teacherOrAdmin.has(collectionName)) return []
  } else if (actorRole === 'delegate') {
    if (!attendanceOnly.has(collectionName)) return []
  } else return []
  if (adminOnly.has(collectionName) && actorRole !== 'admin') return []

  const current = statusOf(row)
  const choices: Array<[string, string, ValidationTone, Record<string, unknown>, boolean]> = []
  const add = (status: string, label: string, tone: ValidationTone, notify = false) => {
    if (current !== status) choices.push([status, label, tone, { status }, notify])
  }
  switch (collectionName) {
    case 'users': {
      if (String(row.uid || row.id) === actorUid) return []
      add('active', 'Activer', 'success', true)
      add('suspended', 'Suspendre', 'danger')
      break
    }
    case 'academic_enrollments':
      add('approved', 'Approuver', 'success', true); add('rejected', 'Rejeter', 'danger', true); add('pending', 'En attente', 'warning'); break
    case 'tuition_payments':
      add('paid', 'Valider paiement', 'success', true); add('overdue', 'En retard', 'warning'); add('rejected', 'Rejeter', 'danger', true); break
    case 'academic_grades':
      add('validated', 'Valider', 'success', true); add('published', 'Publier', 'success', true); add('draft', 'Brouillon', 'neutral'); break
    case 'academic_submissions':
      add('validated', 'Valider rendu', 'success', true); add('late', 'En retard', 'warning'); add('rejected', 'Rejeter', 'danger', true); break
    case 'academic_courses': case 'academic_schedules': case 'academic_assignments':
      if (row.isPublished === true) choices.push(['draft', 'Dépublier', 'warning', { isPublished: false, status: 'draft' }, false])
      else choices.push(['published', 'Publier', 'success', { isPublished: true, status: 'published' }, false])
      break
    case 'attendance_records':
      add('present', 'Présent', 'success'); add('late', 'En retard', 'warning'); add('absent', 'Absent', 'danger'); break
    case 'attendance_sessions':
      add('validated', 'Clôturer / Valider', 'success'); add('active', 'Réouvrir', 'warning'); break
    case 'classrooms':
      add('active', 'Activer', 'success'); add('suspended', 'Suspendre', 'danger'); break
    case 'scholarships': case 'academic_library':
      add('published', 'Publier', 'success'); add('active', 'Activer', 'success'); add('archived', 'Archiver', 'warning'); break
  }
  return choices.map(([id, label, tone, patch, notify]) => makeAction(id, label, tone, patch, notify))
}
