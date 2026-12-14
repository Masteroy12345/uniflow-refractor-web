import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  EnvelopeSimple,
  LockKey,
  Eye,
  EyeSlash,
  SignIn,
  CircleNotch,
  ShieldWarning,
  CheckCircle,
} from '@phosphor-icons/react'
import { useAuth } from '../../hooks/useAuth'
import { ActionResultSlot } from '../../components/feedback/ActionResult'
import { AuthShell, authButtonClass, authInputClass, authLabelClass } from './AuthShell'
import { GoogleSignInButton } from '../../components/auth/GoogleSignInButton'
import { getFirebaseWebConfigStatus } from '../../lib/firebaseWeb'

function greeting() {
  const h = new Date().getHours()
  return h < 6 ? 'Bonne nuit' : h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir'
}

export default function LoginPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { login, loginWithGoogle, loading, error, setError } = useAuth()
  const firebaseStatus = getFirebaseWebConfigStatus()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)

  const isIdleTimeout = location.state?.reason === 'idle_timeout'
  const logoutNotice: string | null =
    !isIdleTimeout && typeof location.state?.notice === 'string' ? location.state.notice : null

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!identifier.trim() || !password) {
      setError('Veuillez renseigner vos identifiants.')
      return
    }

    try {
      const res = await login({ email: identifier.trim(), password, accountType: 'UNIVERSITY' })
      const from = (location.state as any)?.from
      const dest = from || (res?.user?.role === 'ADMIN' || res?.user?.isSuperAdmin ? '/admin' : '/app')
      navigate(dest, { replace: true })
      setTimeout(() => {
        if (window.location.pathname === '/login') window.location.href = dest
      }, 100)
    } catch {
      // Le hook useAuth positionne déjà le message dans error.
    }
  }

  return (
    <AuthShell
      title={greeting()}
      subtitle="Connectez-vous à votre espace universitaire UniFlow."
      illustrationSrc="/illustrations/auth-login-duo.webp"
      illustrationAlt="Archlord et Uni vous accueillent sur la page de connexion UniFlow"
      panelTitle="Content de vous revoir."
      panelDescription="Retrouvez vos cours, emplois du temps, devoirs et résultats synchronisés en temps réel."
      footer={
        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm">
          <span className="text-slate-600 dark:text-slate-300">Étudiant sans compte ?</span>
          <Link
            to="/register"
            className="mwg-trim font-bold text-[#1E3A8A] transition-colors hover:text-[#0D9488] hover:underline dark:text-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Inscription universitaire
          </Link>
        </div>
      }
    >
      {logoutNotice && (
        <div role="status" className="mb-4 flex items-start gap-2.5 rounded-2xl border border-teal-200 bg-teal-50 p-3.5 text-teal-900 shadow-xs dark:border-teal-900 dark:bg-teal-950/50 dark:text-teal-100">
          <CheckCircle weight="fill" className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
          <p className="text-xs font-medium leading-relaxed">{logoutNotice}</p>
        </div>
      )}

      {isIdleTimeout && (
        <div role="status" className="mb-4 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-amber-950 shadow-xs dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
          <ShieldWarning weight="fill" className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p className="text-xs font-medium leading-relaxed">Vous avez été déconnecté après un moment d'inactivité, pour protéger votre compte.</p>
        </div>
      )}

      <ActionResultSlot result={error ? { status: 'error', title: 'Connexion refusée', description: error } : null} />
      {!firebaseStatus.configured && <div role="alert" className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100"><strong>Firebase Web n’est pas configuré.</strong><br />Renseignez dans l’environnement de build : {firebaseStatus.missing.join(', ')}. Le fichier Android ne configure pas le client Web.</div>}

      <div className="mb-5 space-y-4">
        <GoogleSignInButton
          onClick={() => void loginWithGoogle().catch(() => undefined)}
          disabled={!firebaseStatus.configured}
          loading={loading}
          label="Continuer avec Google"
        />
        <div className="relative flex items-center justify-center">
          <div className="w-full border-t border-slate-200 dark:border-[#23314D]" />
          <span className="mwg-trim whitespace-nowrap bg-white px-3 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:bg-[#111A2D] dark:text-slate-400">
            ou avec e-mail
          </span>
          <div className="w-full border-t border-slate-200 dark:border-[#23314D]" />
        </div>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label htmlFor="login-identifier" className={authLabelClass}>Adresse email ou identifiant universitaire</label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              <EnvelopeSimple weight="duotone" className="h-4.5 w-4.5" />
            </span>
            <input
              id="login-identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
              placeholder="prenom.nom@universite.cm ou email"
              className={`${authInputClass} pl-10`}
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="login-password" className={authLabelClass.replace('mb-1.5', '')}>Mot de passe</label>
            <Link to="/mot-de-passe-oublie" className="mwg-trim text-xs font-semibold text-slate-600 transition-colors hover:text-[#1E3A8A] dark:text-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1E3A8A]">
              Mot de passe oublié ?
            </Link>
          </div>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              <LockKey weight="duotone" className="h-4.5 w-4.5" />
            </span>
            <input
              id="login-password"
              type={showPwd ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••••••"
              className={`${authInputClass} pl-10 pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              aria-label={showPwd ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition-colors hover:text-slate-900 focus-visible:outline dark:text-slate-400 dark:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
            >
              {showPwd ? <EyeSlash weight="bold" className="h-4 w-4" /> : <Eye weight="bold" className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 text-xs">
          <label className="flex cursor-pointer select-none items-center gap-2 text-slate-700 dark:text-slate-200">
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="h-4 w-4 cursor-pointer rounded-md border-slate-300 accent-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/30" />
            <span className="font-medium">Garder ma session active</span>
          </label>
        </div>

        <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className={`${authButtonClass} mt-2`}>
          {loading ? <><CircleNotch weight="bold" className="h-4 w-4 animate-spin" /><span>Connexion en cours…</span></> : <><span>Se connecter</span><SignIn weight="bold" className="h-4 w-4" /></>}
        </motion.button>
      </form>
    </AuthShell>
  )
}
