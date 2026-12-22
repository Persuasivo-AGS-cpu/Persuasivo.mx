import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './components/Context/ThemeProvider.jsx'

// Cada página declara su propia descripción; la de index.html es solo para lectores sin JavaScript.
document.querySelector('meta[name="description"][data-static]')?.remove()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)
