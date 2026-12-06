// Entrada del prerenderizado: genera el HTML de cada página al compilar (SSG)
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import Maintenance from './components/Maintenance.jsx'

export function render(page) {
  const maintenance = import.meta.env.VITE_SITE_MAINTENANCE === 'true'
  return renderToString(maintenance ? <Maintenance /> : <App initialPage={page} />)
}
