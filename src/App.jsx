import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import Horario from './pages/Horario';
import Actividades from './pages/Actividades';
import Grupos from './pages/Grupos';
import Servicios from './pages/Servicios';
import Oracion from './pages/Oracion';
import Reuniones from './pages/Reuniones';
import Rutas from './pages/Rutas';
import OracionJovenes from './pages/OracionJovenes';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/horario" element={<Horario />} />
        <Route path="/actividades" element={<Actividades />} />
        <Route path="/grupos" element={<Grupos />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/oracion" element={<Oracion />} />
        <Route path="/reuniones" element={<Reuniones />} />
        <Route path="/rutas" element={<Rutas />} />
        <Route path="/oracion-jovenes" element={<OracionJovenes />} />
      </Routes>
      <Navbar />
    </HashRouter>
  );
}
