import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { LockKey, ShieldCheck } from '@phosphor-icons/react'
import { ActionResult, ActionResultSlot, type ActionResultProps } from '@/components/feedback/ActionResult'
import { AuthShell, authButtonClass, authInputClass, authLabelClass } from './AuthShell'
import { completeCampusPasswordReset } from '@/lib/firebaseCampus'

export default function ResetPasswordPage() {
  const [params] = useSearchParams()
  const hashParams = typeof window !== 'undefined' && window.location.hash.includes('?') ? new URLSearchParams(window.location.hash.slice(window.location.hash.indexOf('?') + 1)) : null
  const code = params.get('oobCode') || new URLSearchParams(window.location.search).get('oobCode') || hashParams?.get('oobCode') || ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [result, setResult] = useState<ActionResultProps | null>(null)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (password.length < 8) { setResult({ status: 'warning', title: 'Mot de passe trop court', description: 'Le mot de passe doit comporter au moins 8 caractères.' }); return }
    if (password !== confirm) { setResult({ status: 'warning', title: 'Les deux saisies diffèrent', description: 'Saisissez deux fois le même mot de passe.' }); return }
    setLoading(true); setResult(null)
    try { await completeCampusPasswordReset(code, password); setDone(true) }
    catch (error) { setResult({ status: 'error', title: 'Lien invalide ou expiré', description: 'Demandez un nouveau lien de réinitialisation.', detail: error instanceof Error ? error.message : undefined, actions: [{ label: 'Demander un nouveau lien', to: '/mot-de-passe-oublie', variant: 'secondary' }] }) }
    finally { setLoading(false) }
  }

  if (done) return <AuthShell icon={ShieldCheck} eyebrow="Sécurité du compte" title="Mot de passe modifié" subtitle="Votre nouveau mot de passe est prêt à être utilisé."><ActionResult status="success" title="C’est fait" description="Vous pouvez vous connecter avec votre nouveau mot de passe." actions={[{ label: 'Se connecter', to: '/login' }]} /></AuthShell>
  if (!code) return <AuthShell icon={ShieldCheck} eyebrow="Sécurité du compte" title="Lien de réinitialisation" subtitle="Ce lien ne contient pas de code de réinitialisation."><ActionResult status="error" title="Code manquant" description="Utilisez le lien fourni dans votre email. Si la réinitialisation est déjà terminée, retournez à la connexion." actions={[{ label: 'Se connecter', to: '/login' }, { label: 'Demander un nouveau lien', to: '/mot-de-passe-oublie' }]} /></AuthShell>

  return <AuthShell icon={LockKey} eyebrow="Sécurité du compte" title="Nouveau mot de passe" subtitle="Choisissez un mot de passe d’au moins 8 caractères." footer={<Link to="/login" className="mwg-trim font-semibold text-[#1E3A8A] hover:text-[#0D9488] hover:underline dark:text-blue-300">Annuler</Link>}>
    <form onSubmit={submit} className="space-y-4">
      <ActionResultSlot result={result} />
      <div><label htmlFor="reset-password" className={authLabelClass}>Nouveau mot de passe</label><input id="reset-password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} className={authInputClass} /></div>
      <div><label htmlFor="reset-confirm" className={authLabelClass}>Confirmer le mot de passe</label><input id="reset-confirm" type="password" required autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} className={authInputClass} /></div>
      <button type="submit" disabled={loading} className={authButtonClass}>{loading ? 'Enregistrement…' : 'Enregistrer le mot de passe'}</button>
    </form>
  </AuthShell>
}
