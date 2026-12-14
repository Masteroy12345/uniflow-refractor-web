import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap } from 'lucide-react'
import { LandingFooter, LandingNavbar } from '../components/layout/LandingLayout'

const modules = [
  { icon: '/icons/nav/courses.png', title: 'Cours & ressources', text: 'Retrouvez cours, devoirs, documents et ressources de votre filière dans un espace organisé.' },
  { icon: '/icons/nav/schedule.png', title: 'Emploi du temps', text: 'Consultez les séances, salles et horaires adaptés à votre niveau et à votre parcours.' },
  { icon: '/icons/nav/students.png', title: 'Un espace par profil', text: 'Des outils adaptés aux étudiants, délégués, enseignants et équipes administratives.' },
  { icon: '/icons/nav/messages.png', title: 'Vie de campus', text: 'Les annonces et échanges utiles restent accessibles au même endroit.' },
]
const steps = [
  { icon: '/icons/nav/inscriptions.png', title: 'Créez votre compte', text: 'Inscrivez-vous par e-mail ou avec Google, puis renseignez votre profil.' },
  { icon: '/icons/nav/structure.png', title: 'Choisissez votre parcours', text: 'Sélectionnez votre faculté, votre filière et votre niveau.' },
  { icon: '/icons/nav/dashboard.png', title: 'Entrez dans votre espace', text: 'Accédez à vos cours, horaires, annonces et ressources de campus.' },
]

export default function PresentationPage() {
  return <div className="min-h-screen bg-white font-sans text-slate-900 dark:bg-[#0B1120] dark:text-slate-100">
    <LandingNavbar />
    <main>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-blue-50 via-white to-teal-50 px-6 py-20 dark:border-slate-800 dark:from-[#101b36] dark:via-[#0B1120] dark:to-[#102b30] sm:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <span className="mwg-trim inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#1E3A8A] dark:border-blue-900 dark:bg-slate-900/80 dark:text-blue-200"><GraduationCap className="h-4 w-4" /> Présentation d’UniFlow</span>
          <h1 className="mwg-fluid-hero mx-auto mt-7 max-w-4xl font-black tracking-tight text-slate-950 dark:text-white">Le campus de l’Université de Yaoundé I, <span className="text-[#0D9488]">plus simple à vivre.</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">UniFlow réunit les outils essentiels de la vie universitaire — cours, emplois du temps, bibliothèque et services de campus — dans une expérience claire, accessible sur vos appareils.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register" className="mwg-trim inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#1E3A8A] px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-900">Créer un compte étudiant <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/login" className="mwg-trim inline-flex min-h-12 items-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition hover:border-[#0D9488] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">Se connecter</Link>
          </div>
        </div>
      </section>
      <section className="mwg-defer px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <header className="mb-12 max-w-2xl"><span className="mwg-trim rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-[#0D9488] dark:bg-teal-950/60 dark:text-teal-200">Un campus, un espace commun</span><h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">L’essentiel de la vie académique</h2><p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Des outils pensés autour de votre filière et de votre rôle universitaire.</p></header>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{modules.map(item => <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-[#111a2d]"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-blue-50 dark:bg-slate-800"><img src={item.icon} alt="" aria-hidden="true" className="h-12 w-12 object-contain" /></div><h3 className="mt-5 text-lg font-extrabold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.text}</p></article>)}</div>
        </div>
      </section>
      <section className="mwg-defer border-y border-slate-200 bg-slate-50 px-6 py-20 dark:border-slate-800 dark:bg-[#0e1728] sm:py-24"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><span className="mwg-trim rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-800 dark:bg-amber-950/60 dark:text-amber-200">En trois étapes</span><h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">Votre espace, prêt à explorer.</h2><p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Configurez votre profil et retrouvez les ressources de votre communauté universitaire.</p></div><div className="space-y-4">{steps.map((s, i) => <article key={s.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111a2d]"><div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-slate-50 dark:bg-slate-800"><img src={s.icon} alt="" aria-hidden="true" className="h-11 w-11 object-contain" /></div><div><p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">Étape {i + 1}</p><h3 className="mt-1 font-extrabold">{s.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{s.text}</p></div></article>)}</div></div></section>
      <section className="mwg-defer px-6 py-20"><div className="mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] p-8 text-center text-white sm:p-14"><img src="/icons/nav/courses.png" alt="" aria-hidden="true" className="mx-auto h-16 w-16 object-contain"/><p className="mwg-trim mt-4 text-xs font-bold uppercase tracking-[.2em] text-teal-100">Conçu à Yaoundé I</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Un projet KERNEL FORGE, pour la vie de campus.</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-50">Découvrez l’équipe étudiante qui construit UniFlow et rejoignez votre espace universitaire.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/register" className="mwg-trim inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#1E3A8A]">Commencer <ArrowRight className="h-4 w-4"/></Link><Link to="/teams" className="mwg-trim inline-flex min-h-12 items-center rounded-xl border border-white/40 px-6 py-3 text-sm font-bold text-white">Découvrir l’équipe</Link></div></div></section>
    </main><LandingFooter />
  </div>
}
