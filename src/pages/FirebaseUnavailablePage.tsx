import { useLocation } from 'react-router-dom'
import { WarningCircle } from '@phosphor-icons/react'

export default function FirebaseUnavailablePage() {
  const { pathname } = useLocation()
  return (
    <section className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-[#23314D] dark:bg-[#131C31]">
      <div className="h-1.5 bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#F59E0B]" />
      <div className="flex items-start gap-5 p-7 sm:p-9">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/50">
          <WarningCircle size={25} className="text-[#F59E0B]" weight="fill" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0D9488]">Espace campus</p>
          <h1 className="mt-2 break-words text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">Module indisponible</h1>
          <p className="mt-3 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Le module <code className="break-all rounded-lg bg-slate-100 px-2 py-1 text-xs text-[#1E3A8A] dark:bg-[#0B1120] dark:text-teal-300">{pathname}</code> ne fait pas partie des collections Firebase/Firestore actives. Aucune donnée legacy ou fictive n’est affichée.
          </p>
        </div>
      </div>
    </section>
  )
}
