import { Routes, Route } from 'react-router-dom';

import Login from './pages/Login/Login';
import Home from './pages/Home/Home';
import Motos from './pages/Motos/Motos';
import Veiculos from './pages/Veiculos/Veiculos';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/motos" element={<Motos />} />
      <Route path="/veiculos" element={<Veiculos />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;