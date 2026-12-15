import test from 'node:test'
import assert from 'node:assert/strict'
import {
  VISIO_HTTP_URL,
  VISIO_WS_URL,
  createVisioJoinLinks,
  createVisioWebSocketUrl,
  normalizeVisioRoomId,
} from './visioConfig.ts'

test('visioConfig expose les endpoints Cloud HTTPS/WSS par défaut', () => {
  assert.equal(VISIO_HTTP_URL, 'https://visio.plastitrace.site')
  assert.equal(VISIO_WS_URL, 'wss://visio.plastitrace.site/ws')
})

test('normalizeVisioRoomId nettoie les caractères spéciaux et applique le fallback', () => {
  assert.equal(normalizeVisioRoomId(' INF 204 / Amphi! '), 'INF-204-Amphi')
  assert.equal(normalizeVisioRoomId('   '), 'UNIFLOW-AMPHI')
})

test('createVisioWebSocketUrl bascule proprement entre Cloud WSS et serveur LAN', () => {
  assert.equal(
    createVisioWebSocketUrl('INF301-IA'),
    'wss://visio.plastitrace.site/ws?room=INF301-IA',
  )
  assert.equal(
    createVisioWebSocketUrl('INF301 IA', '192.168.1.100:8088'),
    'ws://192.168.1.100:8088/ws?room=INF301-IA',
  )
  assert.equal(
    createVisioWebSocketUrl('MAT102-TD', 'visio.plastitrace.site'),
    'wss://visio.plastitrace.site/ws?room=MAT102-TD',
  )
})

test('createVisioJoinLinks génère les liens direct Cloud et portail invité', () => {
  const links = createVisioJoinLinks('MAT102 TD')
  assert.equal(links.cloudDirectUrl, 'https://visio.plastitrace.site/visio?room=MAT102-TD')
  assert.equal(links.portalGuestUrl, 'https://uniflow-web-test.vercel.app/#/visio?room=MAT102-TD')
})
