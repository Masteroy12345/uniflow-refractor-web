export type CampusRole = 'student' | 'delegate' | 'teacher' | 'admin'
export type StudentSignupInput = {
  email: string; firstName: string; lastName: string; universityId: string;
  facultyId: string; programId: string; level: string; studentNumber: string
}
export type StudentProfileDraft = StudentSignupInput & {
  uid: string; displayName: string; role: 'student'; status: 'active' | 'pending'
}
export type PendingStudentProfile = StudentProfileDraft
export type CampusQueryFilter = { field: string; op: '=='; value: string | boolean }
export type CampusQueryPlan = { collection: string; filters: CampusQueryFilter[] }
export type CampusProfileScope = {
  uid: string
  role: CampusRole
  universityId: string
  programId?: string
  level?: string
}

export function normalizeCampusRole(value: unknown): CampusRole {
  return value === 'delegate' || value === 'teacher' || value === 'admin' ? value : 'student'
}

export function isCampusStaffRole(role: CampusRole): boolean {
  return role === 'teacher' || role === 'delegate' || role === 'admin'
}

export function buildActiveStudentProfile(uid: string, input: StudentSignupInput): StudentProfileDraft {
  return {
    uid,
    email: input.email.trim(),
    displayName: `${input.firstName.trim()} ${input.lastName.trim()}`.trim(),
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    universityId: input.universityId.trim(),
    facultyId: input.facultyId.trim(),
    programId: input.programId.trim(),
    level: input.level.trim(),
    studentNumber: input.studentNumber.trim(),
    role: 'student',
    status: 'active',
  }
}

export const buildPendingStudentProfile = buildActiveStudentProfile

/**
 * Construit le plan de requête Firestore aligné avec `firestore.rules`.
 * Retourne `null` si le module est inconnu ou interdit pour le rôle courant.
 */
export function buildCampusQueryPlan(module: string, profile: CampusProfileScope): CampusQueryPlan | null {
  const staff = isCampusStaffRole(profile.role)
  const scopedAcademicFilters = (): CampusQueryFilter[] => {
    const filters: CampusQueryFilter[] = [{ field: 'universityId', op: '==', value: profile.universityId }]
    if (!staff) {
      if (profile.programId) filters.push({ field: 'programId', op: '==', value: profile.programId })
      if (profile.level) filters.push({ field: 'level', op: '==', value: profile.level })
      filters.push({ field: 'isPublished', op: '==', value: true })
    }
    return filters
  }

  switch (module) {
    case 'courses':
      return { collection: 'academic_courses', filters: scopedAcademicFilters() }
    case 'schedule':
      return { collection: 'academic_schedules', filters: scopedAcademicFilters() }
    case 'assignments':
      return { collection: 'academic_assignments', filters: scopedAcademicFilters() }
    case 'submissions':
      return {
        collection: 'academic_submissions',
        filters: [staff ? { field: 'universityId', op: '==', value: profile.universityId } : { field: 'studentUid', op: '==', value: profile.uid }],
      }
    case 'grades':
      return {
        collection: 'academic_grades',
        filters: [staff ? { field: 'universityId', op: '==', value: profile.universityId } : { field: 'studentUid', op: '==', value: profile.uid }],
      }
    case 'enrollments':
      return {
        collection: 'academic_enrollments',
        filters: [staff ? { field: 'universityId', op: '==', value: profile.universityId } : { field: 'studentUid', op: '==', value: profile.uid }],
      }
    case 'attendance':
      return {
        collection: 'attendance_records',
        filters: [staff ? { field: 'universityId', op: '==', value: profile.universityId } : { field: 'studentUid', op: '==', value: profile.uid }],
      }
    case 'attendance_sessions':
      return { collection: 'attendance_sessions', filters: [{ field: 'universityId', op: '==', value: profile.universityId }] }
    case 'classrooms':
      return { collection: 'classrooms', filters: [{ field: 'universityId', op: '==', value: profile.universityId }] }
    case 'library':
      return {
        collection: 'academic_library',
        filters: [
          { field: 'universityId', op: '==', value: profile.universityId },
          { field: 'isPublished', op: '==', value: true },
        ],
      }
    case 'notifications':
      return { collection: 'notifications', filters: [{ field: 'recipientUid', op: '==', value: profile.uid }] }
    case 'tuition':
      if (profile.role === 'admin') {
        return { collection: 'tuition_payments', filters: [{ field: 'universityId', op: '==', value: profile.universityId }] }
      }
      if (profile.role === 'student') {
        return { collection: 'tuition_payments', filters: [{ field: 'studentUid', op: '==', value: profile.uid }] }
      }
      return null
    case 'scholarships':
      return {
        collection: 'scholarships',
        filters: [
          { field: 'universityId', op: '==', value: profile.universityId },
          { field: 'isPublished', op: '==', value: true },
        ],
      }
    case 'students':
      if (profile.role !== 'admin') return null
      return {
        collection: 'users',
        filters: [
          { field: 'universityId', op: '==', value: profile.universityId },
          { field: 'role', op: '==', value: 'student' },
        ],
      }
    case 'users_all':
      if (profile.role !== 'admin') return null
      return { collection: 'users', filters: [{ field: 'universityId', op: '==', value: profile.universityId }] }
    default:
      return null
  }
}

export function dashboardModulesForRole(role: CampusRole): string[] {
  const base = ['courses', 'schedule', 'assignments', 'grades', 'attendance', 'enrollments', 'scholarships', 'notifications']
  if (role === 'student' || role === 'admin') base.push('tuition')
  if (role === 'admin') base.push('submissions', 'users_all')
  return base
}
