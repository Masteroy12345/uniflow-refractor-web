import type { ReactNode, ComponentType } from 'react'
import { Link } from 'react-router-dom'

/** Shared, responsive frame for UniFlow authentication screens. */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  maxWidth = 'max-w-md',
  illustrationSrc = '/illustrations/auth-login-duo.webp',
  illustrationAlt = 'Archlord et Uni vous souhaitent la bienvenue sur UniFlow',
  panelTitle = 'Votre campus, clair et synchronisé.',
  panelDescription = 'Retrouvez vos cours, emplois du temps, devoirs et résultats en un seul espace.',
  icon: Icon,
  eyebrow,
}: {
  icon?: ComponentType<{ className?: string }>
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
  eyebrow?: string
  maxWidth?: string
  illustrationSrc?: string
  illustrationAlt?: string
  panelTitle?: string
  panelDescription?: string
}) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased dark:bg-[#0B1120] dark:text-slate-100 lg:grid lg:grid-cols-[minmax(300px,0.82fr)_1.18fr]">
      <aside className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-[#1E3A8A] p-10 text-white lg:flex xl:p-14">
        <div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-[56px] border-white/5" />
        <Link to="/" aria-label="UniFlow, accueil" className="relative inline-flex w-fit items-center gap-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]">
          <img src="/brand/uniflow-campus-mark.png" onError={(e) => { e.currentTarget.src = '/brand/uniflow-campus-mark.svg' }} alt="" className="h-11 w-11 object-contain" />
          <span className="leading-none"><span className="block text-xl font-extrabold tracking-tight">Uni<span className="text-teal-300">Flow</span></span><span className="mt-1 block text-[10px] font-bold tracking-[0.16em] text-blue-200 uppercase">by KERNEL FORGE</span></span>
        </Link>
        <div className="relative my-auto py-12">
          <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 shadow-2xl shadow-blue-950/25">
            <img src={illustrationSrc} alt={illustrationAlt} className="aspect-[4/3] w-full object-cover" />
          </div>
          <h2 className="mt-7 max-w-md text-3xl font-bold leading-tight tracking-tight">{panelTitle}</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-blue-100">{panelDescription}</p>
        </div>
        <p className="relative text-xs text-blue-200">© 2026 UniFlow · KERNEL FORGE</p>
      </aside>

      <main className="flex min-h-screen flex-col items-center px-4 py-5 sm:px-8 sm:py-8 lg:justify-center lg:px-10 lg:py-10">
        <div className={`w-full ${maxWidth}`}>
          <div className="mb-5 flex items-center justify-between lg:mb-8">
            <Link to="/" aria-label="Retour à l’accueil UniFlow" className="inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-semibold text-slate-600 transition hover:text-[#1E3A8A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F59E0B] dark:text-slate-300 dark:hover:text-teal-300">
              <span aria-hidden="true" className="text-lg leading-none">←</span><span className="mwg-trim">Accueil</span>
            </Link>
            <Link to="/" className="inline-flex items-center gap-2 lg:hidden" aria-label="UniFlow, accueil">
              <img src="/brand/uniflow-campus-mark.png" onError={(e) => { e.currentTarget.src = '/brand/uniflow-campus-mark.svg' }} alt="" className="h-8 w-8 object-contain" />
              <span className="font-extrabold tracking-tight text-[#1E3A8A] dark:text-white">Uni<span className="text-[#0D9488] dark:text-teal-300">Flow</span></span>
            </Link>
          </div>

          <div className="overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-700/80 dark:bg-[#111A2D] dark:shadow-black/20">
            <div className="h-1.5 bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#F59E0B]" />
            <div className="p-5 sm:p-8 lg:p-9">
              <header className="mb-7">
                {(eyebrow || Icon) && <div className="mb-3 inline-flex min-h-8 items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0D9488] dark:bg-teal-950/60 dark:text-teal-300">{Icon && <Icon className="h-4 w-4" />}<span className="mwg-trim">{eyebrow || 'UniFlow · Espace sécurisé'}</span></div>}
                <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">{title}</h1>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{subtitle}</p>
              </header>
              {children}
              <div className="mt-7 border-t border-slate-200 pt-5 text-center text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">{footer ?? <Link to="/login" className="mwg-trim font-semibold text-[#1E3A8A] hover:text-[#0D9488] hover:underline dark:text-blue-300">Retour à la connexion</Link>}</div>
            </div>
          </div>
          <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400 lg:hidden">© 2026 UniFlow · KERNEL FORGE</p>
        </div>
      </main>
    </div>
  )
}

export const authLabelClass = 'mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200'
export const authInputClass = 'min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 dark:border-slate-600 dark:bg-[#0B1120] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-teal-400'
export const authButtonClass = 'mwg-trim flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-700 dark:hover:bg-blue-600'
