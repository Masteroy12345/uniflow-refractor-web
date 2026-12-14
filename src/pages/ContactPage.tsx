import { useState } from 'react'
import { 
  Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle2, 
  Copy, ExternalLink, Sparkles, Building2, Globe, Shield
} from 'lucide-react'
import { LandingNavbar, LandingFooter } from '../components/layout/LandingLayout'
import { ArchlordMascot } from '../components/mascot/ArchlordMascot'
import { executeContactMessageAction } from '../lib/appwrite'
import { CONTACT_EMAIL_PRIMARY, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_URL, COVERAGE_LABEL, KERNEL_FORGE_WHATSAPP_GROUP_URL, whatsappUrlWithMessage } from '../lib/contactInfo'

export default function ContactPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('Démo & Déploiement Campus')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [consent, setConsent] = useState(false)
  const [copiedText, setCopiedText] = useState<string | null>(null)

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedText(label)
      setTimeout(() => setCopiedText(null), 2000)
    } catch {
      setSubmitError('La copie n’est pas disponible dans ce navigateur. Vous pouvez sélectionner l’adresse manuellement.')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      await executeContactMessageAction({ fullName, email, subject, message, consent })
      setIsSubmitted(true)
      setFullName('')
      setEmail('')
      setMessage('')
      setConsent(false)
    } catch (error) {
      const body = `Nom : ${fullName}\nEmail : ${email}\nSujet : ${subject}\n\n${message}`
      const mailto = `mailto:${CONTACT_EMAIL_PRIMARY}?subject=${encodeURIComponent(`[UniFlow] ${subject}`)}&body=${encodeURIComponent(body)}`
      setSubmitError('Aucun service d’envoi n’est disponible pour le moment. Votre application de messagerie va préparer le message ; vous pourrez aussi nous joindre sur WhatsApp.')
      window.location.href = mailto
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans selection:bg-[#1e3a8a] selection:text-white">
      <LandingNavbar />

      {/* Hero Header */}
      <section className="mwg-defer mwg-fluid-hero relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 pt-16 pb-14 border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="mwg-trim inline-flex items-center gap-2 rounded-full bg-blue-100 dark:bg-blue-900/50 border border-blue-200 dark:border-blue-700/50 px-4 py-1.5 text-xs font-bold text-[#1e3a8a] dark:text-blue-300 mb-6 shadow-2xs">
            <img src="/icons/nav/aide.png" alt="" aria-hidden="true" className="h-9 w-9 object-contain" />
            Équipe KERNEL FORGE à Votre Écoute
          </span>

          <h1 className="mwg-fluid-hero break-words text-3xl font-black text-slate-900 dark:text-white sm:text-5xl tracking-tight mb-4 leading-tight">
            Contactez <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e3a8a] via-[#2d4fa8] to-[#0d9488] dark:from-blue-400 dark:via-indigo-300 dark:to-teal-300">L'Équipe UniFlow</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Une question sur le déploiement, une demande de démonstration personnalisée ou un projet de partenariat ? Enregistrez votre demande auprès de l’équipe UniFlow.
          </p>

          <div className="mt-8 flex justify-center">
            <ArchlordMascot
              pose="wave"
              size={150}
              bubble={<span>Moi c’est <strong>Archlord</strong>, le fondateur. Le plus rapide pour nous joindre, c’est WhatsApp : on répond nous-mêmes, en général dans la journée.</span>}
              bubbleSide="right"
            />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mwg-defer py-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-3">
                  <img src="/icons/nav/coordination.png" alt="" aria-hidden="true" className="h-10 w-10 object-contain" /> Coordonnées Directes
                </h2>

                <div className="space-y-5">
                  {/* Email Card */}
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-[#111A2D] border border-slate-200 dark:border-slate-800/80 shadow-2xs">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#1e3a8a]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email Général & Support</p>
                      <a href={`mailto:${CONTACT_EMAIL_PRIMARY}`} className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 break-words mt-0.5 hover:text-[#1e3a8a]">{CONTACT_EMAIL_PRIMARY}</a>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 break-words">Support UniFlow · Université de Yaoundé I, Yaoundé</p>
                    </div>
                    <button
                      onClick={() => handleCopy(CONTACT_EMAIL_PRIMARY, 'email')}
                      className="p-2 text-slate-400 hover:text-[#1e3a8a] transition-colors cursor-pointer"
                      title="Copier l'email"
                    >
                      {copiedText === 'email' ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>

                  {/* Phone Card */}
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-[#111A2D] border border-slate-200 dark:border-slate-800/80 shadow-2xs">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Téléphone & WhatsApp</p>
                      <a href={CONTACT_PHONE_URL} className="block text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 break-words mt-0.5 hover:text-[#1e3a8a]">
                        {CONTACT_PHONE_DISPLAY}
                      </a>
                      <a
                        href={whatsappUrlWithMessage('Bonjour KERNEL FORGE, je vous contacte au sujet d’UniFlow.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-semibold text-teal-700 hover:underline"
                      >
                        Écrire sur WhatsApp — facturation et support
                      </a>
                      <a
                        href={KERNEL_FORGE_WHATSAPP_GROUP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block text-[11px] font-semibold text-teal-700 hover:underline"
                      >
                        Rejoindre le groupe WhatsApp KERNEL FORGE
                      </a>
                    </div>
                    <button
                      onClick={() => handleCopy(CONTACT_PHONE_DISPLAY, 'phone')}
                      className="p-2 text-slate-400 hover:text-[#1e3a8a] transition-colors cursor-pointer"
                      title="Copier le numéro"
                    >
                      {copiedText === 'phone' ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>

                  {/* Campus Address */}
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-[#111A2D] border border-slate-200 dark:border-slate-800/80 shadow-2xs">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-800">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Localisation du Projet</p>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">Université de Yaoundé I</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">UY1 · Ngoa-Ekellé, Yaoundé, Cameroun</p>
                    </div>
                  </div>

                  {/* Opening Hours */}
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-[#111A2D] border border-slate-200 dark:border-slate-800/80 shadow-2xs">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Horaires de Permanence</p>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">Lundi — Vendredi</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">08:00 – 17:30 (Heure de Yaoundé / WAT)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mascotte & Quick Links */}
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-teal-50 p-6 flex items-center gap-5 shadow-sm">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white dark:bg-[#111A2D] text-[#1e3a8a] shadow-sm">
                  <Building2 className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">KERNEL FORGE Labs</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    Projet UniFlow développé par KERNEL FORGE, déployé sur le périmètre {COVERAGE_LABEL} (toutes filières, L1 à M1).
                  </p>
                </div>
              </div>

            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2D] p-6 sm:p-10 shadow-lg">
                <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 mb-2">Envoyez-nous un Message</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-8">
                  Remplissez le formulaire ; si l’envoi en ligne est indisponible, votre messagerie préparera un email à {CONTACT_EMAIL_PRIMARY}. Vous pouvez aussi nous écrire sur WhatsApp.
                </p>

                {isSubmitted ? (
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-4 animate-in fade-in duration-300">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mx-auto">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-emerald-900">Message Envoyé avec Succès !</h3>
                    <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto leading-relaxed">
                      Merci pour votre intérêt envers UniFlow. Votre demande sera traitée par l’équipe selon ses disponibilités.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                    >
                      Envoyer un autre message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {submitError && (
                      <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                        {submitError}
                      </div>
                    )}
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">Nom & Prénom *</label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Ex: Prof. MPOUO Alain"
                          className="min-h-11 w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 focus:border-[#1e3a8a] focus:bg-white dark:bg-[#111A2D] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">Adresse Email *</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Ex: mpouo@univ-yaounde1.cm"
                          className="min-h-11 w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 focus:border-[#1e3a8a] focus:bg-white dark:bg-[#111A2D] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">Sujet de la Demande *</label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="min-h-11 w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 focus:border-[#1e3a8a] focus:bg-white dark:bg-[#111A2D] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20 transition-all cursor-pointer"
                      >
                        <option value="Démo & Déploiement Campus">Demande de Démonstration & Déploiement Campus</option>
                        <option value="Support Technique">Support Technique & Assistance</option>
                        <option value="Partenariat & Contribution">Partenariat & Contribution Open Source</option>
                        <option value="Autre">Autre Demande</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">Votre Message *</label>
                      <textarea
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Décrivez votre projet, le nombre d'étudiants concernés ou toute question particulière..."
                        className="min-h-11 w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 focus:border-[#1e3a8a] focus:bg-white dark:bg-[#111A2D] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20 transition-all"
                      />
                    </div>

                    <label className="flex items-start gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                      <input
                        type="checkbox"
                        required
                        checked={consent}
                        onChange={(event) => setConsent(event.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1e3a8a] focus:ring-[#1e3a8a]"
                      />
                      <span>J’accepte que UniFlow enregistre les informations ci-dessus uniquement pour traiter ma demande de contact.</span>
                    </label>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="mwg-trim min-h-11 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1e3a8a] hover:bg-[#2d4fa8] py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-900/20 transition-all active:scale-98 disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          <span>Envoi en cours...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Envoyer le message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  )
}
