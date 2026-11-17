import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  confirmPasswordReset,
  signInWithEmailAndPassword,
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
  where,
  type DocumentData,
  type QueryConstraint,
} from 'firebase/firestore'
import { getFirebaseWebServices } from './firebaseWeb'
import { buildPendingStudentProfile, normalizeCampusRole, type CampusRole, type StudentSignupInput } from './firebaseCampusModel'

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

export async function registerCampus(input: {
  email: string; password: string; firstName: string; lastName: string; universityId: string;
  facultyId: string; programId: string; level: string; studentNumber: string
}) {
  const { auth, firestore } = getFirebaseWebServices()
  const credential = await createUserWithEmailAndPassword(auth, input.email.trim(), input.password)
  try {
    const profile = buildPendingStudentProfile(credential.user.uid, { ...input, email: credential.user.email || input.email })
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
  const snapshot = await getDocs(query(collection(firestore, collectionName), ...constraints, limit(100)))
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
}

function campusConstraints(profile: CampusProfile, published = true): QueryConstraint[] {
  const constraints: QueryConstraint[] = [where('universityId', '==', profile.universityId)]
  if (profile.programId) constraints.push(where('programId', '==', profile.programId))
  if (profile.level) constraints.push(where('level', '==', profile.level))
  if (published) constraints.push(where('isPublished', '==', true))
  return constraints
}

export async function loadCampusModule(module: string, profile: CampusProfile): Promise<CampusRow[]> {
  switch (module) {
    case 'courses':
      return listCampusRows('academic_courses', profile, campusConstraints(profile))
    case 'schedule':
      return listCampusRows('academic_schedules', profile, campusConstraints(profile, true))
    case 'assignments':
      return listCampusRows('academic_assignments', profile, campusConstraints(profile))
    case 'grades':
      return listCampusRows('academic_grades', profile, [where('studentUid', '==', profile.uid)])
    case 'enrollments':
      return listCampusRows('academic_enrollments', profile, [where('studentUid', '==', profile.uid)])
    case 'attendance':
      return listCampusRows('attendance_records', profile, [where('studentUid', '==', profile.uid)])
    case 'tuition':
      return listCampusRows('tuition_payments', profile, [where('studentUid', '==', profile.uid)])
    case 'scholarships':
      return listCampusRows('scholarships', profile, [where('universityId', '==', profile.universityId), where('isPublished', '==', true)])
    case 'students':
      if (profile.role !== 'admin') throw new Error('L’annuaire étudiant est réservé aux administrateurs par les règles Firestore actuelles; aucun profil privé n’a été exposé.')
      return listCampusRows('users', profile, [where('universityId', '==', profile.universityId), where('role', '==', 'student')])
    default:
      return []
  }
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

export async function loadDashboard(profile: CampusProfile) {
  const modules = ['courses', 'schedule', 'assignments', 'grades', 'attendance', 'tuition', 'scholarships']
  const entries = await Promise.all(modules.map(async (key) => [key, await loadCampusModule(key, profile)] as const))
  return Object.fromEntries(entries) as Record<string, CampusRow[]>
}
