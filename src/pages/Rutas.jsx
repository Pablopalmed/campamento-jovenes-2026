import { dias } from '../data/horario';
import { rutas } from '../data/rutas';

export default function Rutas() {
  return (
    <div className="pantalla">
      <div className="cabecera">
        <span className="eyebrow">Montaña</span>
        <h1>Rutas</h1>
      </div>

      <div className="contenido">
        {rutas.map((r) => {
          const dia = dias.find((d) => d.id === r.dia);
          return (
            <div className="tarjeta" key={r.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                <div className="tarjeta-titulo">{r.nombre || 'Ruta pendiente de nombre'}</div>
                {dia && <span className="chip">{dia.etiqueta}</span>}
              </div>
              {dia && <div className="texto-atenuado" style={{ marginTop: 2 }}>{dia.fechaTexto}</div>}

              <div style={{ marginTop: 12 }}>
                {r.wikiloc ? (
                  <a href={r.wikiloc} target="_blank" rel="noreferrer" className="chip" style={{ display: 'inline-block' }}>
                    Ver en Wikiloc ↗
                  </a>
                ) : (
                  <span className="texto-atenuado">Enlace de Wikiloc pendiente</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
