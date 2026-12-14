import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  List,
  Moon,
  SignOut,
  Sun,
  X,
} from '@phosphor-icons/react'
import { useAuth } from '../../hooks/useAuth'
import { useUserRole } from '../../utils/userRole'
import { applyTheme, getStoredTheme } from '../../utils/theme'
import { getFirebaseWebConfigStatus } from '../../lib/firebaseWeb'

type NavItem = { to: string; label: string; iconSrc: string; roles?: Array<'student' | 'delegate' | 'teacher' | 'admin'> }
type NavGroup = { title: string; items: NavItem[] }

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Administration',
    items: [
      { to: '/app/validations', label: 'Validations', iconSrc: '/icons/nav/coordination.png', roles: ['admin'] },
      { to: '/app/etudiants', label: 'Comptes & rôles', iconSrc: '/icons/nav/students.png', roles: ['admin'] },
      { to: '/app/depots', label: 'Dépôts & rendus', iconSrc: '/icons/nav/assignments.png', roles: ['admin'] },
    ],
  },
  {
    title: 'Général',
    items: [
      { to: '/app', label: 'Vue d’ensemble', iconSrc: '/icons/nav/dashboard.png' },
      { to: '/app/notifications', label: 'Notifications', iconSrc: '/icons/nav/notifications.png' },
    ],
  },
  {
    title: 'Pédagogie',
    items: [
      { to: '/app/cours', label: 'Cours & UE', iconSrc: '/icons/nav/courses.png' },
      { to: '/app/emploi-du-temps', label: 'Emploi du temps', iconSrc: '/icons/nav/schedule.png' },
      { to: '/app/inscriptions', label: 'Inscriptions', iconSrc: '/icons/nav/inscriptions.png' },
      { to: '/app/devoirs', label: 'Devoirs', iconSrc: '/icons/nav/assignments.png' },
      { to: '/app/depots', label: 'Dépôts & rendus', iconSrc: '/icons/nav/assignments.png', roles: ['delegate', 'teacher'] },
      { to: '/app/notes', label: 'Notes & résultats', iconSrc: '/icons/nav/grades.png' },
      { to: '/app/presences', label: 'Présences', iconSrc: '/icons/nav/attendance.png' },
      { to: '/app/gestion-presences', label: 'Séances d’appel', iconSrc: '/icons/nav/coordination.png', roles: ['delegate', 'teacher', 'admin'] },
    ],
  },
  {
    title: 'Campus & Services',
    items: [
      { to: '/app/bibliotheque', label: 'Bibliothèque', iconSrc: '/icons/nav/library.png' },
      { to: '/app/salles', label: 'Salles de cours', iconSrc: '/icons/nav/rooms.png' },
      { to: '/app/paiements', label: 'Frais de scolarité', iconSrc: '/icons/nav/paiements.png', roles: ['student', 'admin'] },
      { to: '/app/bourses', label: 'Bourses', iconSrc: '/icons/nav/bourses.png' },
    ],
  },
  {
    title: 'Compte',
    items: [
      { to: '/app/profil', label: 'Mon profil', iconSrc: '/icons/nav/settings.png' },
    ],
  },
]

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'UF'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function FirebaseCampusLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, authUser, currentRole } = useUserRole()
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const status = getFirebaseWebConfigStatus()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === 'undefined') return false
    return document.documentElement.classList.contains('dark') || getStoredTheme() === 'dark'
  })

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileMenuOpen])

  const toggleTheme = () => {
    const nextDark = !isDark
    setIsDark(nextDark)
    applyTheme(nextDark ? 'dark' : 'light')
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white dark:bg-[#131C31]">
      {/* Brand header */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/70 px-5 dark:border-[#23314D]">
        <button
          type="button"
          onClick={() => navigate('/app')}
          className="mwg-trim flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl text-left transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:focus-visible:ring-blue-400"
        >
          <img
            src="/brand/uniflow-campus-mark.png"
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/brand/uniflow-campus-mark.svg' }}
            className="h-8 w-8 object-contain"
            alt="UniFlow"
          />
          <span className="leading-none">
            <span className="block text-[17px] font-bold tracking-tight text-[#1E3A8A] dark:text-white">
              Uni<span className="text-[#0D9488] dark:text-teal-400">Flow</span>
            </span>
            <span className="mt-0.5 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Campus numérique
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Fermer le menu"
          className="mwg-trim inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white lg:hidden"
        >
          <X size={18} />
        </button>
      </div>

      {/* Grouped navigation */}
      <nav aria-label="Navigation campus" className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-5">
          {NAV_GROUPS.map((group) => {
            const visibleItems = group.items.filter(
              (item) => !item.roles || item.roles.includes(currentRole),
            )
            if (visibleItems.length === 0) return null
            return (
              <div key={group.title}>
                <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {group.title}
                </p>
                <div className="space-y-0.5">
                  {visibleItems.map(({ to, label, iconSrc }) => (
                    <NavLink
                      key={to}
                      to={to}
                      end={to === '/app'}
                      className={({ isActive }) =>
                        `mwg-trim group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:focus-visible:ring-blue-400 ${
                          isActive
                            ? 'bg-[#1E3A8A]/8 font-semibold text-[#1E3A8A] dark:bg-blue-500/15 dark:text-blue-300'
                            : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <img
                            src={iconSrc}
                            alt=""
                            aria-hidden="true"
                            className={`h-6 w-6 shrink-0 object-contain transition-transform duration-150 ${
                              isActive ? 'scale-105' : 'opacity-90 group-hover:scale-105 group-hover:opacity-100'
                            }`}
                          />
                          <span>{label}</span>
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </nav>

      {/* User profile footer */}
      <div className="shrink-0 border-t border-slate-200/70 p-3 dark:border-[#23314D]">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0B1120]/70">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1E3A8A] text-xs font-bold text-white dark:bg-blue-600">
            {initialsOf(currentUser.name)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="min-w-0 break-words text-xs font-semibold leading-relaxed text-slate-900 dark:text-slate-100">{currentUser.name}</p>
            <p className="min-w-0 break-words text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{currentUser.roleLabel}</p>
          </div>
          <button
            type="button"
            onClick={() => void logout()}
            title="Se déconnecter"
            aria-label="Se déconnecter"
            className="mwg-trim inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-white hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:hover:bg-slate-800 dark:hover:text-red-400"
          >
            <SignOut size={16} />
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between px-1 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="flex min-w-0 items-center gap-1.5 break-words leading-relaxed">
            <span className={`h-1.5 w-1.5 rounded-full ${status.configured ? 'bg-teal-500' : 'bg-amber-400'}`} />
            {status.configured ? `Firebase · ${import.meta.env.VITE_FIREBASE_PROJECT_ID}` : 'Config Firebase requise'}
          </span>
          {authUser?.status === 'pending' && (
            <span className="mwg-trim rounded-full bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              En attente
            </span>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased dark:bg-[#0B1120] dark:text-slate-100 lg:flex">
      {/* Desktop persistent sidebar */}
      <aside className="hidden border-r border-slate-200/80 dark:border-[#23314D] print:hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Menu campus">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-slate-200 dark:border-[#23314D]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main content area */}
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md dark:border-[#23314D] dark:bg-[#131C31]/95 print:hidden sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Ouvrir le menu de navigation"
              className="mwg-trim inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-200 lg:hidden"
            >
              <List size={18} />
            </button>
            <span className="min-w-0 break-words font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
              {authUser?.university || 'Université'}
            </span>
            {currentUser.scopeLabel && (
              <>
                <span className="text-slate-300 dark:text-slate-600">/</span>
                <span className="min-w-0 break-words rounded-md bg-slate-100 px-2 py-1 font-medium leading-relaxed text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {currentUser.scopeLabel}
                </span>
              </>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <span className="hidden text-xs text-slate-500 dark:text-slate-400 md:inline">{currentUser.email}</span>
            <button
              type="button"
              onClick={() => navigate('/')}
              title="Revenir à l'accueil du site sans vous déconnecter"
              className="mwg-trim inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span className="mwg-trim">Accueil</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
              aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
              className="mwg-trim inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {isDark ? <Sun size={16} weight="duotone" /> : <Moon size={16} weight="duotone" />}
            </button>
            <button
              type="button"
              onClick={() => navigate('/app/profil')}
              className="mwg-trim inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:border-[#23314D] dark:bg-[#0B1120] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Mon compte
            </button>
          </div>
        </header>

        <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-7 sm:px-8 sm:py-10">
          {children}
        </div>
      </main>
    </div>
  )
}
