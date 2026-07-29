import { Link } from 'react-router-dom';
import { oracionJovenes } from '../data/oracionJovenes';

export default function OracionJovenes() {
  return (
    <div className="pantalla">
      <div className="cabecera">
        <Link to="/" className="texto-atenuado">← Volver a Inicio</Link>
        <h1 style={{ marginTop: 10 }}>Oración de Jóvenes</h1>
      </div>

      <div className="contenido">
        <div className="tarjeta">
          <p style={{ whiteSpace: 'pre-line' }}>{oracionJovenes}</p>
        </div>
      </div>
    </div>
  );
}
