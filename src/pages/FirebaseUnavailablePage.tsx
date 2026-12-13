import { useLocation } from 'react-router-dom'
import { WarningCircle } from '@phosphor-icons/react'

export default function FirebaseUnavailablePage() {
  const { pathname } = useLocation()
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8">
      <div className="flex items-start gap-4">
        <WarningCircle size={24} className="mt-0.5 shrink-0 text-amber-500" />
        <div>
          <h1 className="text-lg font-semibold text-slate-900">Module hors contrat campus</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Le module <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">{pathname}</code> ne fait pas partie des collections Firebase/Firestore actives. Aucune donnée legacy ou fictive n’est affichée.
          </p>
        </div>
      </div>
    </section>
  )
}
