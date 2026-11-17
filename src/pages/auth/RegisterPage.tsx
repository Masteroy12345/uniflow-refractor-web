import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Buildings, UserPlus, GraduationCap, ShieldCheck, CircleNotch } from '@phosphor-icons/react'
import { useAuth } from '../../hooks/useAuth'
import { ActionResultSlot } from '../../components/feedback/ActionResult'
import { AuthShell, authButtonClass, authInputClass, authLabelClass } from './AuthShell'
import { getFirebaseWebConfigStatus } from '../../lib/firebaseWeb'

export default function RegisterPage() {
  const { register, loading, error, setError } = useAuth()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [studentNumber, setStudentNumber] = useState('')
  const [universityId, setUniversityId] = useState('')
  const [facultyId, setFacultyId] = useState('')
  const [programId, setProgramId] = useState('')
  const [level, setLevel] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const firebaseConfigured = getFirebaseWebConfigStatus().configured
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError(null)
    if (password !== confirmPassword) { setError('Les deux mots de passe ne correspondent pas.'); return }
    if (password.length < 8) { setError('Le mot de passe doit comporter au moins 8 caractères.'); return }
    if ([universityId, facultyId, programId, level, studentNumber].some((value) => !value.trim())) { setError('Tous les champs institutionnels et le matricule sont obligatoires. Utilisez les identifiants officiels fournis par votre établissement.'); return }
    try {
      await register({ email, password, firstName, lastName, accountType: 'UNIVERSITY', role: 'STUDENT', studentNumber, universityId, facultyId, programId, level })
    } catch { /* useAuth exposes the actionable Firebase error */ }
  }
  const field = (id: string, label: string, value: string, onChange: (value: string) => void, placeholder: string, autoComplete = 'off') => (
    <div><label htmlFor={id} className={authLabelClass}>{label}</label><input id={id} required value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} autoComplete={autoComplete} className={authInputClass} /></div>
  )
  return <AuthShell icon={UserPlus} eyebrow="Portail universitaire · Inscription étudiante" title="Demander un accès campus" subtitle="L’auto-inscription crée uniquement un profil étudiant en attente de validation par votre université." maxWidth="max-w-2xl" footer={<div className="text-center text-sm text-slate-500">Déjà inscrit ? <Link to="/login" className="font-bold text-[#1E3A8A] hover:text-[#0D9488]">Se connecter</Link></div>}>
    {!firebaseConfigured && <div role="alert" className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"><strong>Configuration Firebase Web requise.</strong> Renseignez les variables VITE_FIREBASE_* dans l’environnement du site avant d’activer l’inscription. Aucun compte ne sera créé tant que Firebase n’est pas configuré.</div>}
    <ActionResultSlot result={error ? { status: 'error', title: 'Inscription impossible', description: error } : null} />
    <form onSubmit={submit} className="space-y-5">
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900"><UserPlus size={18} className="text-[#1E3A8A]" /> Identité étudiante</h2>
        <div className="grid gap-3 sm:grid-cols-2">{field('reg-first', 'Prénom', firstName, setFirstName, 'Prénom', 'given-name')}{field('reg-last', 'Nom', lastName, setLastName, 'Nom', 'family-name')}</div>
        {field('reg-email', 'Adresse email', email, setEmail, 'nom@universite.edu', 'email')}
        <div><label htmlFor="reg-email" className="sr-only">Email</label></div>
        <div><label htmlFor="reg-student-number" className={authLabelClass}>Matricule officiel</label><input id="reg-student-number" required value={studentNumber} onChange={(event) => setStudentNumber(event.target.value.trimStart())} placeholder="Matricule communiqué par l’université" className={`${authInputClass} font-mono`} /></div>
      </section>
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900"><GraduationCap size={19} className="text-[#0D9488]" /> Affiliation institutionnelle</h2>
        <p className="text-xs leading-relaxed text-slate-600">Saisissez les identifiants exacts de votre université, faculté et programme, tels qu’ils apparaissent dans le référentiel de votre établissement. Aucun établissement ou cursus fictif n’est proposé.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {field('reg-university', 'ID université', universityId, setUniversityId, 'Identifiant institutionnel')}
          {field('reg-faculty', 'ID faculté', facultyId, setFacultyId, 'Identifiant faculté')}
          {field('reg-program', 'ID filière / programme', programId, setProgramId, 'Identifiant du programme')}
          {field('reg-level', 'Niveau', level, setLevel, 'Ex. niveau officiel de cursus')}
        </div>
      </section>
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900"><ShieldCheck size={18} className="text-[#1E3A8A]" /> Sécurité du compte</h2>
        <div className="grid gap-3 sm:grid-cols-2"><div><label htmlFor="reg-password" className={authLabelClass}>Mot de passe (8 caractères minimum)</label><input id="reg-password" type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} className={authInputClass} /></div><div><label htmlFor="reg-confirm" className={authLabelClass}>Confirmer le mot de passe</label><input id="reg-confirm" type="password" autoComplete="new-password" required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className={authInputClass} /></div></div>
      </section>
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs leading-relaxed text-blue-950"><Buildings size={16} className="mr-1 inline" /> Le rôle étudiant et le statut pending sont imposés par Firestore Rules. L’administration doit valider votre profil; aucun rôle privilégié n’est attribuable ici.</div>
      <button type="submit" disabled={!firebaseConfigured || loading} className={authButtonClass}>{loading ? <><CircleNotch className="h-4 w-4 animate-spin" />Création du profil campus…</> : <>Créer ma demande d’accès<GraduationCap size={18} /></>}</button>
    </form>
  </AuthShell>
}
