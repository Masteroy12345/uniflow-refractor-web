import { useLocation } from 'react-router-dom'
import { WarningCircle } from '@phosphor-icons/react'
export default function FirebaseUnavailablePage() {
  const { pathname } = useLocation()
  return <section className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-white p-6 shadow-sm"><div className="flex gap-3"><WarningCircle size={25} className="shrink-0 text-amber-600"/><div><h1 className="text-lg font-bold text-slate-900">Module en cours de migration</h1><p className="mt-2 text-sm leading-relaxed text-slate-600">Le module <code>{pathname}</code> ne possède pas encore d’implémentation Firebase/Firestore complète. Il est désactivé ici : aucune donnée Appwrite, de démonstration ou de cache ancien ne sera présentée comme une donnée campus à jour.</p><p className="mt-3 text-xs text-slate-500">Les modules actuellement connectés sont le profil, cours publiés, emploi du temps, inscriptions, devoirs, notes, présences, annuaire administrateur, frais de scolarité et bourses. Les écritures sont limitées à la demande d’inscription pédagogique.</p></div></div></section>
}
