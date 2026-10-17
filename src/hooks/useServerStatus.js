import { useCallback, useEffect, useRef, useState } from 'react'
import { SERVER } from '../data/config'

const REFRESH_MS = 60_000

export function useServerStatus() {
  const [state, setState] = useState({
    loading: true,
    error: false,
    online: false,
    players: 0,
    max: 0,
    motd: '',
    version: '',
    updatedAt: null,
  })
  const controller = useRef(null)

  const fetchStatus = useCallback(async () => {
    controller.current?.abort()
    controller.current = new AbortController()
    try {
      const res = await fetch(SERVER.statusApi, { signal: controller.current.signal })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      const data = await res.json()
      setState({
        loading: false,
        error: false,
        online: Boolean(data.online),
        players: data.players?.online ?? 0,
        max: data.players?.max ?? 0,
        motd: Array.isArray(data.motd?.clean) ? data.motd.clean.join('\n').trim() : '',
        version: data.version ?? '',
        updatedAt: new Date(),
      })
    } catch (err) {
      if (err.name === 'AbortError') return
      setState((prev) => ({ ...prev, loading: false, error: true, online: false }))
    }
  }, [])

  useEffect(() => {
    fetchStatus()
    const id = setInterval(fetchStatus, REFRESH_MS)
    return () => {
      clearInterval(id)
      controller.current?.abort()
    }
  }, [fetchStatus])

  return { ...state, refresh: fetchStatus }
}
