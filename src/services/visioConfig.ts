/**
 * Configuration et client léger pour le service UniFlow Visio Cloud (WebRTC + WSS)
 * hébergé sur https://visio.plastitrace.site (et compatible relais LAN local UY1).
 */

const DEFAULT_VISIO_HTTP_URL = 'https://visio.plastitrace.site'
const DEFAULT_VISIO_WS_URL = 'wss://visio.plastitrace.site/ws'

export const VISIO_HTTP_URL = (
  import.meta.env?.VITE_VISIO_HTTP_URL || DEFAULT_VISIO_HTTP_URL
).replace(/\/+$/, '')

export const VISIO_WS_URL = (
  import.meta.env?.VITE_VISIO_WS_URL || DEFAULT_VISIO_WS_URL
).replace(/\/+$/, '')

export interface RemoteVisioRoom {
  id: string
  title: string
  courseCode: string
  hostName: string
  filiere?: string
  niveau?: string
  participantCount: number
  isLive: boolean
  joinUrl: string
  webUrl: string
  wsUrl: string
}

export const VISIO_RTC_CONFIGURATION: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
}

export function normalizeVisioRoomId(raw: string): string {
  const cleaned = (raw || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
  return cleaned || 'UNIFLOW-AMPHI'
}

export function createVisioWebSocketUrl(roomId: string, lanServerOverride?: string): string {
  const normalizedRoom = normalizeVisioRoomId(roomId)
  const override = (lanServerOverride || '').trim()
  if (override) {
    if (override.startsWith('ws://') || override.startsWith('wss://')) {
      const base = override.replace(/\/+$/, '')
      return `${base}${base.includes('?') ? '&' : '?'}room=${encodeURIComponent(normalizedRoom)}`
    }
    const isSecureHost =
      override.startsWith('https://') ||
      (!override.startsWith('http://') && !/^(localhost|127\.|10\.|192\.168\.|172\.)/.test(override))
    const hostOnly = override.replace(/^https?:\/\//, '').replace(/\/+$/, '')
    const scheme = isSecureHost ? 'wss' : 'ws'
    return `${scheme}://${hostOnly}/ws?room=${encodeURIComponent(normalizedRoom)}`
  }
  return `${VISIO_WS_URL}?room=${encodeURIComponent(normalizedRoom)}`
}

export function createVisioJoinLinks(roomId: string): {
  cloudDirectUrl: string
  portalGuestUrl: string
} {
  const encoded = encodeURIComponent(normalizeVisioRoomId(roomId))
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://uniflow-web-test.vercel.app'
  return {
    cloudDirectUrl: `${VISIO_HTTP_URL}/visio?room=${encoded}`,
    portalGuestUrl: `${origin}/#/visio?room=${encoded}`,
  }
}

export async function fetchVisioRooms(): Promise<RemoteVisioRoom[]> {
  const response = await fetch(`${VISIO_HTTP_URL}/api/rooms`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) {
    throw new Error(`Visio API HTTP ${response.status}`)
  }
  const data = (await response.json()) as { ok?: boolean; rooms?: RemoteVisioRoom[] }
  return Array.isArray(data.rooms) ? data.rooms : []
}

export async function createVisioRoom(input: {
  roomId?: string
  title: string
  courseCode?: string
  hostName?: string
  filiere?: string
  niveau?: string
}): Promise<RemoteVisioRoom | null> {
  const response = await fetch(`${VISIO_HTTP_URL}/api/rooms`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(input),
  })
  if (!response.ok) return null
  const data = (await response.json()) as { room?: RemoteVisioRoom }
  return data.room ?? null
}
