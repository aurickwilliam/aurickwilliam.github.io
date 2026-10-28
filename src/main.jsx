import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Always print in light mode, then restore the viewer's theme.
let wasDark = false
window.addEventListener('beforeprint', () => {
  wasDark = document.documentElement.classList.contains('dark')
  document.documentElement.classList.remove('dark')
})
window.addEventListener('afterprint', () => {
  document.documentElement.classList.toggle('dark', wasDark)
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
