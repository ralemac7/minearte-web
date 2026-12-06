import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Maintenance from './components/Maintenance.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    {import.meta.env.VITE_SITE_MAINTENANCE === 'true' ? <Maintenance /> : <App />}
  </React.StrictMode>
)

// el HTML prerenderizado se "hidrata"; si no lo hay (tienda, desarrollo) se pinta desde cero
if (root.dataset.prerendered) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
