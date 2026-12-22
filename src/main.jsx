import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { findPage } from './pages.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

if (root.hasChildNodes() && !root.dataset.static) {
  // La página ya viene completa: React solo la vuelve interactiva.
  findPage(window.location.pathname).View.preload().then(() => hydrateRoot(root, app))
} else {
  // Desarrollo local y 404.html, que se sirve para cualquier dirección inexistente.
  document.head.querySelectorAll('title, meta[property], meta[name]:not([name="viewport"]), link[rel="canonical"]').forEach((el) => el.remove())
  createRoot(root).render(app)
}
