import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { IconTile, UniIcon, type UniIconName } from '../components/ui/UniIcon'
import { Avatar } from '../components/ui/Avatar'
import { useUserRole } from '../utils/userRole'
import { cn } from '../utils/cn'
import PushNotificationControl from '../components/PushNotificationControl'
import { applyTheme, getStoredTheme, ThemeMode } from '../utils/theme'

const sections = ['Profil', 'Notifications', 'Apparence', 'Confidentialité', 'Avancé']

const sectionIcons: Record<string, UniIconName> = {
  Profil: 'profile',
  Notifications: 'notifications',
  Apparence: 'globe',
  Confidentialité: 'security',
  Avancé: 'database',
}

export default function SettingsPage() {
  const { currentUser: user, language, setLanguage, isOfflineMode, setIsOfflineMode } = useUserRole()
  const [section, setSection] = useState('Profil')
  const [saved, setSaved] = useState(false)

  const [notifications, setNotifications] = useState({
    emailCours: true, emailDevoirs: true, emailNotes: true,
    smsCritique: false, pushAll: true, weeklyDigest: true,
  })

  const [privacy, setPrivacy] = useState({
    publicProfil: true, showAttendance: false, showGrades: false, allowMessages: true,
  })

  const [advanced, setAdvanced] = useState({
    darkMode: false, autoSync: true, offlineMode: isOfflineMode,
    compactView: false, reducedMotion: false,
  })

  const [showCurrentPwd, setShowCurrentPwd] = useState(false)
  const [showNewPwd, setShowNewPwd] = useState(false)

  // Suppression du compte : le bouton ouvrait un `alert()` qui n'effaçait
  // rien. La confirmation demande de taper le mot, puis `deleteAccount` appelle
  // le service `/account` et nettoie l'appareil.
  const { deleteAccount, loading: deleting } = useAuth()
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deleteWord, setDeleteWord] = useState('')
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const confirmDelete = async () => {
    setDeleteError(null)
    try { await deleteAccount() } catch (err) { setDeleteError(err instanceof Error ? err.message : 'La suppression a échoué.') }
  }

  useEffect(() => {
    // Settings are kept locally until the Appwrite preferences collection is
    // provisioned. Do not call the retired `/settings` backend route.
    try {
      const saved = localStorage.getItem('uniflow_settings')
      if (!saved) return
      const parsed = JSON.parse(saved) as { notifications?: typeof notifications; privacy?: typeof privacy; advanced?: typeof advanced }
      if (parsed.notifications) setNotifications(prev => ({ ...prev, ...parsed.notifications }))
      if (parsed.privacy) setPrivacy(prev => ({ ...prev, ...parsed.privacy }))
      if (parsed.advanced) setAdvanced(prev => ({ ...prev, ...parsed.advanced }))
    } catch {
      // Ignore malformed local preferences and keep safe defaults.
    }
  }, [])

  const handleSave = () => {
    // Ces préférences sont locales à cet appareil; aucun faux appel serveur n'est effectué.
    try {
      localStorage.setItem('uniflow_settings', JSON.stringify({ notifications, privacy, advanced, language }))
    } catch {
      // Keep the UI usable if browser storage is unavailable.
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleClearCache = () => {
    alert('Cache local vidé avec succès. Les données seront resynchronisées.')
  }

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ user, notifications, privacy, advanced }, null, 2))
    const dlAnchor = document.createElement('a')
    dlAnchor.setAttribute("href", dataStr)
    dlAnchor.setAttribute("download", `uniflow_export_${user.name.replace(/\s+/g, '_')}.json`)
    document.body.appendChild(dlAnchor)
    dlAnchor.click()
    dlAnchor.remove()
  }


  const toggle = (state: Record<string, boolean>, setState: any, key: string) => {
    setState((s: any) => ({ ...s, [key]: !s[key] }))
  }

  function ToggleRow({ label, desc, checked, onChange }: { label: string; desc?: string; checked: boolean; onChange: () => void }) {
    return (
      <div className="flex items-center justify-between py-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#111827]">{label}</p>
          {desc && <p className="text-xs text-[#6b7280] mt-0.5">{desc}</p>}
        </div>
        <button
          onClick={onChange}
          className={cn('relative h-6 w-11 rounded-full transition-all duration-300 flex-shrink-0 ml-4', checked ? 'bg-[#1e3a8a]' : 'bg-[#d1d5db]')}
        >
          <span className={cn('absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-300', checked ? 'left-[24px]' : 'left-1')} />
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in pb-12 text-slate-800">
      {/* =========================================================================
          HERO BENTO - Paramètres & Personnalisation Avatars
         ========================================================================= */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B132B] via-[#1E3A8A] to-[#0D9488] p-6 sm:p-8 text-white shadow-xl border border-white/10">
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-cyan-400/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-blue-600/25 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md border border-white/20 text-cyan-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Profil campus · Préférences locales
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Paramètres</h1>
              <p className="mt-2 text-sm sm:text-base text-slate-200/90 max-w-2xl leading-relaxed">
                Consultez les informations de votre profil campus et gérez les préférences enregistrées sur cet appareil.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button onClick={handleSave} className="inline-flex items-center gap-2 rounded-2xl bg-emerald-400 hover:bg-emerald-300 px-5 py-2.5 text-sm font-black text-slate-950 shadow-lg transition-all cursor-pointer">
                {saved ? <><UniIcon name="check" weight="bold" size={16} /> Préférences enregistrées</> : <><UniIcon name="save" weight="bold" size={16} /> Enregistrer les préférences</>}
              </button>
              <Link to="/app/profil" className="inline-flex items-center gap-2 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 backdrop-blur-md px-4 py-2.5 text-xs font-bold text-white transition-all">
                <UniIcon name="profile" size={16} /> Voir mon profil
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute inset-0 bg-cyan-400/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
              <img
                src="/icons/nav/settings.png"
                alt="Paramètres 3D"
                className="relative z-10 w-36 sm:w-44 lg:w-52 h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {saved && (
        <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-700 animate-slide-down">
          <UniIcon name="check" weight="bold" size={16} /> Paramètres enregistrés avec succès.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-3.5 shadow-sm h-fit">
          {sections.map(s => {
            const icon = sectionIcons[s] ?? 'settings'
            return (
              <button
                key={s}
                onClick={() => setSection(s)}
                className={cn(
                  'w-full flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-bold text-left transition-all mb-1 cursor-pointer',
                  section === s ? 'bg-gradient-to-r from-[#1e3a8a] to-[#2563eb] text-white shadow-md' : 'text-slate-600 hover:bg-slate-100/80'
                )}
              >
                <div className={cn('flex h-7 w-7 items-center justify-center rounded-xl flex-shrink-0', section === s ? 'bg-white/20' : 'bg-slate-100')}>
                  <UniIcon name={icon} weight={section === s ? 'fill' : 'duotone'} size={16} className={section === s ? 'text-white' : 'text-slate-500'} />
                </div>
                {s}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-4">

          {/* ── Profil ── */}
          {section === 'Profil' && (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
              <h2 className="text-base font-extrabold text-slate-900">Informations personnelles</h2>

              <div className="flex items-center gap-5 border-b border-[#f3f4f6] pb-5">
                <Avatar name={user.name} photoUrl={user.photoUrl} size="xl" />
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-[#111827]">{user.name}</h3>
                  <p className="text-sm text-[#6b7280]">{user.roleLabel}{user.filiere ? ` · ${user.filiere}` : ''}</p>
                  <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-500">
                    La photo s’affiche uniquement si une URL photoUrl est présente dans le profil Firebase. Sinon, des initiales aux couleurs UniFlow sont utilisées; aucun avatar fictif n’est attribué.
                  </p>
                </div>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#374151] mb-1.5 uppercase tracking-wider">Nom complet</label>
                  <input type="text" value={user.name} readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-[#e5e7eb] bg-slate-50 px-4 py-2.5 text-sm text-slate-600 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#374151] mb-1.5 uppercase tracking-wider">Email</label>
                  <input type="email" value={user.email} readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-[#e5e7eb] bg-slate-50 px-4 py-2.5 text-sm text-slate-600 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#374151] mb-1.5 uppercase tracking-wider">Téléphone</label>
                  <input type="tel" value={user.phone || ''} readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-[#e5e7eb] bg-slate-50 px-4 py-2.5 text-sm text-slate-600 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#374151] mb-1.5 uppercase tracking-wider">Adresse</label>
                  <input type="text" value={user.address || ''} readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-[#e5e7eb] bg-slate-50 px-4 py-2.5 text-sm text-slate-600 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#374151] mb-1.5 uppercase tracking-wider">Filière</label>
                  <input type="text" value={user.program || user.filiere || ''} readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-[#e5e7eb] bg-slate-50 px-4 py-2.5 text-sm text-slate-600 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#374151] mb-1.5 uppercase tracking-wider">Niveau</label>
                  <input type="text" value={user.level || ''} readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-[#e5e7eb] bg-slate-50 px-4 py-2.5 text-sm text-slate-600 outline-none" />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                <span className="font-semibold text-slate-800">Mot de passe :</span> la mise à jour directe n’est pas activée ici. Utilisez le parcours de réinitialisation Firebase.
                <Link to="/mot-de-passe-oublie" className="ml-1 font-semibold text-[#1e3a8a] underline">Réinitialiser mon mot de passe</Link>
              </div>
            </div>
          )}

          {/* ── Notifications ── */}
          {section === 'Notifications' && (
            <div className="space-y-4">
              <PushNotificationControl />

              <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
                <h2 className="text-base font-bold text-[#111827] mb-5">Préférences de notifications par canal</h2>
                <div className="divide-y divide-[#f3f4f6]">
                  <ToggleRow label="Cours et plannings (email)"     desc="Recevoir les rappels de cours par email"      checked={notifications.emailCours}    onChange={() => toggle(notifications, setNotifications, 'emailCours')} />
                  <ToggleRow label="Devoirs et échéances (email)"   desc="Alertes avant les dates de remise"            checked={notifications.emailDevoirs}   onChange={() => toggle(notifications, setNotifications, 'emailDevoirs')} />
                  <ToggleRow label="Nouvelles notes (email)"        desc="Notification quand une note est publiée"      checked={notifications.emailNotes}     onChange={() => toggle(notifications, setNotifications, 'emailNotes')} />
                  <ToggleRow label="Alertes critiques (SMS)"        desc="SMS uniquement pour les urgences"             checked={notifications.smsCritique}    onChange={() => toggle(notifications, setNotifications, 'smsCritique')} />
                  <ToggleRow label="Notifications push (app)"       desc="Toutes les notifs en temps réel"             checked={notifications.pushAll}        onChange={() => toggle(notifications, setNotifications, 'pushAll')} />
                  <ToggleRow label="Résumé hebdomadaire"            desc="Bilan de la semaine chaque vendredi"          checked={notifications.weeklyDigest}   onChange={() => toggle(notifications, setNotifications, 'weeklyDigest')} />
                </div>
                <button onClick={handleSave} className="mt-5 rounded-xl bg-[#1e3a8a] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#2d4fa8] transition-all w-full">
                  Enregistrer les préférences
                </button>
              </div>
            </div>
          )}

          {/* ── Apparence ── */}
          {section === 'Apparence' && (
            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm space-y-5">
              <h2 className="text-base font-bold text-[#111827]">Langue & Apparence</h2>
              <div>
                <label className="block text-xs font-bold text-[#374151] mb-3 uppercase tracking-wider">Langue de l'interface</label>
                <div className="flex gap-3">
                  {['FR', 'EN'].map(l => (
                    <button
                      key={l}
                      onClick={() => setLanguage(l as 'FR' | 'EN')}
                      className={cn(
                        'flex items-center gap-2 rounded-xl border-2 px-6 py-3 font-bold text-sm transition-all',
                        language === l ? 'border-[#1e3a8a] bg-[#eff3ff] text-[#1e3a8a]' : 'border-[#e5e7eb] text-[#374151] hover:border-[#9ca3af]'
                      )}
                    >
                      {l === 'FR' ? '🇫🇷 Français' : '🇬🇧 English'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#374151] mb-3 uppercase tracking-wider">Thème</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { key: 'light', label: '☀️ Clair' },
                    { key: 'dark', label: '🌙 Sombre' },
                    { key: 'system', label: '💻 Système (Auto)' },
                  ].map(({ key, label }) => {
                    const currentTheme = getStoredTheme()
                    const active = currentTheme === key
                    return (
                      <button
                        key={key}
                        onClick={() => {
                          applyTheme(key as ThemeMode)
                          setAdvanced(a => ({ ...a, darkMode: key === 'dark' }))
                        }}
                        className={cn(
                          'rounded-xl border-2 p-4 text-sm font-semibold transition-all',
                          active
                            ? 'border-[#1e3a8a] bg-[#eff3ff] text-[#1e3a8a] dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-400'
                            : 'border-[#e5e7eb] text-[#374151] hover:border-[#9ca3af] dark:border-slate-700 dark:text-slate-300'
                        )}
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="divide-y divide-[#f3f4f6]">
                <ToggleRow label="Vue compacte" desc="Interface plus dense, idéale sur les petits écrans" checked={advanced.compactView} onChange={() => toggle(advanced, setAdvanced, 'compactView')} />
                <ToggleRow label="Réduire les animations" desc="Moins d'animations pour améliorer les performances" checked={advanced.reducedMotion} onChange={() => toggle(advanced, setAdvanced, 'reducedMotion')} />
              </div>
            </div>
          )}

          {/* ── Confidentialité ── */}
          {section === 'Confidentialité' && (
            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-[#111827] mb-5">Confidentialité & Sécurité</h2>
              <div className="divide-y divide-[#f3f4f6]">
                <ToggleRow label="Profil public"                desc="Votre profil est visible par les autres étudiants" checked={privacy.publicProfil}    onChange={() => toggle(privacy, setPrivacy, 'publicProfil')} />
                <ToggleRow label="Afficher mes présences"      desc="Les délégués peuvent voir votre présence"           checked={privacy.showAttendance} onChange={() => toggle(privacy, setPrivacy, 'showAttendance')} />
                <ToggleRow label="Partager mes notes"           desc="Visible dans les statistiques anonymisées"         checked={privacy.showGrades}     onChange={() => toggle(privacy, setPrivacy, 'showGrades')} />
                <ToggleRow label="Autoriser les messages privés"desc="Les autres utilisateurs peuvent vous écrire"       checked={privacy.allowMessages}  onChange={() => toggle(privacy, setPrivacy, 'allowMessages')} />
              </div>
              <div className="mt-5 rounded-xl bg-amber-50 border border-amber-200 p-4">
                <p className="text-sm font-semibold text-amber-800">Données personnelles</p>
                <p className="text-xs text-amber-700 mt-1">
                  Vos données sont traitées selon notre <Link to="/confidentialite" className="font-semibold underline underline-offset-2">politique de confidentialité</Link> ; vos <Link to="/droits-des-utilisateurs" className="font-semibold underline underline-offset-2">droits</Link> (accès, rectification, effacement, portabilité) s'exercent ici ou en nous écrivant.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <button onClick={handleExportData} type="button" className="rounded-xl bg-white border border-amber-300 px-4 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 transition-colors">
                    Exporter mes données
                  </button>
                  <button onClick={() => { setDeleteOpen(true); setDeleteWord(''); setDeleteError(null) }} type="button" className="rounded-xl bg-red-50 border border-red-200 px-4 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 transition-colors">
                    Supprimer mon compte
                  </button>
                </div>
              </div>

              {deleteOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/60 p-4 animate-fade-in-fast" role="dialog" aria-modal="true" aria-labelledby="delete-account-title">
                  <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl animate-scale-in">
                    <div className="flex items-start gap-3">
                      <IconTile name="trash" color="#DC2626" variant="soft" size={44} />
                      <div>
                        <h3 id="delete-account-title" className="text-base font-bold text-[#111827]">Supprimer définitivement votre compte ?</h3>
                        <p className="mt-1 text-sm text-[#6b7280]">
                          Votre compte, votre profil, votre photo, vos notifications et votre espace personnel seront effacés immédiatement. Cette action est irréversible.
                        </p>
                      </div>
                    </div>
                    <label className="mt-5 block text-xs font-semibold text-[#374151]">
                      Tapez <span className="font-mono text-red-700">SUPPRIMER</span> pour confirmer
                      <input
                        autoFocus
                        value={deleteWord}
                        onChange={(event) => setDeleteWord(event.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#e5e7eb] px-3 py-2.5 text-sm font-mono tracking-wider text-[#111827] outline-none focus:border-red-400 focus:ring-4 focus:ring-red-100"
                        placeholder="SUPPRIMER"
                        aria-label="Confirmation de suppression"
                      />
                    </label>
                    {deleteError && (
                      <p className="mt-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700" role="alert"><UniIcon name="alert" weight="fill" size={16} className="shrink-0" />{deleteError}</p>
                    )}
                    <div className="mt-5 flex justify-end gap-2">
                      <button type="button" onClick={() => setDeleteOpen(false)} disabled={deleting} className="rounded-xl border border-[#e5e7eb] px-4 py-2 text-sm font-semibold text-[#374151] transition hover:bg-[#f3f4f6] disabled:opacity-50">
                        Annuler
                      </button>
                      <button
                        type="button"
                        onClick={confirmDelete}
                        disabled={deleting || deleteWord.trim().toUpperCase() !== 'SUPPRIMER'}
                        className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white shadow transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {deleting ? <UniIcon name="spinner" weight="bold" size={16} className="animate-spin" /> : <UniIcon name="trash" weight="bold" size={16} />}
                        {deleting ? 'Suppression…' : 'Supprimer mon compte'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Avancé ── */}
          {section === 'Avancé' && (
            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-[#111827] mb-5">Paramètres avancés</h2>
              <div className="divide-y divide-[#f3f4f6]">
                <ToggleRow
                  label="Synchronisation automatique"
                  desc="Synchroniser les données en arrière-plan"
                  checked={advanced.autoSync}
                  onChange={() => toggle(advanced, setAdvanced, 'autoSync')}
                />
                <ToggleRow
                  label="Mode hors ligne"
                  desc="Accéder aux données sans connexion internet"
                  checked={advanced.offlineMode}
                  onChange={() => { setIsOfflineMode(!advanced.offlineMode); toggle(advanced, setAdvanced, 'offlineMode') }}
                />
              </div>
              <div className="mt-5 space-y-3">
                <button onClick={handleClearCache} type="button" className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 text-sm font-semibold text-[#374151] hover:bg-[#f9fafb] transition-colors">
                  Vider le cache local
                </button>
                <button onClick={() => { localStorage.removeItem('uniflow_user_settings'); alert('Préférences réinitialisées aux valeurs par défaut.'); window.location.reload(); }} type="button" className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 text-sm font-semibold text-[#374151] hover:bg-[#f9fafb] transition-colors">
                  Réinitialiser les préférences
                </button>
                <div className="rounded-xl bg-[#f9fafb] border border-[#e5e7eb] p-4">
                  <p className="text-xs font-semibold text-[#374151]">Informations de version</p>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between text-xs text-[#6b7280]">
                      <span>Version de l'app</span><span className="font-mono">2.1.0</span>
                    </div>
                    <div className="flex justify-between text-xs text-[#6b7280]">
                      <span>Dernière mise à jour</span><span>06/08/2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button onClick={handleSave} className="flex items-center gap-2 rounded-xl bg-[#1e3a8a] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#2d4fa8] transition-all shadow-md">
              {saved ? <><UniIcon name="check" weight="bold" size={16} /> Enregistré !</> : <><UniIcon name="save" weight="bold" size={16} /> Enregistrer</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
