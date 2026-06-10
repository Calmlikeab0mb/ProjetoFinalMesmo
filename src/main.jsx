import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import './index.css';

import Login from './routes/Login/Login';
import Home from './routes/Home/Home';
import Motos from './routes/Motos/Motos';
import Veiculos from './routes/Veiculos/Veiculos';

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