import { useEffect, useState } from 'react'
import { cn } from '../../utils/cn'

const colorPalette = [
  'bg-gradient-to-br from-[#0B132B] to-[#1e3a8a] text-white',
  'bg-gradient-to-br from-[#0d9488] to-[#0f766e] text-white',
  'bg-gradient-to-br from-[#4338ca] to-[#7c3aed] text-white',
  'bg-gradient-to-br from-[#0369a1] to-[#0891b2] text-white',
  'bg-gradient-to-br from-[#047857] to-[#059669] text-white',
  'bg-gradient-to-br from-[#9a3412] to-[#d97706] text-white',
]

function getColor(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return colorPalette[Math.abs(hash) % colorPalette.length]
}

const sizes = {
  xs: 'h-6 w-6 text-[9px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-xl',
  '2xl': 'h-20 w-20 text-2xl',
}

export function Avatar({
  photoUrl,
  src,
  avatarFileId: _legacyAvatarFileId,
  name,
  size = 'md',
  className,
}: {
  /** URL de photo enregistrée sur le profil Firebase. */
  photoUrl?: string | null
  /** Alias de compatibilité pour les vues qui fournissent déjà une URL directe. */
  src?: string | null
  /** Ancien identifiant Appwrite, ignoré : aucun appel Appwrite n’est effectué. */
  avatarFileId?: string | null
  name: string
  size?: keyof typeof sizes
  className?: string
}) {
  const imageUrl = (photoUrl || src || '').trim()
  const [imageFailed, setImageFailed] = useState(false)
  useEffect(() => setImageFailed(false), [imageUrl])

  const initials = (name || 'Utilisateur')
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'U'

  const baseClass = cn('shrink-0 rounded-full ring-2 ring-white/80 shadow-sm', sizes[size], className)
  if (!imageUrl || imageFailed) {
    return (
      <div className={cn('flex items-center justify-center select-none font-extrabold tracking-wide', getColor(name), baseClass)} aria-label={`Initiales de ${name}`}>
        {initials}
      </div>
    )
  }

  return (
    <img
      src={imageUrl}
      alt={`Photo de profil de ${name}`}
      referrerPolicy="no-referrer"
      onError={() => setImageFailed(true)}
      className={cn('object-cover', baseClass)}
    />
  )
}
