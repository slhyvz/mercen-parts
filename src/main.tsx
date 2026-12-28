import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { AuthProvider } from './contexts/AuthContext.tsx'
import { initExtensionDiscovery } from './lib/extensionBridge.ts'
import { initElectronBridge } from './lib/electronInit.ts'
import './index.css'

document.documentElement.setAttribute(
  'data-theme',
  localStorage.getItem('mercen-parts.theme') === 'dark' ? 'dark' : 'light',
)

async function bootstrap() {
  initExtensionDiscovery()
  await initElectronBridge()
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AuthProvider>
        <App />
      </AuthProvider>
    </StrictMode>,
  )
}

void bootstrap()