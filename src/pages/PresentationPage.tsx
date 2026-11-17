import { Link } from 'react-router-dom'
import {
  ArrowRight, BookOpen, CalendarDays, GraduationCap, MessageSquare,
  Users, Database, ShieldCheck, CircleHelp, ClipboardList, Cloud,
} from 'lucide-react'
import { LandingNavbar, LandingFooter } from '../components/layout/LandingLayout'

const campusScope = [
  {
    icon: BookOpen,
    title: 'Ressources académiques',
    description: 'Le périmètre cible comprend des espaces liés aux cours et aux ressources pédagogiques.',
  },
  {
    icon: CalendarDays,
    title: 'Organisation des études',
    description: 'Le projet vise à rassembler les informations utiles à l’organisation académique du campus.',
  },
  {
    icon: Users,
    title: 'Espaces par profil',
    description: 'Les besoins des étudiants, des enseignants et des équipes administratives orientent la conception.',
  },
  {
    icon: MessageSquare,
    title: 'Vie du campus',
    description: 'La communication et les informations partagées font partie du périmètre envisagé.',
  },
]

const migrationChecks = [
  { icon: Cloud, title: 'Raccordement Firebase Web', text: 'À vérifier dans la configuration de l’application.' },
  { icon: ShieldCheck, title: 'Règles et autorisations', text: 'À examiner et valider avant toute présentation de données campus.' },
  { icon: Database, title: 'Accès réel aux données', text: 'À confirmer sur l’environnement déployé avant d’annoncer des fonctions actives.' },
]

export default function PresentationPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <LandingNavbar />

      <main>
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-blue-50 to-teal-50 px-6 pb-16 pt-28 sm:pb-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="relative mx-auto max-w-5xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-900">
              <GraduationCap className="h-4 w-4" /> Présentation du projet
            </span>
            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">UniFlow, un projet de campus numérique</h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              UniFlow vise à réunir des parcours et des informations utiles à la vie académique. La migration vers une configuration campus avec Firebase est en cours ; cette présentation distingue le périmètre cible de ce qui reste à vérifier.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/login" className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition hover:bg-blue-900">
                Accéder au portail <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/" className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:text-blue-800">
                Retour à l’accueil
              </Link>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">Périmètre campus cible</span>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Les besoins auxquels le projet s’intéresse</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">Ces axes présentent l’intention du projet. Ils ne signifient pas que tous les modules sont déjà disponibles ou activés.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {campusScope.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-800"><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-5 text-base font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
                  <span className="mt-5 inline-flex rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">Objectif de migration</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white px-6 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
                <ClipboardList className="h-4 w-4" /> État de migration
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight">Pas de démonstration présentée comme un service actif</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Le propriétaire indique que Firestore est activé. En revanche, la configuration Web Firebase, les règles et l’accès live n’ont pas été vérifiés ni confirmés comme déployés. La disponibilité des données et modules campus reste donc à confirmer.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Aucun chiffre, état de présence, lien de téléchargement ou aperçu fonctionnel n’est présenté ici comme une preuve de fonctionnement réel.
              </p>
            </div>
            <div className="space-y-3">
              {migrationChecks.map(({ icon: Icon, title, text }, index) => (
                <div key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-800 shadow-sm"><Icon className="h-5 w-5" /></div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Vérification {index + 1}</p>
                    <h3 className="mt-1 font-extrabold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-teal-900 p-8 text-white shadow-xl sm:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <CircleHelp className="mx-auto h-9 w-9 text-teal-200" />
              <h2 className="mt-5 text-3xl font-black tracking-tight">Une migration, pas une promesse de produit fini</h2>
              <p className="mt-4 text-sm leading-relaxed text-blue-100 sm:text-base">
                Les fonctions comme le mode hors ligne, la synchronisation, l’émargement QR, la visioconférence, les téléchargements Android ou desktop et les garanties de sécurité ne sont pas affirmées comme disponibles dans cette présentation. Leur état devra être établi à partir de l’application et de la configuration effectivement vérifiées.
              </p>
              <Link to="/" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-900 transition hover:bg-blue-50">
                Revenir à la page d’accueil <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
