import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="601110596320-eb7s1af683gqq8t0nf11q6g6qon70fia.apps.googleusercontent.com">

    <BrowserRouter>
     <App />
    </BrowserRouter>
    </GoogleOAuthProvider>
  </StrictMode>,
)
