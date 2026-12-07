import { useEffect, useRef, useState } from 'react'
import { SectionTitle } from './Features'
import DiscordIcon from './DiscordIcon'
import { SERVER } from '../data/config'

// Formulario de postulación a staff. Lo envía al Worker, que lo publica en un canal privado de Discord.
const ENDPOINT = import.meta.env.VITE_APPLY_ENDPOINT
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY
// interruptor para abrir o cerrar la recepción de postulaciones
const OPEN = import.meta.env.VITE_APPLY_OPEN === 'true'

const QUESTIONS = [
  { id: 'name', label: 'Preséntate, ¿cómo te llamas?', min: 2, max: 500, long: true, rows: 3 },
  { id: 'minecraft', label: '¿Cuál es tu nick de Minecraft?', min: 3, max: 32, hint: 'Si juegas en Bedrock, con el punto delante.' },
  { id: 'platform', label: '¿En qué plataforma juegas?', type: 'choice', options: ['Java', 'Bedrock'] },
  { id: 'age', label: '¿Qué edad tienes?', min: 1, max: 3, type: 'number' },
  { id: 'location', label: '¿De qué país eres, y ciudad?', min: 2, max: 80 },
  { id: 'freeTime', label: '¿Cuánto tiempo libre tienes a diario?', min: 1, max: 100 },
  { id: 'experience', label: '¿Has sido staff en algún otro servidor? ¿Si es así, cuál? ¿Lo sigues siendo?', min: 2, max: 1000, long: true },
  { id: 'mature', label: '¿Te consideras lo suficientemente maduro?', min: 2, max: 500, long: true, rows: 3 },
  { id: 'contribute', label: 'Cuéntanos, ¿qué puedes aportar al servidor?, ¿sabes de algún comando para el puesto?', min: 10, max: 1000, long: true, hint: 'Escribe los máximos posibles.' },
  { id: 'discord', label: 'En caso de que te aceptemos necesitamos contactar contigo, ¿cuál es tu usuario de Discord?', min: 2, max: 40, wide: true },
]

const ERRORS = {
  rate: 'Has enviado demasiadas postulaciones seguidas. Espera un minuto y vuelve a probar.',
  captcha: 'No hemos podido comprobar que no eres un bot. Vuelve a intentarlo.',
  discord: 'No hemos podido entregar tu postulación. Inténtalo en un rato o avísanos en Discord.',
  field: 'Revisa las respuestas: alguna es demasiado corta o larga.',
}

const inputClass =
  'w-full rounded-control border border-carbon-700 bg-carbon-950 px-3.5 py-3 text-humo-50 placeholder:text-humo-400 focus:border-naranja-400 focus:outline-none'

// Carga Turnstile (anti-bots de Cloudflare) y devuelve el token cuando lo resuelve
function useTurnstile(box) {
  const [token, setToken] = useState('')
  const widget = useRef(null)

  useEffect(() => {
    if (!SITE_KEY || !box.current) return
    let cancelled = false
    const mount = () => {
      if (cancelled || widget.current !== null) return
      widget.current = window.turnstile.render(box.current, {
        sitekey: SITE_KEY,
        theme: 'dark',
        language: 'es',
        callback: setToken,
        'expired-callback': () => setToken(''),
        'error-callback': () => setToken(''),
      })
    }
    if (window.turnstile) mount()
    else {
      let script = document.getElementById('turnstile-script')
      if (!script) {
        script = document.createElement('script')
        script.id = 'turnstile-script'
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
        script.async = true
        document.head.appendChild(script)
      }
      script.addEventListener('load', mount)
    }
    return () => {
      cancelled = true
      if (widget.current !== null) window.turnstile?.remove(widget.current)
      widget.current = null
    }
  }, [box])

  const reset = () => {
    setToken('')
    if (widget.current !== null) window.turnstile?.reset(widget.current)
  }
  return [token, reset]
}

function Field({ q, value, onChange }) {
  const common = {
    id: q.id,
    name: q.id,
    value,
    onChange: (e) => onChange(q.id, e.target.value),
    required: true,
    minLength: q.min,
    maxLength: q.max,
    placeholder: q.placeholder,
    'aria-describedby': q.hint ? `${q.id}-hint` : undefined,
    className: inputClass,
  }
  return (
    <div className={q.long || q.wide ? 'sm:col-span-2' : ''}>
      {q.type === 'choice' ? (
        <p id={`${q.id}-label`} className="mb-1.5 block font-bold text-humo-50">
          {q.label}
        </p>
      ) : (
        <label htmlFor={q.id} className="mb-1.5 block font-bold text-humo-50">
          {q.label}
        </label>
      )}
      {q.hint && (
        <p id={`${q.id}-hint`} className="mb-2 text-sm text-humo-400">
          {q.hint}
        </p>
      )}
      {q.type === 'choice' ? (
        <div className="flex gap-3" role="radiogroup" aria-labelledby={`${q.id}-label`}>
          {q.options.map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={value === option}
              onClick={() => onChange(q.id, option)}
              className={`${value === option ? 'btn-principal' : 'btn-secundario'} flex-1 !py-2.5`}
            >
              {option}
            </button>
          ))}
        </div>
      ) : q.long ? (
        <>
          <textarea rows={q.rows ?? 5} {...common} className={`${inputClass} resize-y`} />
          <p className="mt-1 text-right text-xs tabular-nums text-humo-400">
            {value.length}/{q.max}
          </p>
        </>
      ) : q.type === 'number' ? (
        <input {...common} type="number" inputMode="numeric" min={8} max={99} minLength={undefined} maxLength={undefined} />
      ) : (
        <input {...common} type="text" autoComplete="off" />
      )}
    </div>
  )
}

const EMPTY = Object.fromEntries(QUESTIONS.map((q) => [q.id, '']))

export default function ApplyPage() {
  const [answers, setAnswers] = useState(EMPTY)
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('') // campo trampa para bots
  const [state, setState] = useState('idle') // idle | sending | sent
  const [error, setError] = useState('')
  const captcha = useRef(null)
  const [token, resetCaptcha] = useTurnstile(captcha)

  const change = (id, value) => setAnswers((a) => ({ ...a, [id]: value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!answers.platform) return setError('Elige en qué plataforma juegas.')
    if (!token) return setError('Completa la comprobación anti-bots antes de enviar.')
    setState('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...answers, consent, website, token }),
      })
      const out = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(ERRORS[out.error] ?? ERRORS.discord)
      setState('sent')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (e) {
      setError(e.message && !e.message.startsWith('Failed') ? e.message : ERRORS.discord)
      setState('idle')
      resetCaptcha()
    }
  }

  const closed = !OPEN || !ENDPOINT || !SITE_KEY

  return (
    <section className="px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionTitle
          title="Postulaciones de staff"
          subtitle="¿Quieres ayudar a cuidar Minearte? Todo el staff empieza como Helper: echas una mano a los jugadores y aprendes con el equipo."
        />

        {state === 'sent' ? (
          <div role="status" className="border-b-4 border-naranja-400 bg-carbon-800 p-6">
            <h3 className="text-2xl text-humo-50">¡Postulación enviada!</h3>
            <p className="mt-2 leading-relaxed text-humo-300">
              El equipo la revisará y, si encajas, te escribiremos por Discord. Para enterarte de todo, quédate en el
              servidor de Discord.
            </p>
            <a href={SERVER.discord} target="_blank" rel="noopener noreferrer" className="btn-principal mt-5">
              <DiscordIcon size={18} /> Ir al Discord
            </a>
          </div>
        ) : closed ? (
          <div className="border-b-4 border-black bg-carbon-800 p-6">
            <h3 className="text-2xl text-humo-50">Postulaciones cerradas</h3>
            <p className="mt-2 text-humo-300">Ahora mismo no estamos buscando staff. Atento al Discord para la próxima vez.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="border-b-4 border-black bg-carbon-800 p-5 sm:p-8">
            <h3 className="text-xl text-humo-50">Antes de empezar</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-humo-300">
              <li>Tienes que estar en nuestro Discord para que podamos contactarte.</li>
              <li>Responde con tus palabras: preferimos sinceridad a respuestas perfectas.</li>
              <li>Envía una sola postulación. Las repetidas no se tienen en cuenta.</li>
            </ul>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {QUESTIONS.map((q) => (
                <Field key={q.id} q={q} value={answers[q.id]} onChange={change} />
              ))}
            </div>

            {/* invisible para personas: si un bot lo rellena, se descarta */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Web
                <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </label>
            </div>

            <label className="mt-8 flex items-start gap-3 text-humo-300">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                className="mt-1 h-4 w-4 shrink-0 accent-naranja-400"
              />
              <span>
                Acepto que el equipo de {SERVER.name} vea mis respuestas para valorar la postulación (más info en{' '}
                <a href="/legal/" className="underline underline-offset-4 hover:text-naranja-300">
                  Legal e info
                </a>
                ). Si tengo menos de 14 años, cuento con el permiso de mi padre, madre o tutor.
              </span>
            </label>

            <div ref={captcha} className="mt-6 min-h-[65px]" />

            {error && (
              <p role="alert" className="mt-4 border-l-4 border-lava bg-carbon-950 p-4 text-humo-100">
                {error}
              </p>
            )}

            <button type="submit" disabled={state === 'sending'} className="btn-principal mt-6 w-full disabled:opacity-60 sm:w-auto">
              {state === 'sending' ? 'Enviando…' : 'Enviar postulación'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
