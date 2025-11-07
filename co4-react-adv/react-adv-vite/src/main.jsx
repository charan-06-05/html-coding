import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
//import Reactlazydem0 from './Reactlazydemo.jsx'
import ErrorBoundariesDemo from './ErrorBoundariesDemo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundariesDemo/>
  </StrictMode>,
)
