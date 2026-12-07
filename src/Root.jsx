import App from './App.jsx'
import Maintenance from './components/Maintenance.jsx'
import ApplyPage from './components/ApplyPage.jsx'
import LegalPage from './components/LegalPage.jsx'

// Con el mantenimiento global activo, todo muestra "en mantenimiento" salvo las postulaciones
// (y Legal e info, que el formulario enlaza). Se ven sueltas, sin menú hacia el resto de la web.
const MAINTENANCE = import.meta.env.VITE_SITE_MAINTENANCE === 'true'

function Standalone({ page }) {
  return (
    <div className="min-h-screen bg-carbon-950">
      <header className="px-4 pt-6 sm:px-6">
        <div className="mx-auto flex max-w-3xl items-center gap-2.5">
          <img src="/logo.webp" alt="Logo de Minearte" className="h-10 w-10 object-contain" />
          <span className="font-display text-lg font-black text-humo-50">Minearte</span>
        </div>
      </header>
      <main className="[&>section]:!pt-10">{page === 'legal' ? <LegalPage /> : <ApplyPage />}</main>
    </div>
  )
}

export default function Root({ page }) {
  if (!MAINTENANCE) return <App initialPage={page} />
  if (page === 'postulaciones' || page === 'legal') return <Standalone page={page} />
  return <Maintenance />
}
