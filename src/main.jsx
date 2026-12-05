import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Maintenance from './components/Maintenance.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {import.meta.env.VITE_SITE_MAINTENANCE === 'true' ? <Maintenance /> : <App />}
  </React.StrictMode>,
)
