import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Cpp from './Cpp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Cpp />
  </StrictMode>,
)
