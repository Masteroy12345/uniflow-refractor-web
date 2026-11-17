import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useUserRole } from '../../utils/userRole'
import { getFirebaseWebConfigStatus } from '../../lib/firebaseWeb'
const links = [
  ['/app', 'Vue d’ensemble'], ['/app/cours', 'Cours / UE'], ['/app/emploi-du-temps', 'Emploi du temps'],
  ['/app/inscriptions', 'Inscriptions'], ['/app/devoirs', 'Devoirs'], ['/app/notes', 'Notes'],
  ['/app/presences', 'Présences'], ['/app/etudiants', 'Annuaire'], ['/app/paiements', 'Frais de scolarité'], ['/app/bourses', 'Bourses'],
] as const
export function FirebaseCampusLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, authUser } = useUserRole()
  const { logout } = useAuth()
  const navigate = useNavigate()
  const status = getFirebaseWebConfigStatus()
  return <div className="min-h-screen bg-[#F3F4F6] text-slate-900 lg:flex">
    <aside className="border-b border-slate-200 bg-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
      <button onClick={() => navigate('/app')} className="flex w-full items-center gap-3 px-5 py-5 text-left"><img src="/brand/uniflow-campus-mark.svg" className="h-10 w-10" alt=""/><span><b className="block text-lg">Uni<span className="text-[#0D9488]">Flow</span></b><small className="text-xs text-slate-500">Portail universitaire</small></span></button>
      <div className="mx-4 mb-4 rounded-xl bg-[#1E3A8A] p-3 text-white"><p className="truncate text-sm font-semibold">{currentUser.name}</p><p className="mt-1 truncate text-xs text-blue-100">{currentUser.roleLabel}</p>{authUser?.status === 'pending' && <span className="mt-2 inline-block rounded-full bg-amber-100 px-2 py-1 text-[10px] font-bold text-amber-900">Validation en attente</span>}</div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1 lg:overflow-y-auto">{links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/app'} className={({ isActive }) => `whitespace-nowrap block rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-[#1E3A8A] text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'}`}>{label}</NavLink>)}</nav>
      <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-[11px] text-slate-500 lg:absolute lg:bottom-0 lg:left-0 lg:right-0">{status.configured ? <span>Firebase · {import.meta.env.VITE_FIREBASE_PROJECT_ID}</span> : <span>Configuration Firebase requise</span>}<button onClick={() => void logout()} className="font-semibold text-[#1E3A8A]">Déconnexion</button></div>
    </aside>
    <main className="min-w-0 flex-1"><header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8"><span className="text-xs font-medium text-slate-500">Campus numérique</span><span className="text-xs text-slate-600">{currentUser.email}</span></header><div className="mx-auto max-w-6xl p-4 sm:p-8">{children}</div></main>
  </div>
}
