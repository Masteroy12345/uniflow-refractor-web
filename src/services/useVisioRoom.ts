import { useCallback, useEffect, useRef, useState } from 'react'
import {
  VISIO_RTC_CONFIGURATION,
  createVisioWebSocketUrl,
  normalizeVisioRoomId,
} from './visioConfig'

export interface VisioRemotePeer {
  id: string
  name: string
  role: string
  micOn: boolean
  camOn: boolean
  handRaised: boolean
  screenSharing?: boolean
  platform?: string
  stream?: MediaStream
}

export interface VisioRemoteChatMessage {
  id: string
  senderId: string
  senderName: string
  senderRole: string
  text: string
  time: string
}

export interface VisioRemotePollOption {
  id: string
  label: string
  votes: number
}

export interface VisioRemotePoll {
  id: string
  question: string
  createdBy?: string
  options: VisioRemotePollOption[]
}

export interface UseVisioRoomOptions {
  enabled: boolean
  roomId: string
  localName: string
  localRole: string
  platform?: 'web' | 'guest-web'
  lanServer?: string
  localStream: MediaStream | null
  micOn: boolean
  camOn: boolean
  handRaised: boolean
  screenSharing?: boolean
  onChatMessage?: (message: VisioRemoteChatMessage) => void
  onWelcomeHistory?: (messages: VisioRemoteChatMessage[]) => void
  onPollsSync?: (polls: VisioRemotePoll[]) => void
}

export function useVisioRoom({
  enabled,
  roomId,
  localName,
  localRole,
  platform = 'web',
  lanServer,
  localStream,
  micOn,
  camOn,
  handRaised,
  screenSharing = false,
  onChatMessage,
  onWelcomeHistory,
  onPollsSync,
}: UseVisioRoomOptions) {
  const [connectionState, setConnectionState] = useState<
    'idle' | 'connecting' | 'connected' | 'disconnected'
  >('idle')
  const [myPeerId, setMyPeerId] = useState<string | null>(null)
  const [remotePeers, setRemotePeers] = useState<VisioRemotePeer[]>([])

  const wsRef = useRef<WebSocket | null>(null)
  const myPeerIdRef = useRef<string | null>(null)
  const pcsRef = useRef<Map<string, RTCPeerConnection>>(new Map())
  const remoteStreamsRef = useRef<Map<string, MediaStream>>(new Map())
  const localStreamRef = useRef<MediaStream | null>(localStream)
  const micRef = useRef(micOn)
  const camRef = useRef(camOn)
  const handRef = useRef(handRaised)
  const screenRef = useRef(screenSharing)
  const onChatRef = useRef(onChatMessage)
  const onWelcomeHistoryRef = useRef(onWelcomeHistory)
  const onPollsSyncRef = useRef(onPollsSync)

  localStreamRef.current = localStream
  micRef.current = micOn
  camRef.current = camOn
  handRef.current = handRaised
  screenRef.current = screenSharing
  onChatRef.current = onChatMessage
  onWelcomeHistoryRef.current = onWelcomeHistory
  onPollsSyncRef.current = onPollsSync

  // Attach any newly acquired local tracks to existing peer connections
  useEffect(() => {
    if (!localStream) return
    pcsRef.current.forEach((pc) => {
      const senders = pc.getSenders()
      localStream.getTracks().forEach((track) => {
        const existing = senders.find((s) => s.track && s.track.kind === track.kind)
        if (!existing) {
          try {
            pc.addTrack(track, localStream)
          } catch (_) {}
        }
      })
    })
  }, [localStream])

  // Broadcast live media/hand state over active WebSocket without reconnecting
  useEffect(() => {
    const ws = wsRef.current
    if (!enabled || !ws || ws.readyState !== WebSocket.OPEN) return
    ws.send(
      JSON.stringify({
        type: 'state-change',
        micOn,
        camOn,
        handRaised,
        screenSharing,
      })
    )
  }, [enabled, micOn, camOn, handRaised, screenSharing])

  useEffect(() => {
    if (!enabled) {
      setConnectionState('idle')
      setRemotePeers([])
      setMyPeerId(null)
      myPeerIdRef.current = null
      return
    }

    const normalizedRoom = normalizeVisioRoomId(roomId)
    const wsUrl = createVisioWebSocketUrl(normalizedRoom, lanServer)
    let disposed = false
    setConnectionState('connecting')

    const closeAllPeers = () => {
      pcsRef.current.forEach((pc) => pc.close())
      pcsRef.current.clear()
      remoteStreamsRef.current.clear()
    }

    const ensurePeerConnection = (remotePeerId: string): RTCPeerConnection => {
      const existing = pcsRef.current.get(remotePeerId)
      if (existing) return existing

      const pc = new RTCPeerConnection(VISIO_RTC_CONFIGURATION)
      pcsRef.current.set(remotePeerId, pc)

      const stream = localStreamRef.current
      if (stream) {
        stream.getTracks().forEach((track) => pc.addTrack(track, stream))
      }

      pc.onicecandidate = (event) => {
        if (event.candidate && wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
          wsRef.current.send(
            JSON.stringify({
              type: 'signal',
              targetId: remotePeerId,
              signalData: { candidate: event.candidate },
            })
          )
        }
      }

      pc.ontrack = (event) => {
        const [remoteStream] = event.streams
        if (!remoteStream) return
        remoteStreamsRef.current.set(remotePeerId, remoteStream)
        setRemotePeers((prev) =>
          prev.map((p) => (p.id === remotePeerId ? { ...p, stream: remoteStream } : p))
        )
      }

      return pc
    }

    const initiateOffer = async (remotePeerId: string) => {
      const pc = ensurePeerConnection(remotePeerId)
      const offer = await pc.createOffer()
      await pc.setLocalDescription(offer)
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(
          JSON.stringify({
            type: 'signal',
            targetId: remotePeerId,
            signalData: { sdp: pc.localDescription },
          })
        )
      }
    }

    const handleSignal = async (
      senderId: string,
      signalData: { sdp?: RTCSessionDescriptionInit; candidate?: RTCIceCandidateInit }
    ) => {
      const pc = ensurePeerConnection(senderId)
      if (signalData.sdp) {
        await pc.setRemoteDescription(new RTCSessionDescription(signalData.sdp))
        if (signalData.sdp.type === 'offer') {
          const answer = await pc.createAnswer()
          await pc.setLocalDescription(answer)
          if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            wsRef.current.send(
              JSON.stringify({
                type: 'signal',
                targetId: senderId,
                signalData: { sdp: pc.localDescription },
              })
            )
          }
        }
      } else if (signalData.candidate) {
        try {
          await pc.addIceCandidate(new RTCIceCandidate(signalData.candidate))
        } catch (_) {}
      }
    }

    const ws = new WebSocket(wsUrl)
    wsRef.current = ws

    ws.onopen = () => {
      if (disposed) return
      setConnectionState('connected')
      ws.send(
        JSON.stringify({
          type: 'join',
          roomId: normalizedRoom,
          name: localName || 'Participant UY1',
          role: localRole || 'student',
          micOn: micRef.current,
          camOn: camRef.current,
          handRaised: handRef.current,
          screenSharing: screenRef.current,
          platform,
        })
      )
    }

    ws.onmessage = async (evt) => {
      if (disposed) return
      let msg: Record<string, unknown>
      try {
        msg = JSON.parse(String(evt.data)) as Record<string, unknown>
      } catch {
        return
      }

      if (msg.type === 'welcome') {
        const assignedId = String(msg.peerId || '')
        myPeerIdRef.current = assignedId
        setMyPeerId(assignedId)

        const rawPeers = Array.isArray(msg.peers) ? (msg.peers as VisioRemotePeer[]) : []
        setRemotePeers(
          rawPeers.map((p) => ({
            ...p,
            stream: remoteStreamsRef.current.get(p.id),
          }))
        )

        if (Array.isArray(msg.messages) && onWelcomeHistoryRef.current) {
          onWelcomeHistoryRef.current(msg.messages as VisioRemoteChatMessage[])
        }
        if (Array.isArray(msg.polls) && onPollsSyncRef.current) {
          onPollsSyncRef.current(msg.polls as VisioRemotePoll[])
        }

        for (const peer of rawPeers) {
          if (assignedId && assignedId < peer.id) {
            initiateOffer(peer.id).catch(() => {})
          }
        }
      } else if (msg.type === 'peer-joined' && msg.peer && typeof msg.peer === 'object') {
        const peer = msg.peer as VisioRemotePeer
        setRemotePeers((prev) => {
          const filtered = prev.filter((p) => p.id !== peer.id)
          return [...filtered, { ...peer, stream: remoteStreamsRef.current.get(peer.id) }]
        })
        const selfId = myPeerIdRef.current
        if (selfId && selfId < peer.id) {
          initiateOffer(peer.id).catch(() => {})
        }
      } else if (msg.type === 'peer-left') {
        const leftId = String(msg.peerId || '')
        const pc = pcsRef.current.get(leftId)
        if (pc) {
          pc.close()
          pcsRef.current.delete(leftId)
        }
        remoteStreamsRef.current.delete(leftId)
        setRemotePeers((prev) => prev.filter((p) => p.id !== leftId))
      } else if (msg.type === 'signal' && msg.senderId && msg.signalData) {
        await handleSignal(
          String(msg.senderId),
          msg.signalData as { sdp?: RTCSessionDescriptionInit; candidate?: RTCIceCandidateInit }
        )
      } else if (msg.type === 'chat' && msg.message && onChatRef.current) {
        onChatRef.current(msg.message as VisioRemoteChatMessage)
      } else if (msg.type === 'state-change') {
        const changedId = String(msg.peerId || '')
        setRemotePeers((prev) =>
          prev.map((p) =>
            p.id === changedId
              ? {
                  ...p,
                  micOn: typeof msg.micOn === 'boolean' ? msg.micOn : p.micOn,
                  camOn: typeof msg.camOn === 'boolean' ? msg.camOn : p.camOn,
                  handRaised:
                    typeof msg.handRaised === 'boolean' ? msg.handRaised : p.handRaised,
                  screenSharing:
                    typeof msg.screenSharing === 'boolean' ? msg.screenSharing : p.screenSharing,
                }
              : p
          )
        )
      } else if (msg.type === 'polls-sync' && Array.isArray(msg.polls) && onPollsSyncRef.current) {
        onPollsSyncRef.current(msg.polls as VisioRemotePoll[])
      }
    }

    ws.onclose = () => {
      if (!disposed) setConnectionState('disconnected')
    }

    ws.onerror = () => {
      if (!disposed) setConnectionState('disconnected')
    }

    return () => {
      disposed = true
      closeAllPeers()
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close()
      }
      wsRef.current = null
    }
  }, [enabled, roomId, lanServer, localName, localRole, platform])

  const sendChat = useCallback((text: string): boolean => {
    const trimmed = text.trim()
    if (!trimmed || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      return false
    }
    wsRef.current.send(
      JSON.stringify({
        type: 'chat',
        text: trimmed,
      })
    )
    return true
  }, [])

  const replaceVideoTrack = useCallback((track: MediaStreamTrack | null) => {
    if (!track) return
    pcsRef.current.forEach((pc) => {
      const sender = pc.getSenders().find((s) => s.track && s.track.kind === 'video')
      if (sender) {
        void sender.replaceTrack(track)
      }
    })
  }, [])

  const votePoll = useCallback((pollId: string, optionId: string) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'poll-vote', pollId, optionId }))
    }
  }, [])

  return {
    connectionState,
    myPeerId,
    remotePeers,
    sendChat,
    replaceVideoTrack,
    votePoll,
  }
}
