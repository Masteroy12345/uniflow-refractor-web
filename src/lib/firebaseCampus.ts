import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  confirmPasswordReset,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
  type QueryConstraint,
} from 'firebase/firestore'
import { getFirebaseWebServices } from './firebaseWeb'
import {
  buildActiveStudentProfile,
  buildCampusQueryPlan,
  dashboardModulesForRole,
  normalizeCampusRole,
  type CampusRole,
  type StudentSignupInput,
} from './firebaseCampusModel'
import { sanitizeAdminUserPatch } from './adminValidationModel'

export type { CampusRole } from './firebaseCampusModel'
export type CampusProfile = {
  uid: string
  email: string
  displayName: string
  firstName: string
  lastName: string
  role: CampusRole
  status: 'pending' | 'active' | 'suspended'
  universityId: string
  facultyId: string
  programId: string
  level: string
  studentNumber: string
  photoUrl?: string
  phone?: string
  [key: string]: unknown
}
export type CampusRow = DocumentData & { id: string }

export function toCampusProfile(uid: string, raw: DocumentData, email = ''): CampusProfile {
  return {
    ...raw,
    uid,
    email: String(raw.email || email),
    displayName: String(raw.displayName || [raw.firstName, raw.lastName].filter(Boolean).join(' ') || email),
    firstName: String(raw.firstName || ''),
    lastName: String(raw.lastName || ''),
    role: normalizeCampusRole(raw.role),
    status: raw.status === 'active' || raw.status === 'suspended' ? raw.status : 'pending',
    universityId: String(raw.universityId || ''),
    facultyId: String(raw.facultyId || ''),
    programId: String(raw.programId || ''),
    level: String(raw.level || ''),
    studentNumber: String(raw.studentNumber || ''),
  }
}

export function watchCampusAuth(callback: (user: User | null) => void, onError: (error: Error) => void) {
  const { auth } = getFirebaseWebServices()
  return onAuthStateChanged(auth, callback, (error) => onError(error))
}

export async function readCampusProfile(user: User): Promise<CampusProfile | null> {
  const { firestore } = getFirebaseWebServices()
  const snapshot = await getDoc(doc(firestore, 'users', user.uid))
  return snapshot.exists() ? toCampusProfile(user.uid, snapshot.data(), user.email || '') : null
}

export async function loginCampus(email: string, password: string) {
  const { auth } = getFirebaseWebServices()
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password)
  const profile = await readCampusProfile(credential.user)
  if (!profile) throw new Error('Votre compte Firebase ne possède pas de profil campus users/{uid}. Contactez l’administration; aucun rôle n’a été attribué automatiquement.')
  return { user: credential.user, profile }
}

/**
 * Authentification directe via Google OAuth (Firebase Auth Popup).
 * Si le compte Google n'a pas encore de document campus `users/{uid}`,
 * retourne `profile: null` afin que l'utilisateur complète son profil universitaire.
 */
export async function loginWithGoogleCampus(): Promise<{ user: User; profile: CampusProfile | null }> {
  const { auth } = getFirebaseWebServices()
  const provider = new GoogleAuthProvider()
  provider.setCustomParameters({ prompt: 'select_account' })
  const credential = await signInWithPopup(auth, provider)
  const profile = await readCampusProfile(credential.user)
  return { user: credential.user, profile }
}

/**
 * Enregistre et active immédiatement le profil étudiant (`status: active`, `role: student`)
 * après une authentification directe Google lorsque `users/{uid}` n'existe pas encore.
 */
export async function completeGoogleCampusProfile(input: {
  firstName: string
  lastName: string
  universityId: string
  facultyId: string
  programId: string
  level: string
  studentNumber: string
  phone?: string
}): Promise<{ user: User; profile: CampusProfile }> {
  const { auth, firestore } = getFirebaseWebServices()
  const currentUser = auth.currentUser
  if (!currentUser) {
    throw new Error('Session Google expirée. Reconnectez-vous avec Google pour finaliser votre profil.')
  }
  const email = currentUser.email || ''
  const profile = buildActiveStudentProfile(currentUser.uid, { ...input, email })
  const fullProfile: CampusProfile = {
    ...profile,
    phone: (input.phone || '').trim(),
    photoUrl: currentUser.photoURL || '',
  }
  await updateProfile(currentUser, { displayName: fullProfile.displayName }).catch(() => undefined)
  await setDoc(doc(firestore, 'users', currentUser.uid), {
    ...fullProfile,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return { user: currentUser, profile: fullProfile }
}

export async function registerCampus(input: {
  email: string; password: string; firstName: string; lastName: string; universityId: string;
  facultyId: string; programId: string; level: string; studentNumber: string
}) {
  const { auth, firestore } = getFirebaseWebServices()
  const credential = await createUserWithEmailAndPassword(auth, input.email.trim(), input.password)
  try {
    const profile = buildActiveStudentProfile(credential.user.uid, { ...input, email: credential.user.email || input.email })
    await updateProfile(credential.user, { displayName: profile.displayName })
    await setDoc(doc(firestore, 'users', credential.user.uid), {
      ...profile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return { user: credential.user, profile }
  } catch (error) {
    // Do not claim success if Auth was created but the required campus profile failed.
    throw new Error(`Compte Auth créé, mais le profil campus n’a pas pu être enregistré. Réessayez après vérification des règles Firestore; ${error instanceof Error ? error.message : 'erreur inconnue'}`)
  }
}

export async function logoutCampus() {
  const { auth } = getFirebaseWebServices()
  await signOut(auth)
}

export async function requestCampusPasswordReset(email: string) {
  const { auth } = getFirebaseWebServices()
  await sendPasswordResetEmail(auth, email.trim())
}

export async function completeCampusPasswordReset(code: string, newPassword: string) {
  const { auth } = getFirebaseWebServices()
  await confirmPasswordReset(auth, code, newPassword)
}

export async function listCampusRows(collectionName: string, profile: CampusProfile, constraints: QueryConstraint[] = []): Promise<CampusRow[]> {
  const { firestore } = getFirebaseWebServices()
  const pageLimit =
    collectionName === 'users'
      ? 500
      : ['academic_enrollments', 'academic_submissions', 'academic_grades', 'tuition_payments'].includes(collectionName)
        ? 300
        : collectionName === 'academic_schedules' || collectionName === 'academic_courses'
      ? 2500
      : collectionName === 'classrooms'
        ? 250
        : 100
  const snapshot = await getDocs(query(collection(firestore, collectionName), ...constraints, limit(pageLimit)))
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
}

export async function applyAdminValidation(
  profile: CampusProfile,
  collectionName: string,
  docId: string,
  patch: Record<string, unknown>,
  notify?: { recipientUid?: string; title: string; message: string },
): Promise<void> {
  const { firestore } = getFirebaseWebServices()
  const safePatch = collectionName === 'users' ? sanitizeAdminUserPatch(patch) : { ...patch }
  if (collectionName === 'scholarships' || collectionName === 'academic_library') {
    if (safePatch.isPublished === false) delete safePatch.isPublished
  }
  if (Object.keys(safePatch).length === 0) throw new Error('Aucune modification autorisée à appliquer.')
  await updateDoc(doc(firestore, collectionName, docId), { ...safePatch, updatedAt: serverTimestamp() })
  if (typeof notify?.recipientUid === 'string' && notify.recipientUid.trim()) {
    await setDoc(doc(collection(firestore, 'notifications')), {
      recipientUid: notify.recipientUid,
      universityId: profile.universityId,
      title: notify.title,
      description: notify.message,
      message: notify.message,
      type: 'validation',
      status: 'unread',
      createdBy: profile.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }).catch(() => undefined)
  }
}

export type AdminHubSectionKey = 'users_all' | 'enrollments' | 'tuition' | 'submissions' | 'grades' | 'courses' | 'schedule' | 'assignments' | 'attendance' | 'attendance_sessions' | 'classrooms' | 'scholarships'

export async function loadAdminValidationHub(profile: CampusProfile): Promise<Record<AdminHubSectionKey, CampusRow[]>> {
  const modules: AdminHubSectionKey[] = ['users_all', 'enrollments', 'tuition', 'submissions', 'grades', 'courses', 'schedule', 'assignments', 'attendance', 'attendance_sessions', 'classrooms', 'scholarships']
  const results = await Promise.allSettled(modules.map((module) => loadCampusModule(module, profile)))
  const data = {} as Record<AdminHubSectionKey, CampusRow[]>
  let successCount = 0
  let firstError: unknown
  results.forEach((result, index) => {
    const module = modules[index]
    if (result.status === 'fulfilled') {
      data[module] = result.value
      successCount += 1
    } else {
      data[module] = []
      firstError ??= result.reason
    }
  })
  if (successCount === 0 && firstError) throw firstError
  return data
}

export async function loadCampusModule(module: string, profile: CampusProfile): Promise<CampusRow[]> {
  const plan = buildCampusQueryPlan(module, profile)
  if (!plan) {
    if (module === 'students') {
      throw new Error('L’annuaire étudiant est réservé aux administrateurs par les règles Firestore actuelles; aucun profil privé n’a été exposé.')
    }
    if (module === 'tuition') {
      throw new Error('Les dossiers de frais de scolarité sont réservés aux étudiants concernés et aux administrateurs.')
    }
    return []
  }
  const constraints = plan.filters.map((f) => where(f.field, f.op, f.value))
  return listCampusRows(plan.collection, profile, constraints)
}

export async function createCourseEnrollment(profile: CampusProfile, course: CampusRow) {
  const { firestore } = getFirebaseWebServices()
  const ref = doc(collection(firestore, 'academic_enrollments'))
  await setDoc(ref, {
    studentUid: profile.uid,
    courseId: course.id,
    universityId: profile.universityId,
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function createAssignmentSubmission(profile: CampusProfile, assignment: CampusRow, text: string, fileUrl = '') {
  const { firestore } = getFirebaseWebServices()
  const ref = doc(collection(firestore, 'academic_submissions'))
  await setDoc(ref, {
    studentUid: profile.uid,
    assignmentId: assignment.id,
    courseId: String(assignment.courseId || ''),
    universityId: profile.universityId,
    text: text.trim(),
    fileUrl: fileUrl.trim(),
    submittedAt: serverTimestamp(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function updateCampusProfile(
  uid: string,
  patch: Partial<Pick<CampusProfile, 'displayName' | 'firstName' | 'lastName' | 'phone' | 'photoUrl'>>,
) {
  const { firestore } = getFirebaseWebServices()
  const allowed: Record<string, unknown> = { updatedAt: serverTimestamp() }
  if (patch.displayName !== undefined) allowed.displayName = patch.displayName.trim()
  if (patch.firstName !== undefined) allowed.firstName = patch.firstName.trim()
  if (patch.lastName !== undefined) allowed.lastName = patch.lastName.trim()
  if (patch.phone !== undefined) allowed.phone = patch.phone.trim()
  if (patch.photoUrl !== undefined) allowed.photoUrl = patch.photoUrl.trim()
  await updateDoc(doc(firestore, 'users', uid), allowed)
}

export async function loadDashboard(profile: CampusProfile) {
  const modules = dashboardModulesForRole(profile.role)
  const results = await Promise.allSettled(modules.map(async (key) => [key, await loadCampusModule(key, profile)] as const))
  const data: Record<string, CampusRow[]> = {}
  let firstError: unknown = null
  let successCount = 0
  for (const res of results) {
    if (res.status === 'fulfilled') {
      const [key, rows] = res.value
      data[key] = rows
      successCount += 1
    } else if (!firstError) {
      firstError = res.reason
    }
  }
  if (successCount === 0 && firstError) throw firstError
  return data
}
