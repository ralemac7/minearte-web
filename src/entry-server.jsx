// Entrada del prerenderizado: genera el HTML de cada página al compilar (SSG)
import { renderToString } from 'react-dom/server'
import Root from './Root.jsx'

export function render(page) {
  return renderToString(<Root page={page} />)
}
