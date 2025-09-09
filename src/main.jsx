import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Schemes from './schemes.jsx'

//import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Schemes/>
  </StrictMode>,
)
