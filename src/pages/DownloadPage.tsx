import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, Check, Download, Globe2, ShieldCheck, Sparkles } from 'lucide-react'
import { LandingNavbar, LandingFooter } from '../components/layout/LandingLayout'
import { useUserRole } from '../utils/userRole'

export const OFFICIAL_DOWNLOADS = {
  android: {
    platform: 'Android',
    version: 'v1.0.0',
    fileName: 'uniflow-android.apk',
    sizeLabel: '87,2 Mo',
    url: 'https://github.com/Masteroy12345/uniflow-refractor-mobile/releases/latest/download/uniflow-android.apk',
    iconSrc: '/icons/nav/courses.png',
    requirements: 'Android 8.0+ · ARM64',
    description: 'Vos cours, votre emploi du temps et vos devoirs, disponibles même lorsque le réseau vous fait défaut.',
  },
  windows: {
    platform: 'Windows',
    version: 'v1.0.0',
    fileName: 'UniFlow-Windows-Setup.exe',
    sizeLabel: '21,5 Mo',
    url: 'https://github.com/Masteroy12345/uniflow-refractor-desktop/releases/latest/download/UniFlow-Windows-Setup.exe',
    iconSrc: '/icons/nav/dashboard.png',
    requirements: 'Windows 10 / 11 · 64 bits',
    description: 'Une application de bureau rapide et familière, pensée pour votre quotidien universitaire.',
  },
  linux: {
    platform: 'Linux',
    version: 'v1.0.0',
    fileName: 'uniflow-linux.deb',
    sizeLabel: '20,6 Mo',
    url: 'https://github.com/Masteroy12345/uniflow-refractor-desktop/releases/latest/download/uniflow-linux.deb',
    iconSrc: '/icons/nav/structure.png',
    requirements: 'Debian / Ubuntu · x64',
    description: 'Le paquet officiel pour Debian, Ubuntu et les distributions compatibles avec le format .deb.',
  },
} as const

const INSTALL_STEPS = [
  { title: 'Choisissez votre plateforme', detail: 'Téléchargez le fichier officiel qui correspond à votre appareil.' },
  { title: 'Installez UniFlow', detail: 'Ouvrez le fichier téléchargé et suivez les étapes affichées par votre système.' },
  { title: 'Retrouvez votre espace', detail: 'Connectez-vous avec votre compte pour accéder à vos cours et à votre campus.' },
]

export default function DownloadPage() {
  const { currentUser, isSessionReady } = useUserRole()
  const isConnected = isSessionReady && currentUser.email !== '—'
  const platforms = [OFFICIAL_DOWNLOADS.android, OFFICIAL_DOWNLOADS.windows, OFFICIAL_DOWNLOADS.linux]

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f7f9fd] font-sans text-slate-900 dark:bg-[#090f1d] dark:text-slate-100">
      <LandingNavbar />

      <main>
        <section className="relative isolate overflow-hidden bg-[#1E3A8A] px-5 py-14 text-white sm:px-8 sm:py-20 lg:py-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_15%,rgba(13,148,136,0.65),transparent_38%),linear-gradient(135deg,#1E3A8A_15%,#172554_100%)]" />
          <div aria-hidden="true" className="absolute -right-20 top-10 -z-10 h-72 w-72 rounded-full border border-white/10 sm:right-10 sm:h-96 sm:w-96" />
          <div className="mwg-fluid-hero mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div className="py-2">
              <span className="mwg-trim inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold tracking-wide text-teal-100 backdrop-blur">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#5eead4]" />
                <span>Des téléchargements officiels, en toute confiance</span>
              </span>
              <h1 className="mwg-fluid-hero mt-6 max-w-2xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                UniFlow, partout où vos études vous emmènent.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
                Sur mobile, ordinateur ou navigateur : choisissez votre façon d’étudier. Chaque téléchargement mène directement à la release officielle UniFlow.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#downloads" className="mwg-trim inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#1E3A8A] shadow-lg shadow-blue-950/20 transition hover:-translate-y-0.5 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40">
                  <ArrowDown className="h-4 w-4" /> Choisir mon appareil
                </a>
                <span className="inline-flex items-center gap-2 px-1 py-2 text-sm font-medium text-blue-100">
                  <Check className="h-4 w-4 text-[#5eead4]" /> Liens directs GitHub Releases
                </span>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-xs font-semibold text-blue-100 sm:text-sm">
                <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-teal-300" /> Sources officielles</span>
                <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-amber-300" /> Toujours la dernière release</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-teal-400/30 via-white/5 to-amber-300/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/20 bg-white/10 p-2 shadow-2xl shadow-slate-950/30 backdrop-blur-sm sm:p-3">
                <img
                  src="/illustrations/landing-hero-duo.webp"
                  alt="Archlord et Uni vous accueillent sur UniFlow"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-[1.25rem] object-cover"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl border border-white/30 bg-[#0b1736]/75 px-4 py-3 text-white shadow-lg backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[.16em] text-teal-200">Un seul écosystème</p>
                    <p className="mt-0.5 text-sm font-extrabold sm:text-base">Mobile · Bureau · Web</p>
                  </div>
                  <Globe2 className="h-6 w-6 shrink-0 text-amber-300" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="downloads" className="scroll-mt-8 px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-extrabold uppercase tracking-[.2em] text-[#0D9488] dark:text-teal-300">À vous de choisir</span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">Votre UniFlow, votre appareil.</h2>
              <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">Des liens simples et directs vers les fichiers publiés par l’équipe UniFlow.</p>
            </div>

            <div className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {platforms.map((item, index) => (
                <article key={item.platform} className="group flex min-w-0 flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_-18px_rgba(15,23,42,.25)] transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10 dark:border-slate-700/80 dark:bg-[#111a2c] dark:shadow-black/20 dark:hover:shadow-black/40 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 ring-1 ring-slate-100 dark:bg-slate-800/80 dark:ring-slate-700">
                      <img src={item.iconSrc} alt="" aria-hidden="true" className="h-12 w-12 object-contain" />
                    </div>
                    <span className="rounded-full bg-[#1E3A8A]/[.07] px-3 py-1.5 text-xs font-bold text-[#1E3A8A] dark:bg-blue-400/10 dark:text-blue-200">{item.version}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-black tracking-tight text-slate-950 dark:text-white">{item.platform}</h3>
                  <p className="mt-1 text-xs font-bold leading-5 text-[#0D9488] dark:text-teal-300">{item.requirements}</p>
                  <p className="mt-4 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
                  <div className="mt-5 rounded-xl bg-slate-50 px-3.5 py-3 dark:bg-slate-900/70">
                    <p className="break-all font-mono text-xs font-semibold leading-5 text-slate-700 dark:text-slate-200">{item.fileName}</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.sizeLabel} · Release officielle</p>
                  </div>
                  <a href={item.url} rel="noopener noreferrer" data-testid={`download-${item.platform.toLowerCase()}`} className={`mwg-trim mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold text-white shadow-md transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0D9488]/30 ${index === 0 ? 'bg-[#0D9488] hover:bg-teal-700' : 'bg-[#1E3A8A] hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600'}`}>
                    <Download className="h-4 w-4 shrink-0" /> Télécharger pour {item.platform}
                  </a>
                </article>
              ))}

              <article className="relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50 to-white p-5 shadow-[0_8px_30px_-18px_rgba(13,148,136,.3)] dark:border-teal-800/70 dark:from-[#10302f] dark:to-[#111a2c] sm:p-6">
                <div aria-hidden="true" className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#0D9488]/10 blur-2xl" />
                <div className="relative flex items-start justify-between gap-3">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 ring-1 ring-teal-100 dark:bg-slate-800/80 dark:ring-teal-900">
                    <img src="/icons/nav/library.png" alt="" aria-hidden="true" className="h-12 w-12 object-contain" />
                  </div>
                  <span className="rounded-full bg-[#0D9488]/10 px-3 py-1.5 text-xs font-bold text-[#0D766e] dark:bg-teal-300/10 dark:text-teal-200">Sans installation</span>
                </div>
                <h3 className="relative mt-5 text-2xl font-black tracking-tight text-slate-950 dark:text-white">Web (PWA)</h3>
                <p className="relative mt-1 text-xs font-bold leading-5 text-[#0D9488] dark:text-teal-300">Navigateur · Mobile et ordinateur</p>
                <p className="relative mt-4 flex-1 text-sm leading-6 text-slate-700 dark:text-slate-300">Accédez à votre espace depuis votre navigateur. Rien à télécharger : UniFlow est toujours à jour.</p>
                <div className="relative mt-5 rounded-xl border border-teal-100 bg-white/70 px-3.5 py-3 dark:border-teal-900/70 dark:bg-slate-950/30">
                  <p className="text-xs font-semibold leading-5 text-slate-600 dark:text-slate-300">Votre campus à portée de clic</p>
                </div>
                <Link to={isConnected ? '/app' : '/login'} className="mwg-trim relative mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0D9488]/30">
                  <Globe2 className="h-4 w-4 shrink-0" /> {isConnected ? 'Ouvrir mon espace' : 'Accéder à UniFlow'} <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </article>
            </div>

            <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 sm:flex-row sm:items-center sm:px-5">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#0D9488] dark:text-teal-300" />
              <p className="leading-6"><span className="font-bold text-slate-900 dark:text-white">Un doute sur le fichier ?</span> Chaque bouton de téléchargement pointe vers une seule release officielle hébergée sur GitHub.</p>
            </div>
          </div>
        </section>

        <section className="mwg-defer border-y border-slate-200 bg-white px-5 py-14 dark:border-slate-800 dark:bg-[#0e1728] sm:px-8 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-xl text-center">
              <span className="text-xs font-extrabold uppercase tracking-[.2em] text-[#0D9488] dark:text-teal-300">Prêt en quelques instants</span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">Commencez en trois étapes.</h2>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {INSTALL_STEPS.map((item, index) => (
                <article key={item.title} className="relative rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 dark:border-slate-700 dark:bg-[#111a2c] sm:p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A8A] text-sm font-black text-white shadow-sm dark:bg-blue-700">0{index + 1}</span>
                  <h3 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
