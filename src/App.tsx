import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence } from 'framer-motion'
import SEOHead from './components/SEOHead'
import { FirebaseCampusLayout } from './components/layout/FirebaseCampusLayout'
import { AdminLayout } from './components/layout/AdminLayout'
import { RoleProvider, useUserRole, type Role } from './utils/userRole'
import { IdleTimer } from './components/IdleTimer'
import { GlobalNetworkToast } from './components/GlobalNetworkToast'
import { Skeleton } from './components/ui/Skeleton'
import { ErrorBoundary } from './components/feedback/ErrorBoundary'
import { UniLoading } from './components/mascot/UniScenes'
import { OfflineBanner } from './components/offline/OfflineBanner'
import { CornerStack, CornerStackProvider } from './components/layout/CornerStack'

import { PageTransition } from './components/motion/PageTransition'
import { LEGAL_DOCUMENTS } from './data/legal'
import { initTheme } from './utils/theme'
import { pushNotificationService } from './services/pushNotificationService'
import FirebaseCampusPage from './pages/FirebaseCampusPage'
import FirebaseUnavailablePage from './pages/FirebaseUnavailablePage'

// Pages chargées immédiatement (landing, auth)
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import NotFoundPage from './pages/NotFoundPage'
import AccessDeniedPage from './pages/AccessDeniedPage'

// Lazy loading pour les pages de l'app
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const DashboardCompactPage = lazy(() => import('./pages/DashboardCompactPage'))
const CoursesPage = lazy(() => import('./pages/CoursesPage'))
const CourseDetailPage = lazy(() => import('./pages/CourseDetailPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const SchedulePage = lazy(() => import('./pages/SchedulePage'))
const AttendancePage = lazy(() => import('./pages/AttendancePage'))
const NotificationsPage = lazy(() => import('./pages/NotificationsPage'))
const AssignmentsPage = lazy(() => import('./pages/AssignmentsPage'))
const GradesPage = lazy(() => import('./pages/GradesPage'))
const MessagingPage = lazy(() => import('./pages/MessagingPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))
const LibraryPage = lazy(() => import('./pages/LibraryPage'))
const HelpPage = lazy(() => import('./pages/HelpPage'))
const AttendanceManagePage = lazy(() => import('./pages/AttendanceManagePage'))
const TeacherCoursesPage = lazy(() => import('./pages/TeacherCoursesPage'))
const ClassroomsPage = lazy(() => import('./pages/ClassroomsPage'))
const PresentationPage = lazy(() => import('./pages/PresentationPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const DownloadPage = lazy(() => import('./pages/DownloadPage'))
// New pages
const VideoConferencePage = lazy(() => import('./pages/VideoConferencePage'))
const EnrollmentsPage = lazy(() => import('./pages/EnrollmentsPage'))
const TuitionPaymentsPage = lazy(() => import('./pages/TuitionPaymentsPage'))
const ScholarshipsPage = lazy(() => import('./pages/ScholarshipsPage'))
const TeacherGradingPage = lazy(() => import('./pages/TeacherGradingPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const ActualitesPage = lazy(() => import('./pages/ActualitesPage'))
const ForumPage = lazy(() => import('./pages/ForumPage'))
const LegalDocumentPage = lazy(() => import('./pages/legal/LegalDocumentPage'))
const PromotionPage = lazy(() => import('./pages/PromotionPage'))
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'))
const GuestVisioPage = lazy(() => import('./pages/GuestVisioPage'))

// Admin pages lazy loaded
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'))
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage'))
const AdminCoursesPage = lazy(() => import('./pages/admin/AdminCoursesPage'))
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'))
const AdminReportsPage = lazy(() => import('./pages/admin/AdminReportsPage'))
const AdminActivityPage = lazy(() => import('./pages/admin/AdminActivityPage'))
const AdminSecurityPage = lazy(() => import('./pages/admin/AdminSecurityPage'))
const AdminAudiencePage = lazy(() => import('./pages/admin/AdminAudiencePage'))
const AdminTeamPage = lazy(() => import('./pages/admin/AdminTeamPage'))
const AdminNewsAndNotificationsPage = lazy(() => import('./pages/admin/AdminNewsAndNotificationsPage'))
const AdminAcademicHubPage = lazy(() => import('./pages/AdminAcademicHubPage'))

/**
 * Écran d'attente : squelette immédiat, puis Uni « réfléchit » si l'attente
 * dépasse un instant — un chargement rapide ne doit pas faire clignoter la
 * mascotte, un chargement long ne doit pas laisser un écran gris muet.
 */
function PageLoader() {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 450)
    return () => window.clearTimeout(timer)
  }, [])
  return (
    <div className="relative min-h-screen bg-[#f3f4f6] p-6 animate-fade-in dark:bg-slate-950">
      <div className="max-w-[1920px] mx-auto space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
        </div>
        <Skeleton className="h-96" />
      </div>
      {slow && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded-3xl bg-white/85 px-8 shadow-xl dark:bg-slate-900/85">
            <UniLoading label="Uni prépare la page" size={132} />
          </div>
        </div>
      )}
    </div>
  )
}


/**
 * Le rôle ADMIN (et le `superadmin` de la plateforme) a son propre espace :
 * toute redirection « chez soi » passe par ici pour ne pas renvoyer un
 * administrateur vers le tableau de bord étudiant.
 */
function homeOf(user: { role: string; isSuperAdmin?: boolean } | null) {
  if (!user) return '/login'
  return user.role === 'ADMIN' || user.role === 'admin' || user.isSuperAdmin ? '/admin' : '/app'
}

function AuthenticatedRoute({ children }: { children: ReactNode }) {
  const { authUser, isSessionReady } = useUserRole()
  const location = useLocation()
  if (!isSessionReady) return <PageLoader />
  return authUser ? <>{children}</> : <Navigate to="/login" replace state={{ from: location.pathname }} />
}

function GuestRoute({ children }: { children: ReactNode }) {
  const { authUser, isSessionReady } = useUserRole()
  if (!isSessionReady) return <PageLoader />
  return authUser ? <Navigate to={homeOf(authUser)} replace /> : <>{children}</>
}

function AdminRoute({ children }: { children: ReactNode }) {
  const { authUser, isSessionReady } = useUserRole()
  if (!isSessionReady) return <PageLoader />
  if (!authUser) return <Navigate to="/login" replace />
  const allowed = authUser.role === 'ADMIN' || authUser.role === 'admin' || authUser.isSuperAdmin
  return allowed ? <>{children}</> : <AccessDeniedPage reason="L’administration est réservée aux comptes ADMIN de l’université et à l’administrateur de la plateforme." />
}

/** Écrans du campus : les anciennes sessions personnelles ne sont plus admises. */
function UniversityRoute({ roles, children }: { roles?: Role[]; children: ReactNode }) {
  const { authUser, currentUser, currentRole, isSessionReady } = useUserRole()
  if (!isSessionReady) return <PageLoader />
  if (!authUser) return <Navigate to="/login" replace />
  if (currentUser.accountType === 'PERSONAL') return <Navigate to="/login" replace state={{ notice: 'Les espaces personnels ne sont plus proposés. Connectez-vous avec un compte universitaire.' }} />
  if (roles && currentRole !== 'admin' && !roles.includes(currentRole)) {
    return <AccessDeniedPage reason={`Cet écran est réservé aux rôles : ${roles.map(roleLabel).join(', ')}.`} />
  }
  return <>{children}</>
}

function roleLabel(role: Role) {
  return { student: 'étudiant', delegate: 'délégué', teacher: 'enseignant', admin: 'administration' }[role]
}

/** Écrans de compte et d’aide, disponibles après authentification. */
function AccountAwareRoute({ children }: { kind: 'profile' | 'settings' | 'help'; children: ReactNode }) {
  const { isSessionReady } = useUserRole()
  if (!isSessionReady) return <PageLoader />
  return <>{children}</>
}

/** Espace connecté : layout + transition de page fluide immédiate, sans rétention de l'ancien écran. */
function Shell({ children }: { children: ReactNode }) {
  const location = useLocation()
  const route = location.pathname
  const migrated = route === '/app' || route === '/app/accueil-compact' || route === '/app/cours' || route.startsWith('/app/cours/') || [
    '/app/emploi-du-temps', '/app/inscriptions', '/app/devoirs', '/app/notes', '/app/presences',
    '/app/gestion-presences', '/app/bibliotheque', '/app/notifications', '/app/salles',
    '/app/etudiants', '/app/paiements', '/app/bourses', '/app/profil',
  ].includes(route)
  return (
    <AuthenticatedRoute>
      <FirebaseCampusLayout>
        <Suspense fallback={<PageLoader />}>
          <div key={route} className="min-h-full animate-fade-in">
            {migrated ? children : <FirebaseUnavailablePage />}
          </div>
        </Suspense>
      </FirebaseCampusLayout>
    </AuthenticatedRoute>
  )
}

function PublicPage({ children }: { children: ReactNode }) {
  const location = useLocation()
  return (
    <div key={location.pathname} className="min-h-full animate-fade-in">
      {children}
    </div>
  )
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    initTheme()
    let disposed = false

    const syncWhenOnline = async () => {
      if (disposed || !navigator.onLine) return
      await pushNotificationService.update()
      if (!disposed) {
        window.dispatchEvent(new CustomEvent('uniflow:network-restored'))
        window.dispatchEvent(new CustomEvent('uniflow:session-restored'))
      }
    }

    pushNotificationService.init().then(() => {
      // Check once after startup and again whenever the device reconnects.
      void syncWhenOnline()
    })
    window.addEventListener('online', syncWhenOnline)
    return () => {
      disposed = true
      window.removeEventListener('online', syncWhenOnline)
    }
  }, [])

  return (
    <RoleProvider>
      <CornerStackProvider>
        <SEOHead />
        {/* Seul conteneur `fixed bottom right` de l'application : Uni, le bandeau
            d'inactivité et les bandeaux de page s'y empilent (voir CornerStack.tsx). */}
        <CornerStack />
        <IdleTimer />
        <GlobalNetworkToast />
        <OfflineBanner />
        <ErrorBoundary resetKey={location.pathname}>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/actualites" element={<PublicPage><ActualitesPage /></PublicPage>} />
              <Route path="/actualite" element={<Navigate to="/actualites" replace />} />
              <Route path="/about" element={<PublicPage><AboutPage /></PublicPage>} />
              <Route path="/pricing" element={<Navigate to="/" replace />} />
              <Route path="/download" element={<PublicPage><DownloadPage /></PublicPage>} />
              <Route path="/subscribe" element={<Navigate to="/" replace />} />
              <Route path="/subscribe/:planId" element={<Navigate to="/" replace />} />
              <Route path="/contact" element={<PublicPage><ContactPage /></PublicPage>} />
              <Route path="/presentation" element={<PublicPage><PresentationPage /></PublicPage>} />
              <Route path="/login" element={<GuestRoute><PublicPage><LoginPage /></PublicPage></GuestRoute>} />
              <Route path="/register" element={<GuestRoute><PublicPage><RegisterPage /></PublicPage></GuestRoute>} />
              <Route path="/mot-de-passe-oublie" element={<GuestRoute><PublicPage><ForgotPasswordPage /></PublicPage></GuestRoute>} />
              <Route path="/reinitialiser-mot-de-passe" element={<PublicPage><ResetPasswordPage /></PublicPage>} />
              <Route path="/reset-password" element={<PublicPage><ResetPasswordPage /></PublicPage>} />
              <Route path="/sentinelle" element={<Navigate to="/" replace />} />
              <Route path="/forum" element={<PublicPage><ForumPage /></PublicPage>} />
              <Route path="/teams" element={<Navigate to="/" replace />} />
              <Route path="/visio" element={<PublicPage><GuestVisioPage /></PublicPage>} />
              <Route path="/visio/:roomId" element={<PublicPage><GuestVisioPage /></PublicPage>} />
              <Route path="/join-visio/:roomId" element={<PublicPage><GuestVisioPage /></PublicPage>} />
              {LEGAL_DOCUMENTS.map((doc) => (
                <Route key={doc.slug} path={doc.path} element={<PublicPage><LegalDocumentPage document={doc} /></PublicPage>} />
              ))}

              {/* Accueil campus — les dashboards personnels ne sont plus exposés. */}
              <Route path="/app" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/independent" element={<Navigate to="/login" replace />} />
              <Route path="/app/accueil-compact" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/actualites" element={<Shell><ActualitesPage /></Shell>} />

              {/* Apprentissage universitaire */}
              <Route path="/app/cours" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/cours/:courseId" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/emploi-du-temps" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/devoirs" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/notes" element={<Shell><FirebaseCampusPage /></Shell>} />

              {/* Compte campus */}
              <Route path="/app/profil" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/parametres" element={<Shell><AccountAwareRoute kind="settings"><SettingsPage /></AccountAwareRoute></Shell>} />
              <Route path="/app/aide" element={<Shell><AccountAwareRoute kind="help"><HelpPage /></AccountAwareRoute></Shell>} />
              <Route path="/app/abonnement" element={<Navigate to="/app" replace />} />
              <Route path="/app/billing" element={<Navigate to="/app" replace />} />
              <Route path="/app/bibliotheque" element={<Shell><FirebaseCampusPage /></Shell>} />

              {/* Universitaire & Services Campus */}
              <Route path="/app/presences" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/gestion-presences" element={<Shell><UniversityRoute roles={['delegate', 'teacher']}><FirebaseCampusPage /></UniversityRoute></Shell>} />
              <Route path="/app/mail" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/webmail" element={<Navigate to="/app/mail" replace />} />
              <Route path="/app/notifications" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/messages" element={<Shell><MessagingPage /></Shell>} />
              <Route path="/app/messages/:conversationId" element={<Shell><MessagingPage /></Shell>} />
              <Route path="/app/salles" element={<Shell><UniversityRoute><FirebaseCampusPage /></UniversityRoute></Shell>} />
              <Route path="/app/promotion" element={<Shell><UniversityRoute roles={['student', 'delegate']}><PromotionPage /></UniversityRoute></Shell>} />
              <Route path="/app/mes-cours-enseignant" element={<Shell><UniversityRoute roles={['teacher']}><TeacherCoursesPage /></UniversityRoute></Shell>} />
              <Route path="/app/badges-quetes" element={<Navigate to="/app" replace />} />
              <Route path="/app/quetes" element={<Navigate to="/app" replace />} />
              <Route path="/app/gamification" element={<Navigate to="/app" replace />} />

              {/* Visioconférence (Cloud + LAN campus) */}
              <Route path="/app/visio/*" element={<Shell><VideoConferencePage /></Shell>} />
              <Route path="/app/visioconference/*" element={<Shell><VideoConferencePage /></Shell>} />
              {/* Services Administratifs & Académiques */}
              <Route path="/app/inscriptions" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/paiements" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/bourses" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/etudiants" element={<Shell><FirebaseCampusPage /></Shell>} />
              <Route path="/app/forum" element={<Shell><ForumPage /></Shell>} />
              <Route path="/app/equipe" element={<Navigate to="/app" replace />} />
              <Route path="/app/sentinelle" element={<Navigate to="/app" replace />} />
              <Route path="/app/evaluations" element={<Shell><TeacherGradingPage /></Shell>} />
              {/* Administration */}
              <Route path="/admin" element={<Navigate to="/app" replace />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="actualites-notifications" element={<AdminNewsAndNotificationsPage />} />
                <Route path="actualites" element={<Navigate to="/admin/actualites-notifications" replace />} />
                <Route path="utilisateurs" element={<AdminUsersPage />} />
                <Route path="equipe" element={<AdminTeamPage />} />
                <Route path="cours" element={<AdminCoursesPage />} />
                <Route path="parametres" element={<AdminSettingsPage />} />
                <Route path="rapports" element={<AdminReportsPage />} />
                <Route path="audience" element={<AdminAudiencePage />} />
                <Route path="activite" element={<AdminActivityPage />} />
                <Route path="securite" element={<AdminSecurityPage />} />
                <Route path="structure" element={<AdminAcademicHubPage />} />
                <Route path="ue" element={<AdminAcademicHubPage />} />
                <Route path="salles" element={<AdminAcademicHubPage />} />
                <Route path="etudiants" element={<AdminAcademicHubPage />} />
                <Route path="enseignants" element={<AdminAcademicHubPage />} />
                <Route path="historique-presences" element={<AdminAcademicHubPage />} />
                <Route path="analytics" element={<AdminAcademicHubPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </CornerStackProvider>
    </RoleProvider>
  )
}
