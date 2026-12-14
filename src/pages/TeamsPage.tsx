import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Globe, MessageCircle } from 'lucide-react'
import { LandingNavbar, LandingFooter } from '../components/layout/LandingLayout'
import { TeamGrid } from '../components/team/TeamMemberCard'
import { Container } from '../components/layout/Page'
import type { TeamMemberDocument } from '../lib/appwrite'
import {
  COVERAGE_UNIVERSITY,
  KERNEL_FORGE_GITHUB_URL,
  KERNEL_FORGE_WHATSAPP_GROUP_URL,
} from '../lib/contactInfo'
import { MascotDialogue } from '../components/mascot/ArchlordMascot'
import { DEFAULT_TEAM_ROSTER, KERNEL_FORGE_POLES } from '../lib/teamModel'

const KERNEL_FORGE_TEAM_URL = 'https://kernelforge.codes/team'

/**
 * Page publique de l'équipe — alignée sur https://kernelforge.codes/team :
 * 12 membres officiels répartis en 4 pôles (Direction & CEO, Design/Produit & Marketing,
 * Développeurs & Produits, Sécurité/Cloud & Infrastructure), avec lien CV public.
 */
export default function TeamsPage() {
  const members = DEFAULT_TEAM_ROSTER as unknown as TeamMemberDocument[]
  const [activePole, setActivePole] = useState<string>('all')

  const poleGroups = useMemo(() => {
    const groups = KERNEL_FORGE_POLES.map((pole) => ({
      ...pole,
      members: members.filter((m) => String(m.team) === pole.id || m.subTeam === pole.id),
    })).filter((g) => g.members.length > 0)

    if (activePole === 'all') return groups
    return groups.filter((g) => g.id === activePole)
  }, [members, activePole])

  return (
    <div className="min-h-screen bg-[#f8faff] font-sans text-slate-900 dark:bg-[#080d18] dark:text-white">
      <LandingNavbar />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="mwg-defer relative isolate overflow-hidden bg-[#1E3A8A] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:48px_48px]" aria-hidden />
        <span className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[34rem] w-[34rem] rounded-full border-[70px] border-[#0D9488]/20" aria-hidden />
        <span className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-80 w-80 rounded-full bg-[#F59E0B]/15 blur-3xl" aria-hidden />

        <Container>
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <span className="mwg-trim inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-teal-100 shadow-lg shadow-blue-950/10 backdrop-blur">
                <img src="/icons/nav/students.png" alt="" className="h-4 w-4 object-contain" />
                KERNEL FORGE · {COVERAGE_UNIVERSITY}
              </span>
              <h1 className="mwg-fluid-hero mt-6 max-w-3xl font-black tracking-[-.045em]">
                12 membres,{' '}
                  <span className="bg-gradient-to-r from-teal-200 via-[#0D9488] to-[#F59E0B] bg-clip-text text-transparent">
                  4 pôles,
                </span>
                <br />
                un seul dépôt d’idées.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
                Direction &amp; CEO, design &amp; marketing, développeurs produits et cybersécurité.
                Chaque membre dispose d’une page CV publique sur{' '}
                <a
                  href={KERNEL_FORGE_TEAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mwg-trim font-bold text-teal-200 underline decoration-teal-200/50 underline-offset-4 hover:text-[#F59E0B]"
                >
                  kernelforge.codes/team
                </a>
                .
              </p>

              {/* Stats en ligne */}
              <div className="mt-9 grid max-w-xl grid-cols-3 gap-3">
                {[
                  { label: 'Membres', value: members.length },
                  { label: 'Pôles', value: KERNEL_FORGE_POLES.length },
                  { label: 'Université', value: 'UY1' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/15 bg-white/[.07] px-4 py-3 backdrop-blur-sm">
                    <span className="text-2xl font-black text-white sm:text-3xl">{stat.value}</span>
                    <span className="mt-1 block text-[10px] font-bold uppercase tracking-[.14em] text-blue-200 sm:text-xs">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={KERNEL_FORGE_TEAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mwg-trim inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#1E3A8A] shadow-lg shadow-blue-950/20 transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  <Globe className="h-4 w-4" />
                  Page officielle Kernel Forge
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={KERNEL_FORGE_WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mwg-trim inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  Rejoindre l’équipe
                </a>
              </div>
            </motion.div>

            {/* Dialogue mascotte Archlord & Uni */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-sm rounded-[2rem] border border-white/20 bg-gradient-to-br from-white/[.14] to-white/[.04] p-5 shadow-2xl shadow-blue-950/25 backdrop-blur lg:rotate-1"
            >
              <MascotDialogue
                tone="dark"
                size={110}
                lines={[
                  {
                    who: 'archlord',
                    text: 'Voici les 12 membres officiels de Kernel Forge, répartis en 4 pôles complémentaires.',
                    archlordPose: 'pointing',
                  },
                  {
                    who: 'uni',
                    text: 'Et chaque carte mène directement vers son CV public sur kernelforge.codes !',
                    uniPose: 'wave',
                  },
                  {
                    who: 'archlord',
                    text: 'Des étudiants de l’UY1 qui livrent, relisent et transmettent ensemble.',
                    archlordPose: 'explain',
                  },
                ]}
              />
            </motion.div>
          </div>
        </Container>

        {/* Vague de séparation */}
        <svg
          aria-hidden
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="absolute -bottom-px left-0 w-full text-[#f8faff] dark:text-[#080d18]"
        >
          <path fill="currentColor" d="M0,32 C360,0 1080,64 1440,32 L1440,48 L0,48 Z" />
        </svg>
      </section>

      {/* ── Filtres par pôle & Grilles des membres ─────────────── */}
      <section className="mwg-defer py-14 sm:py-20">
        <Container>
          {/* Barre de filtrage par pôle */}
          <div className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_20px_60px_-40px_rgba(30,58,138,.45)] dark:border-slate-800 dark:bg-[#111a2d] sm:p-5">
            <div className="mb-3 flex items-center gap-2 px-1 text-[11px] font-bold uppercase tracking-[.16em] text-slate-500 dark:text-slate-400"><span className="h-2 w-2 rounded-full bg-[#0D9488]" /> Explorer les pôles</div>
            <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActivePole('all')}
              className={`mwg-trim rounded-full px-4 py-2.5 text-xs font-bold transition-all ${
                activePole === 'all'
                  ? 'bg-[#1e3a8a] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Tous les pôles ({members.length})
            </button>
            {KERNEL_FORGE_POLES.map((pole) => {
              const count = members.filter((m) => String(m.team) === pole.id || m.subTeam === pole.id).length
              const selected = activePole === pole.id
              return (
                <button
                  key={pole.id}
                  type="button"
                  onClick={() => setActivePole(pole.id)}
                  className={`mwg-trim rounded-full px-4 py-2.5 text-xs font-bold transition-all ${
                    selected
                      ? 'bg-[#1e3a8a] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {pole.label} ({count})
                </button>
              )
            })}
            </div>
          </div>

          <div className="space-y-24">
            {poleGroups.map((group, groupIndex) => (
              <div key={group.id} className="mwg-defer pb-12">
                <div className="mb-8 flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end dark:border-slate-800">
                  <div>
                    <span className="mwg-trim inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#0D9488] dark:text-teal-300">
                      <span className="text-[#F59E0B]">0{groupIndex + 1}</span> · Pôle Kernel Forge
                    </span>
                    <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                      {group.label}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {group.description}
                    </p>
                  </div>
                  <span className="mwg-trim inline-flex w-fit items-center gap-2 rounded-full border border-[#1E3A8A]/15 bg-[#1E3A8A]/[.06] px-4 py-2 text-xs font-extrabold text-[#1E3A8A] dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-200">
                    {group.members.length} membre{group.members.length > 1 ? 's' : ''}
                  </span>
                </div>

                <TeamGrid members={group.members} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Section recrutement KERNEL FORGE ───────────────────── */}
      <section className="mwg-defer relative overflow-hidden bg-[#0b0f19] py-16 text-center text-white sm:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0D9488] to-transparent" />
        <Container width="narrow">
          <span className="mwg-trim inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-teal-200">
            Code. Forge. Impact.
          </span>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">
            Il manque votre nom sur cette page.
          </h2>
          <p className="mx-auto mt-4 max-w-prose text-sm leading-7 text-slate-300">
            Débutant ou confirmé, designer ou rédacteur : le collectif étudiant open source de
            l’Université de Yaoundé I recrute par la contribution. Venez dire bonjour.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={KERNEL_FORGE_WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mwg-trim inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F59E0B] px-7 py-3.5 text-sm font-black text-[#0b0f19] shadow-lg shadow-amber-900/20 transition hover:-translate-y-0.5 hover:bg-amber-300"
            >
              <MessageCircle className="h-4 w-4" />
              Rejoindre le WhatsApp
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={KERNEL_FORGE_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mwg-trim inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0D9488] px-7 py-3.5 text-sm font-black text-white shadow-lg shadow-teal-950/30 transition hover:-translate-y-0.5 hover:bg-teal-600"
            >
              <Github className="h-4 w-4" />
              Organisation GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </Container>
      </section>

      <LandingFooter />
    </div>
  )
}
