import { useEffect, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CalendarClock, FileText, Scale, ShieldCheck, UserCheck } from 'lucide-react'
import { LandingFooter, LandingNavbar } from '../../components/layout/LandingLayout'
import SEOHead from '../../components/SEOHead'
import { LEGAL_DOCUMENTS, LEGAL_UPDATED_AT, type LegalDocument } from '../../data/legal'
import { CONTACT_EMAIL_SECONDARY, CONTACT_PHONE_DISPLAY, CONTACT_WHATSAPP_URL } from '../../lib/contactInfo'

const ICONS: Record<LegalDocument['slug'], typeof FileText> = {
  cgu: FileText,
  confidentialite: ShieldCheck,
  'mentions-legales': Scale,
  'droits-des-utilisateurs': UserCheck,
}

/**
 * Mise en page commune des quatre documents juridiques : bandeau, table des
 * matières collante sur grand écran, sections ancrées, liens croisés et
 * bloc de contact. Le contenu vient de `data/legal.ts`.
 */
export function LegalDocumentPage({ document }: { document: LegalDocument }) {
  const { hash } = useLocation()
  const reduceMotion = useReducedMotion() ?? false
  const Icon = ICONS[document.slug]
  const others = useMemo(() => LEGAL_DOCUMENTS.filter((doc) => doc.slug !== document.slug), [document.slug])

  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0 }); return }
    const target = window.document.getElementById(hash.slice(1))
    target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }, [hash, reduceMotion, document.slug])

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      <SEOHead title={`${document.title} | UniFlow`} description={document.intro} />
      <LandingNavbar />

      <header className="mwg-defer relative isolate overflow-hidden bg-[#f7f9ff] text-slate-900 dark:bg-[#0b1120] dark:text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-[#1E3A8A]/10 blur-3xl dark:bg-blue-500/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 left-1/4 -z-10 h-80 w-80 rounded-full bg-[#0D9488]/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:grid-cols-[1fr_auto] lg:px-12">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <p className="mb-3 inline-flex items-center gap-2 mwg-trim rounded-full border border-blue-200 bg-white/80 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#1E3A8A] shadow-sm dark:border-blue-400/20 dark:bg-slate-900/70 dark:text-blue-200">
              <Icon className="h-4 w-4 text-[#0D9488]" /> Informations légales
            </p>
            <h1 className="mwg-fluid-hero mt-5 font-black tracking-[-.045em]">{document.title}</h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">{document.intro}</p>
            <p className="mwg-trim mt-5 inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><CalendarClock className="h-4 w-4 text-[#F59E0B]" /> Dernière mise à jour : {LEGAL_UPDATED_AT}</p>
          </motion.div>
          <div className="hidden h-56 w-56 place-items-center rounded-[2rem] border border-blue-100 bg-white/70 shadow-xl shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-900/60 lg:grid"><img src="/icons/nav/aide.png" alt="" aria-hidden="true" className="h-44 w-44 object-contain" /></div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[280px_1fr] lg:gap-10 lg:px-12">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="Sommaire" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#111a2d]">
            <p className="px-2 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sommaire</p>
            <ol className="space-y-0.5">
              {document.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="block rounded-lg px-2 py-1.5 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-[#1E3A8A] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-200">{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#111a2d]">
            <p className="px-2 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Autres documents</p>
            <ul className="space-y-0.5">
              {others.map((doc) => {
                const OtherIcon = ICONS[doc.slug]
                return (
                  <li key={doc.slug}>
                    <Link to={doc.path} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-700 transition hover:bg-teal-50 hover:text-[#0D9488] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-teal-300">
                      <OtherIcon className="h-4 w-4 shrink-0" /> {doc.shortTitle}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>

        <article className="space-y-5">
          {document.sections.map((section, index) => (
            <motion.section
              key={section.id}
              id={section.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.2) }}
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#111a2d]"
            >
              <h2 className="text-xl font-bold text-[#1E3A8A] dark:text-blue-200">{section.title}</h2>
              <div className="prose prose-slate mt-4 max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-[#0D9488] prose-li:marker:text-[#0D9488] dark:prose-invert dark:prose-headings:text-white dark:prose-a:text-teal-300">
                {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                {section.bullets && (
                  <ul className="list-disc space-y-1.5 pl-5 marker:text-[#0d9488]">
                    {section.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
                  </ul>
                )}
              </div>
            </motion.section>
          ))}

          <section className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-teal-50 p-6 sm:p-8 dark:border-slate-700 dark:from-[#111a2d] dark:to-teal-950/30">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Une question sur ces documents ?</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">L'équipe KERNEL FORGE répond sous 30 jours pour toute demande liée à vos données, plus vite pour une simple question.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link to="/" className="mwg-trim inline-flex min-h-11 items-center justify-center rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-900">Accueil</Link>
              <Link to="/app" className="mwg-trim inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:border-[#0D9488] hover:text-[#0D9488] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">Mon espace</Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={`mailto:${CONTACT_EMAIL_SECONDARY}`} className="inline-flex items-center gap-2 mwg-trim min-h-11 rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-[#2d4fa8]">
                {CONTACT_EMAIL_SECONDARY} <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mwg-trim min-h-11 rounded-xl border border-[#0D9488] bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-[#0d9488] transition hover:bg-[#f0fdfa]">
                WhatsApp {CONTACT_PHONE_DISPLAY} <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 mwg-trim min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#1E3A8A] hover:text-[#1E3A8A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                Formulaire de contact
              </Link>
            </div>
          </section>
        </article>
      </main>

      <LandingFooter />
    </div>
  )
}

export default LegalDocumentPage
