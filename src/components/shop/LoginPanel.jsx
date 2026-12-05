import { useState } from 'react'

// Prefijo que Floodgate añade a los jugadores de Bedrock (configurable)
const BEDROCK_PREFIX = import.meta.env.VITE_TEBEX_BEDROCK_PREFIX ?? '.'

export default function LoginPanel({ username, busy, onLogin, onLogout }) {
  const [name, setName] = useState('')
  const [edition, setEdition] = useState('java')

  if (username) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-4 border-black bg-carbon-800 p-5">
        <div className="flex items-center gap-3">
          <img
            src={`https://mc-heads.net/avatar/${encodeURIComponent(username)}/40`}
            alt=""
            width="40"
            height="40"
          />
          <p className="text-humo-300">
            Compras para <strong className="text-humo-50">{username}</strong>
          </p>
        </div>
        <button type="button" onClick={onLogout} className="btn-secundario !py-2 text-sm">
          Cambiar de usuario
        </button>
      </div>
    )
  }

  const submit = (event) => {
    event.preventDefault()
    const clean = name.trim()
    if (!clean) return
    const prefixed = edition === 'bedrock' && !clean.startsWith(BEDROCK_PREFIX)
    onLogin(prefixed ? BEDROCK_PREFIX + clean : clean)
  }

  return (
    <form id="login" onSubmit={submit} className="border-b-4 border-naranja-400 bg-carbon-800 p-5">
      <h3 className="text-2xl text-humo-50">Entra con tu usuario de Minecraft</h3>
      <p className="mt-1 text-humo-300">Lo necesitamos para entregarte las compras en el servidor.</p>

      <div className="mt-4 flex gap-3" role="radiogroup" aria-label="Edición de Minecraft">
        {['java', 'bedrock'].map((id) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={edition === id}
            onClick={() => setEdition(id)}
            className={`${edition === id ? 'btn-principal' : 'btn-secundario'} flex-1 !py-2 text-sm sm:flex-none`}
          >
            {id === 'java' ? 'Java' : 'Bedrock'}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Nombre de usuario</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={edition === 'java' ? 'Tu nombre en Java' : 'Tu gamertag de Bedrock'}
            maxLength={32}
            autoComplete="username"
            required
            className="w-full rounded-control border border-carbon-700 bg-carbon-950 px-3.5 py-3 text-humo-50 placeholder:text-humo-400 focus:border-naranja-400 focus:outline-none"
          />
        </label>
        <button type="submit" disabled={busy === 'login'} className="btn-principal disabled:opacity-60">
          {busy === 'login' ? 'Entrando…' : 'Entrar'}
        </button>
      </div>
    </form>
  )
}
