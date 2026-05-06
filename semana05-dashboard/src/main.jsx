import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'

/**
 * Punto de entrada de la aplicación React (CSR)
 *
 * createRoot() inyecta el árbol de componentes dentro de <div id="root">
 * Este div está VACÍO en el HTML inicial — eso es Client-Side Rendering.
 *
 * StrictMode: activa comprobaciones adicionales en desarrollo
 * (doble render de efectos, warnings de props deprecadas, etc.)
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
