import { useState, useEffect, useMemo, createContext, useContext, useCallback } from 'react'
import type { BackendUser } from '@/lib/api'
import { ROLE_LABELS_FR, type UniFlowRole } from '@/lib/roles'
import { getFirebaseWebConfigStatus } from '@/lib/firebaseWeb'
import { readCampusProfile, watchCampusAuth } from '@/lib/firebaseCampus'

export type Role = 'student' | 'delegate' | 'teacher' | 'admin'
export interface UserProfile {
  name: string; roleLabel: string; email: string; photoUrl?: string
  filiere?: string; role?: string
  phone?: string; address?: string; level?: string; matricule?: string
  accountType?: 'UNIVERSITY' | 'PERSONAL' | 'PLATFORM'; countryCode?: string
  username?: string; avatarFileId?: string; isSuperAdmin?: boolean; uniflowRole?: UniFlowRole
  university?: string; faculty?: string; program?: string; scopeLabel?: string
}
const EMPTY_PROFILE: UserProfile = { name: 'Utilisateur non connecté', roleLabel: 'Non connecté', email: '—' }
interface RoleContextProps {
  currentRole: Role; setCurrentRole: (role: Role) => void; setAuthUser: (user: BackendUser | null) => void
  authUser: BackendUser | null; isSessionReady: boolean; currentUser: UserProfile
  isOfflineMode: boolean; setIsOfflineMode: (offline: boolean) => void
  language: 'FR' | 'EN'; setLanguage: (lang: 'FR' | 'EN') => void
}
const RoleContext = createContext<RoleContextProps | undefined>(undefined)
function mapRole(raw?: string): Role {
  if (raw === 'delegate' || raw === 'DELEGATE' || raw === 'DELEGUE') return 'delegate'
  if (raw === 'teacher' || raw === 'TEACHER' || raw === 'ENSEIGNANT') return 'teacher'
  if (raw === 'admin' || raw === 'ADMIN') return 'admin'
  return 'student'
}
function buildUserProfile(user: BackendUser | null): UserProfile {
  if (!user) return EMPTY_PROFILE
  const role = mapRole(user.role)
  const fullNameParts = user.fullName?.trim().split(/\s+/).filter(Boolean) ?? []
  const firstName = user.firstName || fullNameParts[0] || user.email.split('@')[0]
  const lastName = user.lastName || fullNameParts.slice(1).join(' ')
  const accountType: UserProfile['accountType'] = 'UNIVERSITY'
  const roleKey: UniFlowRole = role === 'student' ? 'STUDENT' : role === 'delegate' ? 'DELEGATE' : role === 'teacher' ? 'TEACHER' : 'ADMIN'
  const learner = role === 'student' || role === 'delegate'
  return {
    name: `${firstName}${lastName ? ` ${lastName}` : ''}`,
    email: user.email, roleLabel: user.status === 'pending' ? 'Étudiant · en attente' : ROLE_LABELS_FR[roleKey],
    role, uniflowRole: roleKey, accountType,
    university: user.university, faculty: user.faculty, program: user.program,
    scopeLabel: learner ? [user.program, user.level].filter(Boolean).join(' · ') || undefined : user.faculty || user.university,
    filiere: learner ? [user.level, user.program].filter(Boolean).join(' · ') || undefined : undefined,
    level: user.level, matricule: user.student?.matricule,
    phone: user.phone, photoUrl: user.photoUrl,
  }
}
function profileToBackend(uid: string, profile: Awaited<ReturnType<typeof readCampusProfile>>, fallback?: { email?: string | null; displayName?: string | null; photoURL?: string | null }): BackendUser {
  if (!profile) {
    const rawName = (fallback?.displayName || '').trim()
    const [firstName = '', ...rest] = rawName ? rawName.split(/\s+/) : []
    return {
      id: uid,
      email: fallback?.email || '',
      role: 'student',
      fullName: rawName || 'Profil campus à compléter',
      firstName,
      lastName: rest.join(' '),
      photoUrl: fallback?.photoURL || undefined,
      accountType: 'UNIVERSITY',
      status: 'profile-missing',
    }
  }
  return {
    id: uid, email: profile.email, role: profile.role, fullName: profile.displayName,
    firstName: profile.firstName, lastName: profile.lastName, accountType: 'UNIVERSITY', accountCategory: 'UNIVERSITY',
    university: profile.universityId, universityCode: profile.universityId,
    faculty: profile.facultyId, program: profile.programId, level: profile.level, phone: profile.phone,
    photoUrl: profile.photoUrl,
    student: { firstName: profile.firstName, lastName: profile.lastName, matricule: profile.studentNumber, level: profile.level, specialty: profile.programId },
    status: profile.status,
  }
}
export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [authUser, setAuthUser] = useState<BackendUser | null>(null)
  const [isSessionReady, setIsSessionReady] = useState(false)
  const [currentRole, setRoleState] = useState<Role>('student')
  const currentUser = useMemo(() => buildUserProfile(authUser), [authUser])
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(() => localStorage.getItem('uniflow_offline') === 'true')
  const [language, setLanguage] = useState<'FR' | 'EN'>(() => (localStorage.getItem('uniflow_lang') as 'FR' | 'EN') || 'FR')
  const restore = useCallback(() => {
    if (!getFirebaseWebConfigStatus().configured) { setAuthUser(null); setIsSessionReady(true); return () => undefined }
    try {
      return watchCampusAuth((firebaseUser) => {
        if (!firebaseUser) { setAuthUser(null); setRoleState('student'); setIsSessionReady(true); return }
        void readCampusProfile(firebaseUser).then((profile) => {
          const user = profileToBackend(firebaseUser.uid, profile, firebaseUser)
          if (!profile) user.email = firebaseUser.email || ''
          setAuthUser(user); setRoleState(mapRole(user.role)); setIsSessionReady(true)
          if (profile) window.dispatchEvent(new CustomEvent('uniflow:session-restored'))
        }).catch((error: unknown) => {
          setAuthUser({ id: firebaseUser.uid, email: firebaseUser.email || '', role: 'student', fullName: firebaseUser.displayName || '', accountType: 'UNIVERSITY', status: 'profile-error', profileError: error instanceof Error ? error.message : 'Lecture du profil Firestore impossible.' })
          setIsSessionReady(true)
        })
      }, () => { setAuthUser(null); setIsSessionReady(true) })
    } catch {
      setAuthUser(null); setIsSessionReady(true); return () => undefined
    }
  }, [])
  useEffect(() => { const unsubscribe = restore(); return unsubscribe }, [restore])
  const toggleOffline = (value: boolean) => { setIsOfflineMode(value); localStorage.setItem('uniflow_offline', String(value)) }
  const toggleLanguage = (value: 'FR' | 'EN') => { setLanguage(value); localStorage.setItem('uniflow_lang', value) }
  return <RoleContext.Provider value={{ currentRole, setCurrentRole: setRoleState, setAuthUser, authUser, isSessionReady, currentUser, isOfflineMode, setIsOfflineMode: toggleOffline, language, setLanguage: toggleLanguage }}>{children}</RoleContext.Provider>
}
export function useUserRole() {
  const context = useContext(RoleContext)
  if (!context) throw new Error('useUserRole must be used within a RoleProvider')
  return context
}
