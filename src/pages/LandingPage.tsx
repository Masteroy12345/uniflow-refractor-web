import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, BookOpen, CalendarDays, ChevronDown, GraduationCap, MessageSquare,
  ShieldCheck, Users, Wifi, CircleHelp, ClipboardList, Cloud, Database, Laptop,
} from 'lucide-react'
import { LandingNavbar, LandingFooter } from '../components/layout/LandingLayout'
import { useUserRole } from '../utils/userRole'

const targetAreas = [
  {
    icon: BookOpen,
    title: 'Ressources académiques',
    description: 'Cours, devoirs et informations pédagogiques font partie du périmètre envisagé pour les espaces campus.',
  },
  {
    icon: CalendarDays,
    title: 'Organisation des études',
    description: 'Le projet vise à réunir les repères de calendrier et d’organisation utiles à la communauté universitaire.',
  },
  {
    icon: Users,
    title: 'Espaces par profil',
    description: 'Des parcours adaptés aux étudiants, enseignants et équipes administratives sont prévus dans la cible.',
  },
  {
    icon: MessageSquare,
    title: 'Communication campus',
    description: 'Les besoins de communication entre les acteurs du campus sont pris en compte dans le périmètre cible.',
  },
]

const faqs = [
  {
    q: 'UniFlow est-il déjà entièrement opérationnel pour mon campus ?',
    a: 'Non. La migration vers une configuration campus avec Firebase est en cours. La disponibilité des espaces et de leurs fonctions dépend du raccordement et des vérifications propres à chaque campus.',
  },
  {
    q: 'Les données et compteurs affichés sur cette page sont-ils réels ?',
    a: 'Aucun compteur campus n’est affiché ici. Les données ne seront présentées qu’après raccordement Firebase réel et vérification de leur accès ; aucune valeur de démonstration n’est utilisée.',
  },
  {
    q: 'Le mode hors ligne, la synchronisation ou l’émargement QR sont-ils disponibles ?',
    a: 'Ces capacités ne sont pas confirmées comme opérationnelles dans cette migration. Nous ne les présentons pas comme des fonctions disponibles tant que leur mise en service n’a pas été vérifiée.',
  },
  {
    q: 'Où télécharger l’application Android ou ordinateur ?',
    a: 'Cette page ne propose pas de téléchargement APK ou desktop. La disponibilité de versions installables n’est pas confirmée ; la migration campus et la vérification des accès sont en cours.',
  },
  {
    q: 'Comment sont gérées la sécurité et les sauvegardes ?',
    a: 'La configuration effective des règles d’accès, du chiffrement et des sauvegardes n’est pas vérifiée ici. Nous éviterons de présenter ces garanties avant validation de la configuration réellement déployée.',
  },
]

export default function LandingPage() {
  const { authUser, currentUser, isSessionReady } = useUserRole()
  const isConnected = isSessionReady && currentUser.email !== '—'
  const workspacePath = authUser?.role === 'ADMIN' ? '/admin' : '/app'
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-slate-900">
      <LandingNavbar />

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f8fafc] to-[#eff3ff] px-6 pb-20 pt-28 lg:px-12">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wide text-blue-900">
                <GraduationCap className="h-4 w-4" /> Projet de campus numérique
              </span>
              <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                UniFlow, un espace numérique pensé pour le campus
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                UniFlow est en cours de migration vers une configuration campus avec Firebase. Cette page présente le périmètre visé et l’état du chantier, sans faire passer des données de démonstration pour des données réelles.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={workspacePath} className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition hover:bg-blue-800">
                  {isConnected ? 'Ouvrir mon espace' : 'Accéder au portail'} <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#migration" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:text-blue-800">
                  État de la migration
                </a>
              </div>
            </motion.div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-800">
                <Cloud className="h-6 w-6" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-widest text-teal-700">Migration en cours</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Le campus d’abord, les données vérifiées ensuite.</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                La configuration Web Firebase, les règles Firestore et l’accès live n’ont pas été vérifiés ni confirmés comme déployés. Les espaces et données campus ne seront décrits comme actifs qu’après ces vérifications.
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
                <Database className="mt-0.5 h-5 w-5 shrink-0" />
                <span>Firestore est indiqué comme activé par le propriétaire, mais cela ne confirme pas à lui seul le raccordement Web, les règles ou l’accès réel aux données.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white py-16" aria-labelledby="data-status-title">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-teal-50 p-7 text-center shadow-sm sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-800 shadow-sm">
                <ClipboardList className="h-7 w-7" />
              </div>
              <h2 id="data-status-title" className="mt-5 text-2xl font-black tracking-tight sm:text-3xl">Les indicateurs campus attendent le raccordement réel</h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Les cours, séances, comptes, visites et téléchargements ne sont pas comptabilisés sur cette page. Ils ne seront affichés qu’après raccordement Firebase réel et validation de l’accès aux données. Aucune donnée de démonstration n’est présentée.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600">
                <Wifi className="h-4 w-4 text-slate-500" /> Pas de compteur ni de statut « en direct »
              </span>
            </div>
          </div>
        </section>

        <section id="migration" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">Périmètre cible</span>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Des besoins campus, en cours de mise en place</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">Les thèmes ci-dessous décrivent le périmètre visé, pas une liste de fonctions dont la disponibilité serait déjà vérifiée.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {targetAreas.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-800"><Icon className="h-5 w-5" /></div>
                  <h3 className="mt-5 font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
                  <span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">Périmètre cible</span>
                </article>
              ))}
            </div>
            <div className="mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-3 sm:p-7">
              <div className="flex gap-3"><Database className="h-5 w-5 shrink-0 text-blue-700" /><p className="text-sm leading-relaxed text-slate-600"><strong className="text-slate-900">Configuration :</strong> vérifier le raccordement Web à Firebase.</p></div>
              <div className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-blue-700" /><p className="text-sm leading-relaxed text-slate-600"><strong className="text-slate-900">Accès :</strong> examiner les règles et les autorisations déployées.</p></div>
              <div className="flex gap-3"><Laptop className="h-5 w-5 shrink-0 text-blue-700" /><p className="text-sm leading-relaxed text-slate-600"><strong className="text-slate-900">Disponibilité :</strong> confirmer le fonctionnement réel avant d’annoncer les modules.</p></div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-9 text-center">
              <CircleHelp className="mx-auto h-8 w-8 text-blue-800" />
              <h2 className="mt-3 text-3xl font-black tracking-tight">Questions fréquentes</h2>
              <p className="mt-2 text-sm text-slate-600">Ce qui est confirmé — et ce qui reste à vérifier pendant la migration.</p>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div key={faq.q} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-slate-900 sm:text-base">
                      <span>{faq.q}</span><ChevronDown className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">{faq.a}</p></motion.div>}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-teal-800 px-6 py-16 text-center text-white">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-black tracking-tight">Un projet campus en évolution</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">La migration et la validation des services campus précèdent toute annonce de disponibilité ou de statistiques.</p>
            <Link to={workspacePath} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-900 transition hover:bg-blue-50">
              {isConnected ? 'Ouvrir mon espace' : 'Accéder au portail'} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
