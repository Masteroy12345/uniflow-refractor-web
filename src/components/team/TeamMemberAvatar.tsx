import { useEffect, useState } from 'react'
import { cn } from '../../utils/cn'

const initialsColor = 'bg-gradient-to-br from-[#0B132B] via-[#1e3a8a] to-[#0d9488] text-white'

function initialsFor(name: string) {
  return (name || 'Membre')
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'M'
}

export function TeamMemberAvatar({
  photoUrl,
  avatarFileId: _legacyAvatarFileId,
  name,
  className,
}: {
  /** URL directe du profil, si elle existe. */
  photoUrl?: string | null
  /** Identifiant Appwrite historique ignoré; aucune requête Appwrite n’est effectuée. */
  avatarFileId?: string | null
  name: string
  className?: string
  iconClassName?: string
  useAvatar?: boolean
}) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [photoUrl])

  if (!photoUrl || failed) {
    return (
      <div
        role="img"
        aria-label={`${name} — initiales`}
        className={cn('flex shrink-0 items-center justify-center font-extrabold tracking-wide', initialsColor, className)}
      >
        {initialsFor(name)}
      </div>
    )
  }

  return (
    <img
      src={photoUrl}
      alt={`Photo de ${name}`}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn('shrink-0 object-cover', className)}
    />
  )
}
