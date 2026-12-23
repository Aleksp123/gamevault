import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import PonudnikPodatkov from './components/PonudnikPodatkov'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PonudnikPodatkov>
        <App />
      </PonudnikPodatkov>
    </BrowserRouter>
  </StrictMode>,
)
