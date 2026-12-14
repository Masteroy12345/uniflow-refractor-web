import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Download, Menu, X, Lock } from 'lucide-react'
import { useState } from 'react'
import { KERNEL_FORGE_LOGO_ALT, KERNEL_FORGE_LOGO_FALLBACK_URL, KERNEL_FORGE_LOGO_URL, UNIFLOW_PRIMARY_LOGO_ALT, UNIFLOW_PRIMARY_LOGO_URL, UNIFLOW_WORDMARK_SVG, UNIFLOW_WORDMARK_WHITE_SVG } from '../../lib/brandAssets'
import { useUserRole } from '../../utils/userRole'
import { CONTACT_PHONE_DISPLAY, COVERAGE_LABEL, COVERAGE_SHORT, KERNEL_FORGE_GITHUB_URL, KERNEL_FORGE_WHATSAPP_GROUP_URL } from '../../lib/contactInfo'
import { LEGAL_DOCUMENTS } from '../../data/legal'

const logo = UNIFLOW_WORDMARK_SVG
const restoreOriginalLogo = (event: React.SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.onerror = null
  event.currentTarget.src = UNIFLOW_PRIMARY_LOGO_URL
}

const navLinks = [
  { to: '/actualites', label: 'Actualités' },
  { to: '/about', label: 'À propos' },
  { to: '/teams', label: 'Équipe' },
  { to: '/presentation', label: 'Présentation' },
  { to: '/forum', label: 'Forum' },
  { to: '/contact', label: 'Contact' },
  { to: '/download', label: 'Télécharger', highlight: true },
]

export function LandingNavbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { currentUser, isSessionReady } = useUserRole()
  const isConnected = isSessionReady && currentUser.email !== '—'

  if (pathname.startsWith('/app') || pathname.startsWith('/admin')) return null

  const closeMenu = () => setOpen(false)
  const linkClass = (active: boolean) =>
    `mwg-trim inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${active
      ? 'bg-blue-50 text-[#1E3A8A] dark:bg-blue-950/60 dark:text-blue-200'
      : 'text-slate-600 hover:bg-slate-100 hover:text-[#1E3A8A] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'}`

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90" aria-label="Navigation principale">
      <div className="mx-auto flex min-h-[76px] w-full max-w-[1440px] items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
        <Link to="/" onClick={closeMenu} aria-label="UniFlow, accueil" className="flex shrink-0 items-center rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]">
          <img src={logo} alt={UNIFLOW_PRIMARY_LOGO_ALT} loading="eager" decoding="async" onError={restoreOriginalLogo} className="h-11 w-auto object-contain sm:h-12" />
        </Link>

        <div className="hidden min-w-0 items-center justify-center gap-1 xl:flex 2xl:gap-2">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} aria-current={pathname === link.to ? 'page' : undefined}
              className={link.highlight
                ? `mwg-trim inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-bold transition-colors ${pathname === link.to ? 'bg-[#0D9488] text-white' : 'bg-teal-50 text-[#0D9488] hover:bg-teal-100 dark:bg-teal-950/60 dark:text-teal-200 dark:hover:bg-teal-900'}`
                : linkClass(pathname === link.to)}>
              {link.highlight && <Download aria-hidden="true" className="h-4 w-4 shrink-0" />}
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          {isConnected ? (
            <Link to="/app" className="mwg-trim inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-xl bg-[#1E3A8A] px-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]">
              Mon espace
            </Link>
          ) : (
            <>
              <Link to="/login" className="mwg-trim inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:border-[#1E3A8A] hover:text-[#1E3A8A] dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-200">
                Se connecter
              </Link>
              <Link to="/app" className="mwg-trim inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#1E3A8A] px-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]">
                Ouvrir le portail <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
            </>
          )}
        </div>

        <button type="button" className="mwg-trim inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] dark:text-slate-200 dark:hover:bg-slate-800 xl:hidden"
          onClick={() => setOpen((value) => !value)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls="menu-mobile">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="menu-mobile" className="space-y-4 border-t border-slate-200 bg-white px-4 py-5 dark:border-slate-800 dark:bg-slate-950 sm:px-6 xl:hidden">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={closeMenu} aria-current={pathname === link.to ? 'page' : undefined}
                className={`mwg-trim inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 text-sm font-semibold transition-colors ${link.highlight
                  ? 'bg-teal-50 text-[#0D9488] dark:bg-teal-950/60 dark:text-teal-200'
                  : 'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-[#1E3A8A] dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'}`}>
                {link.highlight && <Download aria-hidden="true" className="h-4 w-4 shrink-0" />}
                <span>{link.label}</span>
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2 border-t border-slate-200 pt-4 dark:border-slate-800 sm:flex-row">
            {isConnected ? (
              <Link to="/app" onClick={closeMenu} className="mwg-trim inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-xl bg-[#1E3A8A] px-4 text-sm font-bold text-white">Mon espace</Link>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu} className="mwg-trim inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">Se connecter</Link>
                <Link to="/app" onClick={closeMenu} className="mwg-trim inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#1E3A8A] px-4 text-sm font-bold text-white">Ouvrir le portail <ArrowRight className="h-4 w-4 shrink-0" /></Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export function LandingFooter() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/app') || pathname.startsWith('/admin')) return null

  const footerLink = 'transition-colors hover:text-[#0D9488] dark:hover:text-teal-300'

  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-2">
            <Link to="/" aria-label="UniFlow, accueil" className="inline-flex rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]">
              <img src={UNIFLOW_WORDMARK_SVG} alt={UNIFLOW_PRIMARY_LOGO_ALT} onError={restoreOriginalLogo} className="h-11 w-auto object-contain dark:hidden" />
              <img src={UNIFLOW_WORDMARK_WHITE_SVG} alt="" aria-hidden="true" onError={restoreOriginalLogo} className="hidden h-11 w-auto object-contain dark:block" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">
              La plateforme numérique universitaire d’UniFlow pour l’{COVERAGE_LABEL}, conçue par le collectif KERNEL FORGE.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="mwg-trim inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-teal-200 bg-white px-3 py-1.5 text-xs font-semibold text-teal-800 dark:border-teal-900 dark:bg-slate-900 dark:text-teal-200">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#0D9488]" /> Firebase Cloud
              </span>
              <span className="mwg-trim inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" /> Accès par rôle
              </span>
            </div>
            <Link to="/about" className="mt-6 inline-flex max-w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 transition hover:border-teal-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800">
              <img src={KERNEL_FORGE_LOGO_URL} alt={KERNEL_FORGE_LOGO_ALT} loading="lazy" decoding="async"
                onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = KERNEL_FORGE_LOGO_FALLBACK_URL }} className="h-11 w-auto shrink-0 object-contain" />
              <span className="min-w-0 text-left">
                <span className="mwg-trim block text-xs font-bold text-slate-800 dark:text-white">Un projet KERNEL FORGE</span>
                <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">Startup technologique · Yaoundé</span>
              </span>
            </Link>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">Produit</h2>
            <ul className="space-y-3 text-sm">
              <li><Link to="/#decouvrir" className={footerLink}>Fonctionnalités</Link></li>
              <li><Link to="/presentation" className={footerLink}>Présentation</Link></li>
              <li><Link to="/download" className={footerLink}>Télécharger les applications</Link></li>
              <li><Link to="/download" className={footerLink}>Application Android</Link></li>
              <li><Link to="/forum" className={footerLink}>Forum</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">Ressources</h2>
            <ul className="space-y-3 text-sm">
              <li><Link to="/actualites" className={footerLink}>Actualités &amp; mises à jour</Link></li>
              <li><Link to="/contact" className={footerLink}>Support</Link></li>
              <li><a href={KERNEL_FORGE_WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer" className={footerLink}>Groupe WhatsApp</a></li>
              <li><a href={KERNEL_FORGE_GITHUB_URL} target="_blank" rel="noopener noreferrer" className={footerLink}>GitHub</a></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">À propos</h2>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className={footerLink}>Le projet UniFlow</Link></li>
              <li><Link to="/teams" className={footerLink}>L’équipe</Link></li>
              <li><Link to="/contact" className={footerLink}>Nous contacter</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 UniFlow — KERNEL FORGE · Périmètre : {COVERAGE_SHORT} · WhatsApp {CONTACT_PHONE_DISPLAY}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {LEGAL_DOCUMENTS.map((doc) => <Link key={doc.slug} to={doc.path} className={footerLink}>{doc.shortTitle}</Link>)}
            <a href="https://uniflow.kernelforge.codes" target="_blank" rel="noopener noreferrer" className={footerLink}>uniflow.kernelforge.codes</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
