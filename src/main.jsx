import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';
import { AppRoutes } from './routes/AppRoutes'
import './index.css';

import Login from './pages/Login/Login';
import Home from './pages/Home/Home';
import Motos from './pages/Motos/Motos';
import Veiculos from './pages/Veiculos/Veiculos';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/motos" element={<Motos />} />
        <Route path="/veiculos" element={<Veiculos />} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);