import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { I18nContextProvider } from './config/contexts/i18nContext/index.tsx'
import { AppContextProvider } from './config/contexts/AppContext/index.tsx'

createRoot(document.getElementById('root')!).render(
  <AppContextProvider>
    <I18nContextProvider>
      <StrictMode>
        <App />
      </StrictMode>
    </I18nContextProvider>
  </AppContextProvider>
)
