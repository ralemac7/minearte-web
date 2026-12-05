import { useEffect, useRef } from 'react'
import LoginPanel from './LoginPanel'

// Ventana emergente de login
export default function LoginDialog({ open, busy, error, onLogin, onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    const el = dialog.current
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  return (
    <dialog
      ref={dialog}
      aria-label="Entrar en la tienda"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="w-[min(92vw,34rem)] bg-carbon-800 p-0 text-humo-200 backdrop:bg-black/75"
    >
      <LoginPanel username={null} busy={busy} onLogin={onLogin} />
      {error && (
        <p role="alert" className="border-l-4 border-lava p-4 text-humo-100">
          {error}
        </p>
      )}
      <div className="px-5 py-3 text-right">
        <button type="button" onClick={onClose} className="text-sm font-bold text-humo-300 underline underline-offset-4">
          Cerrar
        </button>
      </div>
    </dialog>
  )
}
