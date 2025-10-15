import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AdminSessionProvider } from './context/AdminSessionContext.tsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AdminSessionProvider>
      <App />
    </AdminSessionProvider>
  </BrowserRouter>,
)
