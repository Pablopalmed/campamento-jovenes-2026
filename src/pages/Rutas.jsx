import { dias } from '../data/horario';
import { rutas } from '../data/rutas';

function Estadistica({ etiqueta, valor }) {
  if (!valor) return null;
  return (
    <div>
      <div className="texto-atenuado" style={{ fontSize: '0.75rem' }}>{etiqueta}</div>
      <div className="franja-texto">{valor}</div>
    </div>
  );
}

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
          const tieneEstadisticas = r.distancia || r.tipoRuta || r.desnivelPositivo;

          return (
            <div className="tarjeta" key={r.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                <div className="tarjeta-titulo">{r.nombre || 'Ruta pendiente de nombre'}</div>
                {dia && <span className="chip">{dia.etiqueta}</span>}
              </div>
              {dia && <div className="texto-atenuado" style={{ marginTop: 2 }}>{dia.fechaTexto}</div>}

              {tieneEstadisticas && (
                <div
                  style={{
                    marginTop: 14,
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                    paddingTop: 12,
                    borderTop: '1px solid var(--color-border)'
                  }}
                >
                  <Estadistica etiqueta="Distancia" valor={r.distancia} />
                  <Estadistica etiqueta="Tipo de ruta" valor={r.tipoRuta} />
                  <Estadistica etiqueta="Desnivel positivo" valor={r.desnivelPositivo} />
                  <Estadistica etiqueta="Desnivel negativo" valor={r.desnivelNegativo} />
                  <Estadistica etiqueta="Altitud máxima" valor={r.altitudMaxima} />
                  <Estadistica etiqueta="Altitud mínima" valor={r.altitudMinima} />
                  <Estadistica etiqueta="Dificultad" valor={r.dificultad} />
                </div>
              )}

              <div style={{ marginTop: 14 }}>
                {r.wikiloc ? (
                  <a href={r.wikiloc} target="_blank" rel="noreferrer" className="chip" style={{ display: 'inline-block' }}>
                    Ver en Wikiloc ↗
                  </a>
                ) : (
                  <span className="texto-atenuado">Pendiente de rellenar</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
