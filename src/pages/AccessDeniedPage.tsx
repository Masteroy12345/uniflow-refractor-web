import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, LockKeyhole } from 'lucide-react'
import { PageTransition } from '@/components/motion/PageTransition'
import { useUserRole } from '@/utils/userRole'

/** Écran affiché lorsqu'une garde de route refuse l'accès. */
export default function AccessDeniedPage({ reason }: { reason?: string }) {
  const { currentUser } = useUserRole()

  return (
    <PageTransition className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f9ff] px-5 py-16 text-slate-900 dark:bg-[#0b1120] dark:text-slate-100 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#1E3A8A]/10 blur-3xl dark:bg-blue-500/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 -right-24 -z-10 h-96 w-96 rounded-full bg-[#0D9488]/10 blur-3xl" />
      <main className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[.85fr_1fr] lg:gap-16">
        <div className="relative mx-auto grid aspect-square w-full max-w-md place-items-center rounded-[2.5rem] border border-teal-100 bg-white/70 shadow-2xl shadow-teal-950/10 dark:border-slate-800 dark:bg-slate-900/60">
          <div aria-hidden="true" className="absolute inset-5 rounded-[2rem] border border-dashed border-blue-200 dark:border-blue-900" />
          <div className="relative grid h-48 w-48 place-items-center rounded-[2.5rem] bg-gradient-to-br from-blue-50 to-teal-50 shadow-inner dark:from-slate-800 dark:to-teal-950/40 sm:h-60 sm:w-60">
            <img src="/icons/nav/coordination.png" alt="" aria-hidden="true" className="h-40 w-40 object-contain sm:h-52 sm:w-52" />
          </div>
          <span className="mwg-trim absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#F59E0B] px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-950 shadow-lg">Accès protégé</span>
        </div>
        <section className="text-center lg:text-left">
          <div className="mwg-trim inline-flex min-h-9 items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200"><LockKeyhole className="h-4 w-4" /> Espace sécurisé</div>
          <h1 className="mwg-fluid-hero mt-7 font-black tracking-[-.045em]">Accès refusé</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 lg:mx-0 sm:text-lg">{reason ?? `Cet écran n’est pas ouvert à votre compte (${currentUser.roleLabel}).`}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link to="/" className="mwg-trim inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3 text-sm font-bold text-slate-800 transition hover:border-[#0D9488] hover:text-[#0D9488] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"><ArrowLeft className="h-4 w-4" />Accueil</Link>
            <Link to="/app" className="mwg-trim inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1E3A8A] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/15 transition hover:-translate-y-0.5 hover:bg-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]">Mon espace<ArrowRight className="h-4 w-4" /></Link>
          </div>
          <p className="mt-7 text-sm leading-6 text-slate-500 dark:text-slate-400">Si vous pensez qu’il s’agit d’une erreur, contactez l’équipe d’assistance depuis votre espace UniFlow.</p>
        </section>
      </main>
    </PageTransition>
  )
}
