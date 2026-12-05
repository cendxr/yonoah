import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import Work from './WorkPage'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Work />
  </StrictMode>,
)
