import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Github, Globe, Linkedin, Mail, Quote, type LucideIcon } from 'lucide-react'
import type { TeamMemberDocument } from '@/lib/appwrite'
import { parseStacks, sortTeamMembers, staggerOffsetClass, teamMemberBlurb, teamMemberLinks, type TeamLink } from '@/lib/teamModel'
import { EASE } from '@/components/motion/PageTransition'
import { cn } from '@/utils/cn'
import { TeamMemberAvatar } from './TeamMemberAvatar'

const LINK_ICONS: Record<TeamLink['kind'], LucideIcon> = { github: Github, linkedin: Linkedin, website: Globe, email: Mail }

/** Pentagone : bord inférieur en pointe, comme sur la maquette du propriétaire. */
const CARD_CLIP = 'polygon(0 0, 100% 0, 100% 88%, 50% 100%, 0 88%)'

/**
 * Carte éditoriale à pointe basse : portrait, identité, spécialités et liens.
 */
export function TeamMemberCard({ member, index = 0, useAvatar = false }: { member: TeamMemberDocument; index?: number; useAvatar?: boolean }) {
  const reduced = useReducedMotion()
  const links = teamMemberLinks(member)
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Un seul lien : la flèche l'ouvre directement ; plusieurs : petit menu.
  const single = links.length === 1 ? links[0] : null

  useEffect(() => {
    if (!open) return
    const onDocClick = (event: MouseEvent) => { if (!menuRef.current?.contains(event.target as Node)) setOpen(false) }
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDocClick); document.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <motion.article
      data-testid="team-card"
      data-slug={member.slug}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: EASE, delay: Math.min(index % 3, 2) * 0.1 }}
      whileHover={reduced ? undefined : { y: -8 }}
      className={cn('group relative flex flex-col overflow-visible border border-slate-200 bg-[#0b0f19] pb-20 text-white shadow-[0_24px_60px_-20px_rgba(21,42,102,0.22)] transition-all duration-300 hover:border-[#0D9488]/60 hover:shadow-[0_32px_70px_-20px_rgba(13,148,136,0.28)] dark:border-slate-700 dark:bg-[#0b0f19] dark:shadow-[0_24px_60px_-20px_rgba(21,42,102,0.35)]', staggerOffsetClass(index))}
      style={{ clipPath: CARD_CLIP, WebkitClipPath: CARD_CLIP }}
    >
      <div className="relative px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111827]">
          <TeamMemberAvatar
            photoUrl={
              member.avatarFileId && (member.avatarFileId.startsWith('/') || member.avatarFileId.startsWith('http'))
                ? member.avatarFileId
                : undefined
            }
            avatarFileId={member.avatarFileId}
            name={member.name}
            useAvatar={useAvatar}
            iconClassName="h-1/3 w-1/3"
            className="h-full w-full bg-[#111827] text-slate-500 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0f19]/80 via-transparent to-transparent" />
          <span className="mwg-trim absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#0b0f19]/70 px-3 py-1 text-[9px] font-bold uppercase tracking-[.16em] text-teal-100 backdrop-blur">KERNEL FORGE</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pt-4 sm:px-5">
        <div className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-[#0D9488] to-[#F59E0B]" />
        <h3 className="break-words text-lg font-black leading-snug tracking-tight text-white">{member.name}</h3>
        <p className="mt-1 break-words text-xs font-bold leading-snug text-teal-300">{member.role}</p>
        <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-300">
          <Quote aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-current text-[#F59E0B]" />
          <span className="break-words">{teamMemberBlurb(member)}</span>
        </p>

        {member.stacks ? (
          <div className="mt-2.5 flex flex-wrap gap-1">
            {parseStacks(member.stacks).map((stack) => (
              <span
                key={stack}
                className="mwg-trim inline-flex items-center rounded-full border border-[#0D9488]/25 bg-[#0D9488]/10 px-2.5 py-1 text-[10px] font-semibold text-teal-200"
              >
                {stack}
              </span>
            ))}
          </div>
        ) : null}

        <div ref={menuRef} className="relative mt-auto pt-5">
          {single ? (
            <a
              href={single.href}
              target={single.kind === 'email' ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={`${single.label} — ${member.name}`}
              className={arrowButtonClass}
            >
              <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
            </a>
          ) : (
            <button
              type="button"
              disabled={links.length === 0}
              aria-haspopup="menu"
              aria-expanded={open}
              aria-label={links.length === 0 ? `${member.name} — aucun lien public` : `Liens de ${member.name}`}
              onClick={() => setOpen((value) => !value)}
              className={cn(arrowButtonClass, links.length === 0 && 'cursor-default opacity-40 hover:translate-x-0')}
            >
              <ArrowRight className={cn('h-5 w-5 transition-transform', open && 'rotate-90')} strokeWidth={2.5} />
            </button>
          )}

          <AnimatePresence>
            {open && links.length > 1 && (
              <motion.ul
                role="menu"
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute bottom-full left-0 z-10 mb-2 flex min-w-[10rem] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#111827] p-1.5 shadow-2xl dark:border-slate-700 dark:bg-[#111827]"
              >
                {links.map((link) => {
                  const Icon = LINK_ICONS[link.kind]
                  return (
                    <li key={link.kind} role="none">
                      <a role="menuitem" href={link.href} target={link.kind === 'email' ? undefined : '_blank'} rel="noopener noreferrer" onClick={() => setOpen(false)} className="mwg-trim flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-200 transition hover:bg-white/10 hover:text-teal-200 focus:outline-none focus-visible:bg-white/10">
                        <Icon className="h-4 w-4" /> {link.label}
                      </a>
                    </li>
                  )
                })}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  )
}

const arrowButtonClass = 'mwg-trim inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#14b8a8] text-[#0b0f19] shadow-[0_8px_20px_-6px_rgba(20,184,168,0.6)] transition-all hover:translate-x-1 hover:bg-[#f59e0b] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#14b8a8]/40 disabled:hover:translate-x-0'

/** Grille de la page : trois colonnes, deux sur tablette, une sur mobile, cartes en escalier. */
export function TeamGrid({ members, useAvatar = false }: { members: TeamMemberDocument[]; useAvatar?: boolean }) {
  return (
    <div data-testid="team-grid" className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
      {sortTeamMembers(members).map((member, index) => <TeamMemberCard key={member.$id} member={member} index={index} useAvatar={useAvatar} />)}
    </div>
  )
}

export function TeamMemberCardSkeleton({ index = 0 }: { index?: number }) {
  return (
    <div aria-hidden className={cn('flex flex-col border border-[#243049] bg-[#0b0f19]/80 pb-14', staggerOffsetClass(index))} style={{ clipPath: CARD_CLIP, WebkitClipPath: CARD_CLIP }}>
      <div className="px-4 pt-4"><div className="aspect-square w-full animate-pulse bg-slate-800" /></div>
      <div className="space-y-3 px-4 pt-4">
        <div className="h-4 w-2/3 animate-pulse rounded bg-slate-700" />
        <div className="space-y-1.5 pt-1">
          <div className="h-2.5 w-full animate-pulse rounded bg-slate-800" />
          <div className="h-2.5 w-11/12 animate-pulse rounded bg-slate-800" />
          <div className="h-2.5 w-3/4 animate-pulse rounded bg-slate-800" />
        </div>
        <div className="h-10 w-10 animate-pulse rounded-full bg-[#14b8a8]/30" />
      </div>
    </div>
  )
}
