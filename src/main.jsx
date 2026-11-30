import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'

// Pega a <div id="root"> do index.html e desenha o React dentro dela
createRoot(document.getElementById('root')).render(
  // StrictMode: só avisa de problemas no código durante o desenvolvimento
  <StrictMode>
    {/* BrowserRouter habilita as rotas (URLs) e o <Link> em todo o app.
        Tudo que usa rota precisa estar dentro dele */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
