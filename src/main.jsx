import React from 'react'
import ReactDOM from 'react-dom/client'
import Root from './Root.jsx'
import { pageOf } from './lib/seo'
import { isWiki, loadWiki } from './lib/wiki'
import './index.css'

const root = document.getElementById('root')
const page = pageOf(window.location.pathname)
const app = (
  <React.StrictMode>
    <Root page={page} />
  </React.StrictMode>
)

// el HTML prerenderizado se "hidrata"; si no lo hay (tienda, desarrollo) se pinta desde cero
const mount = () => {
  if (root.dataset.prerendered) ReactDOM.hydrateRoot(root, app)
  else ReactDOM.createRoot(root).render(app)
}

// la wiki necesita su contenido antes de pintarse, para no borrar lo que ya trae el HTML
if (isWiki(page)) loadWiki().then(mount)
else mount()
