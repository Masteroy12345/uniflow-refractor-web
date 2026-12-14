import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import {
  completeGoogleCampusProfile,
  loginCampus,
  loginWithGoogleCampus,
  logoutCampus,
  registerCampus,
  type CampusProfile,
} from '@/lib/firebaseCampus'
import { clearTokens, setAccountType, type BackendUser } from '@/lib/api'
import type { UniFlowUser } from '@/lib/appwrite'
import { useUserRole, type Role } from '@/utils/userRole'
import { clearPersistedQueries } from '@/lib/offline/queryPersistence'

export interface LoginPayload { email: string; password: string; accountType?: 'UNIVERSITY' }
export interface RegisterPayload {
  email: string; password: string; firstName: string; lastName: string; role?: string
  accountType?: 'UNIVERSITY'; countryCode?: string; matricule?: string; studentNumber?: string
  levelId?: string; specialtyId?: string; university?: string; faculty?: string; program?: string; level?: string
  universityId?: string; facultyId?: string; programId?: string
}
export interface CompleteGoogleProfilePayload {
  firstName: string
  lastName: string
  universityId: string
  facultyId: string
  programId: string
  level: string
  studentNumber: string
  phone?: string
}

function roleOf(raw: string): Role {
  return raw === 'teacher' || raw === 'delegate' || raw === 'admin' ? raw : 'student'
}
function backend(profile: CampusProfile): BackendUser {
  return {
    id: profile.uid, email: profile.email, role: profile.role, fullName: profile.displayName,
    firstName: profile.firstName, lastName: profile.lastName, accountType: 'UNIVERSITY', accountCategory: 'UNIVERSITY',
    university: profile.universityId, universityCode: profile.universityId, faculty: profile.facultyId,
    program: profile.programId, level: profile.level, status: profile.status, phone: profile.phone, photoUrl: profile.photoUrl,
    student: { firstName: profile.firstName, lastName: profile.lastName, matricule: profile.studentNumber, level: profile.level, specialty: profile.programId },
  }
}

export function useAuth() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { setCurrentRole, setAuthUser } = useUserRole()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = useCallback(async (payload: LoginPayload) => {
    setLoading(true); setError(null)
    try {
      const result = await loginCampus(payload.email, payload.password)
      const user = backend(result.profile)
      setAccountType('UNIVERSITY'); setAuthUser(user); setCurrentRole(roleOf(user.role))
      window.dispatchEvent(new CustomEvent('uniflow:session-restored'))
      navigate(user.status === 'pending' ? '/app' : user.role === 'admin' ? '/admin' : '/app', { replace: true })
      return { user: { id: user.id, email: user.email, name: user.fullName || user.email, role: user.role.toUpperCase(), accountType: 'UNIVERSITY' as const, isSuperAdmin: false } }
    } catch (err) {
      const message = firebaseError(err)
      setError(message); throw new Error(message)
    } finally { setLoading(false) }
  }, [navigate, setAuthUser, setCurrentRole])

  const loginWithGoogle = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const result = await loginWithGoogleCampus()
      setAccountType('UNIVERSITY')
      if (result.profile) {
        const user = backend(result.profile)
        setAuthUser(user); setCurrentRole(roleOf(user.role))
        window.dispatchEvent(new CustomEvent('uniflow:session-restored'))
        navigate(user.status === 'pending' ? '/app' : user.role === 'admin' ? '/admin' : '/app', { replace: true })
        return { needsProfile: false, user }
      }
      const rawName = (result.user.displayName || '').trim()
      const [firstName = '', ...rest] = rawName ? rawName.split(/\s+/) : []
      const pendingOnboarding: BackendUser = {
        id: result.user.uid,
        email: result.user.email || '',
        role: 'student',
        fullName: rawName || 'Profil campus à compléter',
        firstName,
        lastName: rest.join(' '),
        photoUrl: result.user.photoURL || undefined,
        accountType: 'UNIVERSITY',
        status: 'profile-missing',
      }
      setAuthUser(pendingOnboarding); setCurrentRole('student')
      navigate('/app', { replace: true })
      return { needsProfile: true, user: pendingOnboarding }
    } catch (err) {
      const message = firebaseError(err)
      setError(message); throw new Error(message)
    } finally { setLoading(false) }
  }, [navigate, setAuthUser, setCurrentRole])

  const completeProfile = useCallback(async (payload: CompleteGoogleProfilePayload) => {
    setLoading(true); setError(null)
    try {
      const result = await completeGoogleCampusProfile(payload)
      const user = backend(result.profile)
      setAccountType('UNIVERSITY'); setAuthUser(user); setCurrentRole('student')
      window.dispatchEvent(new CustomEvent('uniflow:session-restored'))
      return user
    } catch (err) {
      const message = firebaseError(err)
      setError(message); throw new Error(message)
    } finally { setLoading(false) }
  }, [setAuthUser, setCurrentRole])

  const register = useCallback(async (payload: RegisterPayload) => {
    setLoading(true); setError(null)
    try {
      if ((payload.password || '').length < 8) throw new Error('Le mot de passe doit comporter au moins 8 caractères.')
      const result = await registerCampus({
        email: payload.email, password: payload.password, firstName: payload.firstName, lastName: payload.lastName,
        universityId: payload.universityId || payload.university || '', facultyId: payload.facultyId || payload.faculty || '',
        programId: payload.programId || payload.program || '', level: payload.level || payload.levelId || '',
        studentNumber: payload.studentNumber || payload.matricule || '',
      })
      const user = backend(result.profile)
      setAccountType('UNIVERSITY'); setAuthUser(user); setCurrentRole('student')
      window.dispatchEvent(new CustomEvent('uniflow:session-restored'))
      navigate('/app', { replace: true })
      return { user: { id: user.id, email: user.email, name: user.fullName || user.email, role: 'STUDENT', accountType: 'UNIVERSITY' as const, isSuperAdmin: false } }
    } catch (err) {
      const message = firebaseError(err); setError(message); throw new Error(message)
    } finally { setLoading(false) }
  }, [navigate, setAuthUser, setCurrentRole])

  const logout = useCallback(async () => {
    setLoading(true)
    try { await logoutCampus() } finally {
      clearTokens(); setAuthUser(null); setCurrentRole('student'); queryClient.clear()
      await clearPersistedQueries(queryClient)
      window.dispatchEvent(new CustomEvent('uniflow:logged-out', { detail: { reason: 'user' } }))
      navigate('/login', { replace: true }); setLoading(false)
    }
  }, [navigate, queryClient, setAuthUser, setCurrentRole])

  const deleteAccount = useCallback(async () => { throw new Error('La suppression de compte campus doit être réalisée par l’administration; aucun effacement partiel n’a été effectué.') }, [])
  const getCurrentUser = useCallback((): UniFlowUser | null => null, [])
  const isAuthenticated = useCallback(() => Boolean(typeof window !== 'undefined' && localStorage.getItem('uniflow_account_type') === 'UNIVERSITY'), [])
  return { login, loginWithGoogle, completeProfile, register, logout, deleteAccount, getCurrentUser, isAuthenticated, loading, error, setError }
}

function firebaseError(error: unknown): string {
  const code = (error as { code?: string })?.code
  const messages: Record<string, string> = {
    'auth/invalid-credential': 'Adresse email ou mot de passe incorrect.',
    'auth/user-not-found': 'Aucun compte ne correspond à cette adresse.',
    'auth/wrong-password': 'Adresse email ou mot de passe incorrect.',
    'auth/email-already-in-use': 'Cette adresse email possède déjà un compte.',
    'auth/weak-password': 'Choisissez un mot de passe d’au moins 8 caractères.',
    'auth/invalid-email': 'Adresse email invalide.',
    'auth/too-many-requests': 'Trop de tentatives. Attendez quelques minutes puis réessayez.',
    'auth/popup-closed-by-user': 'La fenêtre de connexion Google a été fermée avant la fin.',
    'auth/cancelled-popup-request': 'Une autre fenêtre de connexion Google est déjà ouverte.',
    'auth/popup-blocked': 'Le navigateur a bloqué la fenêtre Google. Autorisez les popups pour ce site puis réessayez.',
    'auth/operation-not-allowed': 'La connexion Google n’est pas encore activée dans Firebase Console (Authentication → Sign-in method → Google).',
    'auth/unauthorized-domain': 'Ce domaine n’est pas encore autorisé dans Firebase Authentication (Authorized domains).',
  }
  if (code && messages[code]) return messages[code]
  const text = error instanceof Error ? error.message : 'Erreur Firebase inconnue.'
  if (/Firebase Web n’est pas configuré/i.test(text)) return text
  if (/Missing or insufficient permissions/i.test(text)) return 'Accès Firestore refusé. Vérifiez les règles déployées et le projet Firebase configuré.'
  return text
}
