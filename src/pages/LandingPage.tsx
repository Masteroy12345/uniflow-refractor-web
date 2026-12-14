import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Globe2, GraduationCap, Sparkles } from 'lucide-react'
import { LandingNavbar, LandingFooter } from '../components/layout/LandingLayout'
import { useUserRole } from '../utils/userRole'

const modules = [
  { icon: '/icons/nav/courses.png', title: 'Cours & ressources', text: 'Retrouvez les contenus pédagogiques et les ressources utiles à vos études.' },
  { icon: '/icons/nav/schedule.png', title: 'Emploi du temps', text: 'Gardez vos cours, échéances et temps forts du campus à portée de main.' },
  { icon: '/icons/nav/students.png', title: 'Vie étudiante', text: 'Un espace accueillant pour les étudiants et les communautés de l’université.' },
  { icon: '/icons/nav/messages.png', title: 'Communication', text: 'Les informations importantes et les échanges au même endroit.' },
]

const pillars = [
  { icon: '/icons/nav/structure.png', title: 'Une université mieux organisée', text: 'Des repères clairs pour naviguer entre les services, les cours et la vie du campus.' },
  { icon: '/icons/nav/coordination.png', title: 'Des équipes coordonnées', text: 'Des outils qui rapprochent les étudiants, les enseignants et les équipes universitaires.' },
  { icon: '/icons/nav/dashboard.png', title: 'Une vue d’ensemble', text: 'Les informations essentielles réunies dans une expérience simple et cohérente.' },
]

const faqs = [
  { q: 'À qui s’adresse UniFlow ?', a: 'UniFlow est pensé pour la communauté de l’Université de Yaoundé I : étudiants, enseignants et équipes administratives.' },
  { q: 'Comment accéder à mon espace ?', a: 'Utilisez le bouton « Accéder au portail » pour vous connecter. Une fois connecté, le bouton vous conduit directement à votre espace.' },
  { q: 'Quels services puis-je retrouver ?', a: 'UniFlow rassemble les principaux repères de la vie universitaire : cours, ressources, emploi du temps, communication et services du campus.' },
  { q: 'Où obtenir de l’aide ?', a: 'Consultez les informations disponibles dans votre espace ou rapprochez-vous des équipes de l’Université de Yaoundé I.' },
]

export default function LandingPage() {
  const { currentUser, isSessionReady } = useUserRole()
  const isConnected = isSessionReady && currentUser.email !== '—'
  const destination = isConnected ? '/app' : '/login'
  const actionLabel = isConnected ? 'Ouvrir mon espace' : 'Accéder au portail'

  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      <LandingNavbar />
      <main>
        <section className="relative isolate overflow-hidden bg-[#f7f9ff] px-5 pb-20 pt-24 dark:bg-[#0b1120] sm:px-8 sm:pb-28 sm:pt-28 lg:px-12 lg:pt-32">
          <div className="pointer-events-none absolute -right-36 -top-20 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#1E3A8A]/10 blur-3xl dark:bg-blue-500/10" />
          <div className="pointer-events-none absolute -bottom-48 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#0D9488]/10 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.93fr_1.07fr] lg:gap-8">
            <div className="relative z-10">
              <div className="mwg-trim inline-flex max-w-full items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1E3A8A] shadow-sm dark:border-blue-400/20 dark:bg-slate-900/70 dark:text-blue-200">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#0D9488]" /> Université de Yaoundé I
              </div>
              <p className="mwg-trim mt-8 flex items-center gap-2 text-sm font-bold tracking-wide text-[#0D9488]"><Sparkles className="h-4 w-4" /> KERNEL FORGE présente</p>
              <h1 className="mwg-fluid-hero mt-4 max-w-2xl font-black tracking-[-0.045em] text-[#1E3A8A] dark:text-white">Le campus avance, <span className="text-[#0D9488]">ensemble.</span></h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">UniFlow réunit les essentiels de la vie universitaire dans un espace clair, accessible et conçu pour la communauté de l’Université de Yaoundé I.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to={destination} className="mwg-trim inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#1E3A8A] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-950/15 transition hover:-translate-y-0.5 hover:bg-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]">
                  {actionLabel}<ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#decouvrir" className="mwg-trim inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white/80 px-6 py-4 text-sm font-bold text-slate-700 transition hover:border-[#0D9488] hover:text-[#0D9488] dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200">
                  Découvrir UniFlow<ArrowDown className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
                <span className="mwg-trim inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#0D9488]" />Pensé pour le campus</span>
                <span className="mwg-trim inline-flex items-center gap-2"><Globe2 className="h-4 w-4 text-[#F59E0B]" />Une expérience connectée</span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-3xl lg:-mr-8">
              <div className="absolute inset-x-10 bottom-5 top-10 rounded-[2.5rem] bg-gradient-to-br from-blue-200/50 via-white/20 to-teal-200/50 blur-2xl dark:from-blue-900/30 dark:to-teal-900/30" />
              <img src="/illustrations/landing-hero-duo.webp" alt="Archlord et Uni accueillent la communauté UniFlow" fetchPriority="high" className="relative z-10 h-auto w-full drop-shadow-[0_28px_35px_rgba(30,58,138,0.16)]" />
              <div className="absolute bottom-4 left-2 z-20 hidden max-w-[15rem] rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 sm:block">
                <p className="mwg-trim text-xs font-bold uppercase tracking-wider text-[#0D9488]">Une seule communauté</p>
                <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">Des parcours qui rapprochent le campus.</p>
              </div>
              <div className="absolute right-2 top-8 z-20 hidden items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50/95 px-4 py-3 text-sm font-bold text-amber-950 shadow-lg dark:border-amber-300/20 dark:bg-amber-950/80 dark:text-amber-100 sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />La vie universitaire, en mouvement
              </div>
            </div>
          </div>
        </section>

        <section id="decouvrir" className="mwg-defer scroll-mt-20 bg-white px-5 py-20 dark:bg-[#0f172a] sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mwg-trim text-sm font-bold uppercase tracking-[0.16em] text-[#0D9488]">Un campus, un espace</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-[#1E3A8A] dark:text-white sm:text-4xl">Tout ce qui fait avancer vos études.</h2>
              </div>
              <p className="max-w-md text-base leading-7 text-slate-600 dark:text-slate-300">Des outils utiles, organisés autour de vos usages et de votre quotidien à l’université.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {modules.map((item, index) => <article key={item.title} className="group rounded-3xl border border-slate-200 bg-[#fbfcff] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5 dark:border-slate-800 dark:bg-[#131c31] dark:hover:border-blue-800">
                <div className="flex items-start justify-between">
                  <div className="flex h-[4.25rem] w-[4.25rem] items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700"><img src={item.icon} alt="" className="h-12 w-12 object-contain" loading="lazy" /></div>
                  <span className="mwg-trim pt-2 text-xs font-bold tracking-widest text-slate-400">0{index + 1}</span>
                </div>
                <h3 className="mt-7 text-lg font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.text}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section className="mwg-defer overflow-hidden bg-[#f7f9ff] px-5 py-20 dark:bg-[#0b1120] sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="mwg-trim text-sm font-bold uppercase tracking-[0.16em] text-[#0D9488]">Au cœur de l’expérience</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#1E3A8A] dark:text-white sm:text-4xl">La technologie au service du lien.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">Un outil universitaire prend tout son sens quand il rend le quotidien plus lisible et facilite la collaboration.</p>
              <Link to={destination} className="mwg-trim mt-7 inline-flex items-center gap-2 font-bold text-[#1E3A8A] transition hover:gap-3 dark:text-blue-300">{actionLabel}<ArrowUpRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {pillars.map((item) => <article key={item.title} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#131c31]">
                <img src={item.icon} alt="" className="h-14 w-14 object-contain" loading="lazy" />
                <h3 className="mt-5 text-base font-extrabold leading-snug text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.text}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section className="mwg-defer bg-white px-5 py-20 dark:bg-[#0f172a] sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="mwg-trim text-sm font-bold uppercase tracking-[0.16em] text-[#0D9488]">À votre rythme</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#1E3A8A] dark:text-white sm:text-4xl">Les réponses, simplement.</h2>
              <p className="mt-4 max-w-sm leading-7 text-slate-600 dark:text-slate-300">Quelques repères pour découvrir UniFlow et commencer votre parcours.</p>
              <div className="mt-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-[#F59E0B] dark:bg-amber-400/10"><img src="/icons/nav/aide.png" alt="" className="h-12 w-12 object-contain" loading="lazy" /></div>
            </div>
            <div className="mwg-accordion space-y-3">
              {faqs.map((faq, index) => <details key={faq.q} className="group rounded-2xl border border-slate-200 bg-white px-5 dark:border-slate-800 dark:bg-[#131c31]" open={index === 0}>
                <summary className="flex min-h-16 items-center justify-between gap-4 py-4 text-left font-bold text-slate-900 dark:text-white"><span>{faq.q}</span><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#1E3A8A] transition group-open:rotate-45 dark:bg-blue-400/10 dark:text-blue-300"><span className="text-xl font-normal leading-none">+</span></span></summary>
                <p className="max-w-3xl border-t border-slate-100 pb-5 pt-4 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:text-slate-300">{faq.a}</p>
              </details>)}
            </div>
          </div>
        </section>

        <section className="mwg-defer px-5 pb-20 dark:bg-[#0b1120] sm:px-8 sm:pb-24 lg:px-12">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#1E3A8A] px-7 py-12 text-center text-white sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border-[40px] border-white/5" />
            <div className="pointer-events-none absolute -bottom-40 left-10 h-72 w-72 rounded-full bg-[#0D9488]/40 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <p className="mwg-trim text-sm font-bold uppercase tracking-[0.16em] text-teal-200">Université de Yaoundé I · KERNEL FORGE</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Votre campus, en un nouvel élan.</h2>
              <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">Retrouvez votre communauté universitaire et les essentiels de votre parcours avec UniFlow.</p>
              <Link to={destination} className="mwg-trim mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#F59E0B] px-7 py-4 text-sm font-extrabold text-[#1e293b] shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{actionLabel}<Check className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  )
}
