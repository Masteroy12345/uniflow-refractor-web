import { NavLink, useNavigate } from 'react-router-dom'
import {
  Bell,
  BookOpenText,
  Books,
  Buildings,
  CalendarBlank,
  ClipboardText,
  CurrencyCircleDollar,
  GraduationCap,
  House,
  SignOut,
  UserCircle,
  UsersThree,
  CheckSquareOffset,
} from '@phosphor-icons/react'
import { useAuth } from '../../hooks/useAuth'
import { useUserRole } from '../../utils/userRole'
import { getFirebaseWebConfigStatus } from '../../lib/firebaseWeb'

type NavItem = { to: string; label: string; icon: typeof House; roles?: Array<'student' | 'delegate' | 'teacher' | 'admin'> }
type NavGroup = { title: string; items: NavItem[] }

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Général',
    items: [
      { to: '/app', label: 'Vue d’ensemble', icon: House },
      { to: '/app/notifications', label: 'Notifications', icon: Bell },
    ],
  },
  {
    title: 'Pédagogie',
    items: [
      { to: '/app/cours', label: 'Cours & UE', icon: BookOpenText },
      { to: '/app/emploi-du-temps', label: 'Emploi du temps', icon: CalendarBlank },
      { to: '/app/inscriptions', label: 'Inscriptions', icon: ClipboardText },
      { to: '/app/devoirs', label: 'Devoirs', icon: ClipboardText },
      { to: '/app/notes', label: 'Notes & résultats', icon: GraduationCap },
      { to: '/app/presences', label: 'Présences', icon: CheckSquareOffset },
      { to: '/app/gestion-presences', label: 'Séances d’appel', icon: CheckSquareOffset, roles: ['delegate', 'teacher', 'admin'] },
    ],
  },
  {
    title: 'Campus & Services',
    items: [
      { to: '/app/bibliotheque', label: 'Bibliothèque', icon: Books },
      { to: '/app/salles', label: 'Salles de cours', icon: Buildings },
      { to: '/app/paiements', label: 'Frais de scolarité', icon: CurrencyCircleDollar, roles: ['student', 'admin'] },
      { to: '/app/bourses', label: 'Bourses', icon: CurrencyCircleDollar },
      { to: '/app/etudiants', label: 'Annuaire', icon: UsersThree, roles: ['admin'] },
    ],
  },
  {
    title: 'Compte',
    items: [
      { to: '/app/profil', label: 'Mon profil', icon: UserCircle },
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
  const status = getFirebaseWebConfigStatus()

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 antialiased lg:flex">
      <aside className="flex flex-col border-b border-slate-200/80 bg-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
        {/* Brand header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
          <button
            type="button"
            onClick={() => navigate('/app')}
            className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-85"
          >
            <img
              src="/brand/uniflow-campus-mark.png"
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/brand/uniflow-campus-mark.svg' }}
              className="h-8 w-8 object-contain"
              alt="UniFlow"
            />
            <span className="leading-none">
              <span className="block text-[17px] font-bold tracking-tight text-[#1E3A8A]">
                Uni<span className="text-[#0D9488]">Flow</span>
              </span>
              <span className="mt-0.5 block text-[11px] font-medium text-slate-400">Campus numérique</span>
            </span>
          </button>
        </div>

        {/* Grouped navigation */}
        <nav aria-label="Navigation campus" className="flex-1 overflow-x-auto px-3 py-4 lg:overflow-y-auto">
          <div className="flex gap-2 lg:block lg:space-y-6">
            {NAV_GROUPS.map((group) => {
              const visibleItems = group.items.filter(
                (item) => !item.roles || item.roles.includes(currentRole),
              )
              if (visibleItems.length === 0) return null
              return (
                <div key={group.title} className="flex items-center gap-1 lg:block">
                  <p className="hidden px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 lg:block">
                    {group.title}
                  </p>
                  <div className="flex gap-1 lg:block lg:space-y-0.5">
                    {visibleItems.map(({ to, label, icon: Icon }) => (
                      <NavLink
                        key={to}
                        to={to}
                        end={to === '/app'}
                        className={({ isActive }) =>
                          `group flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
                            isActive
                              ? 'bg-[#1E3A8A]/8 text-[#1E3A8A] font-semibold'
                              : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <Icon
                              size={18}
                              weight={isActive ? 'duotone' : 'regular'}
                              className={isActive ? 'text-[#0D9488]' : 'text-slate-400 group-hover:text-slate-600'}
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
        <div className="border-t border-slate-100 p-3">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50/90 p-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1E3A8A] text-xs font-bold text-white">
              {initialsOf(currentUser.name)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-900">{currentUser.name}</p>
              <p className="truncate text-[11px] text-slate-500">{currentUser.roleLabel}</p>
            </div>
            <button
              type="button"
              onClick={() => void logout()}
              title="Se déconnecter"
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white hover:text-red-600"
            >
              <SignOut size={16} />
            </button>
          </div>
          <div className="mt-2 flex items-center justify-between px-1 text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5 truncate">
              <span className={`h-1.5 w-1.5 rounded-full ${status.configured ? 'bg-emerald-500' : 'bg-amber-400'}`} />
              {status.configured ? `Firebase · ${import.meta.env.VITE_FIREBASE_PROJECT_ID}` : 'Config Firebase requise'}
            </span>
            {authUser?.status === 'pending' && (
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                En attente
              </span>
            )}
          </div>
        </div>
      </aside>

      {/* Main content area */}
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-2.5 text-xs text-slate-500">
            <span className="font-medium text-slate-800">{authUser?.university || 'Université'}</span>
            {currentUser.scopeLabel && (
              <>
                <span className="text-slate-300">/</span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                  {currentUser.scopeLabel}
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-slate-500 sm:inline">{currentUser.email}</span>
            <button
              type="button"
              onClick={() => navigate('/app/profil')}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Mon compte
            </button>
          </div>
        </header>

        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {children}
        </div>
      </main>
    </div>
  )
}
