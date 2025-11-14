import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ToastContainer } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import { PatientsProvider } from './contexts/PatientsContext.tsx';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PatientsProvider>
      <BrowserRouter>
        <App />
        <ToastContainer />
      </BrowserRouter>
    </PatientsProvider>
  </StrictMode>,
)
