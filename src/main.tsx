import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { AuthProvider } from './contexts/AuthContext.tsx'
import { initElectronBridge } from './lib/electronInit.ts'
import './index.css'

void initElectronBridge()

document.documentElement.setAttribute(
  'data-theme',
  localStorage.getItem('mercen-parts.theme') === 'dark' ? 'dark' : 'light',
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)