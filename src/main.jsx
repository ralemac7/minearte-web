import React from 'react'
import ReactDOM from 'react-dom/client'
import Root from './Root.jsx'
import { pageOf } from './lib/seo'
import './index.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <Root page={pageOf(window.location.pathname)} />
  </React.StrictMode>
)

// el HTML prerenderizado se "hidrata"; si no lo hay (tienda, desarrollo) se pinta desde cero
if (root.dataset.prerendered) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
