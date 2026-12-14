import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CircleNotch, GraduationCap } from '@phosphor-icons/react'
import { useAuth } from '../../hooks/useAuth'
import { ActionResultSlot } from '../../components/feedback/ActionResult'
import { AuthShell, authButtonClass, authInputClass, authLabelClass } from './AuthShell'
import { GoogleSignInButton } from '../../components/auth/GoogleSignInButton'
import { getFirebaseWebConfigStatus } from '../../lib/firebaseWeb'
import {
  CAMPUS_UNIVERSITIES,
  formatLevelOption,
  getFaculty,
  getProgram,
  getUniversity,
} from '../../lib/uy1Catalog'

export default function RegisterPage() {
  const { register, loginWithGoogle, loading, error, setError } = useAuth()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [studentNumber, setStudentNumber] = useState('')

  const [universityId, setUniversityId] = useState(CAMPUS_UNIVERSITIES[0].id)
  const [facultyId, setFacultyId] = useState(CAMPUS_UNIVERSITIES[0].faculties[0].id)
  const [programId, setProgramId] = useState(CAMPUS_UNIVERSITIES[0].faculties[0].programs[0].id)
  const [level, setLevel] = useState(CAMPUS_UNIVERSITIES[0].faculties[0].programs[0].levels[0])

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const firebaseConfigured = getFirebaseWebConfigStatus().configured

  const selectedUniversity = getUniversity(universityId)
  const selectedFaculty = getFaculty(universityId, facultyId)
  const selectedProgram = getProgram(universityId, facultyId, programId)

  const handleUniversityChange = (nextUnivId: string) => {
    const univ = getUniversity(nextUnivId)
    const fac = univ.faculties[0]
    const prog = fac.programs[0]
    setUniversityId(univ.id)
    setFacultyId(fac.id)
    setProgramId(prog.id)
    setLevel(prog.levels[0])
  }

  const handleFacultyChange = (nextFacId: string) => {
    const fac = getFaculty(universityId, nextFacId)
    const prog = fac.programs[0]
    setFacultyId(fac.id)
    setProgramId(prog.id)
    setLevel(prog.levels[0])
  }

  const handleProgramChange = (nextProgId: string) => {
    const prog = getProgram(universityId, facultyId, nextProgId)
    setProgramId(prog.id)
    setLevel(prog.levels[0])
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    if (password !== confirmPassword) {
      setError('Les deux mots de passe ne correspondent pas.')
      return
    }
    if (password.length < 8) {
      setError('Le mot de passe doit comporter au moins 8 caractères.')
      return
    }
    if (!studentNumber.trim()) {
      setError('Veuillez indiquer votre matricule étudiant officiel.')
      return
    }
    try {
      await register({
        email,
        password,
        firstName,
        lastName,
        accountType: 'UNIVERSITY',
        role: 'STUDENT',
        studentNumber,
        universityId,
        facultyId,
        programId,
        level,
      })
    } catch {
      /* useAuth exposes the actionable Firebase error */
    }
  }

  return (
    <AuthShell
      title="Créer un compte étudiant"
      subtitle="Inscrivez-vous rapidement avec Google ou avec votre adresse e-mail universitaire."
      illustrationSrc="/illustrations/auth-register-duo.webp"
      illustrationAlt="Archlord et Uni vous souhaitent la bienvenue pour votre inscription sur UniFlow"
      panelTitle="Bienvenue sur le campus UniFlow."
      panelDescription="Sélectionnez votre faculté, votre filière et votre niveau à l’Université de Yaoundé I."
      maxWidth="max-w-lg"
      footer={
        <span>
          Déjà inscrit ?{' '}
          <Link to="/login" className="mwg-trim font-semibold text-[#1E3A8A] hover:text-[#0D9488] hover:underline dark:text-blue-300">
            Se connecter
          </Link>
        </span>
      }
    >
      {!firebaseConfigured && (
        <div role="alert" className="mb-5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
          <strong>Configuration Firebase Web requise.</strong> Renseignez les variables VITE_FIREBASE_* avant l’inscription.
        </div>
      )}

      <ActionResultSlot result={error ? { status: 'error', title: 'Inscription impossible', description: error } : null} />

      <div className="mb-6 space-y-2.5">
        <GoogleSignInButton
          onClick={() => void loginWithGoogle().catch(() => undefined)}
          disabled={!firebaseConfigured}
          loading={loading}
          label="S’inscrire directement avec Google"
        />
        <p className="text-center text-xs text-slate-500 dark:text-slate-400">
          Après la connexion Google, vous pourrez renseigner votre faculté, filière, niveau et matricule étudiant.
        </p>
      </div>

      <div className="relative mb-6 flex items-center justify-center">
        <div className="w-full border-t border-slate-200 dark:border-[#23314D]" />
        <span className="mwg-trim whitespace-nowrap bg-white px-3 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:bg-[#111A2D] dark:text-slate-400">
          ou avec e-mail
        </span>
        <div className="w-full border-t border-slate-200 dark:border-[#23314D]" />
      </div>

      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-first" className={authLabelClass}>Prénom</label>
            <input id="reg-first" required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Prénom" autoComplete="given-name" className={authInputClass} />
          </div>
          <div>
            <label htmlFor="reg-last" className={authLabelClass}>Nom</label>
            <input id="reg-last" required value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Nom" autoComplete="family-name" className={authInputClass} />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-email" className={authLabelClass}>Adresse e-mail</label>
            <input id="reg-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nom@universite.cm" autoComplete="email" className={authInputClass} />
          </div>
          <div>
            <label htmlFor="reg-student-number" className={authLabelClass}>Matricule officiel</label>
            <input
              id="reg-student-number"
              required
              value={studentNumber}
              onChange={(event) => setStudentNumber(event.target.value.trimStart())}
              placeholder="Ex. 23V2011"
              className={`${authInputClass} font-mono`}
            />
          </div>
        </div>

        {/* Sélecteurs stricts en cascade (UY1) — aucune saisie libre */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-university" className={authLabelClass}>Université</label>
            <select
              id="reg-university"
              value={universityId}
              onChange={(e) => handleUniversityChange(e.target.value)}
              className={`${authInputClass} cursor-pointer`}
            >
              {CAMPUS_UNIVERSITIES.map((u) => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="reg-faculty" className={authLabelClass}>Faculté / École</label>
            <select
              id="reg-faculty"
              value={facultyId}
              onChange={(e) => handleFacultyChange(e.target.value)}
              className={`${authInputClass} cursor-pointer`}
            >
              {selectedUniversity.faculties.map((f) => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="reg-program" className={authLabelClass}>Filière / Programme</label>
            <select
              id="reg-program"
              value={programId}
              onChange={(e) => handleProgramChange(e.target.value)}
              className={`${authInputClass} cursor-pointer`}
            >
              {selectedFaculty.programs.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="reg-level" className={authLabelClass}>Niveau</label>
            <select
              id="reg-level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className={`${authInputClass} cursor-pointer`}
            >
              {selectedProgram.levels.map((lv) => (
                <option key={lv} value={lv}>{formatLevelOption(lv)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-password" className={authLabelClass}>Mot de passe (8 caractères minimum)</label>
            <input
              id="reg-password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={authInputClass}
            />
          </div>
          <div>
            <label htmlFor="reg-confirm" className={authLabelClass}>Confirmer le mot de passe</label>
            <input
              id="reg-confirm"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className={authInputClass}
            />
          </div>
        </div>

        <button type="submit" disabled={!firebaseConfigured || loading} className={`${authButtonClass} mt-2`}>
          {loading ? (
            <>
              <CircleNotch className="h-4 w-4 animate-spin" />
              Création du profil…
            </>
          ) : (
            <>
              Créer mon compte étudiant
              <GraduationCap size={18} />
            </>
          )}
        </button>
      </form>
    </AuthShell>
  )
}
