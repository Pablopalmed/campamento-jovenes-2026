import { dias } from '../data/horario';
import { reuniones } from '../data/reuniones';

export default function Reuniones() {
  const entradas = Object.entries(reuniones);

  return (
    <div className="pantalla">
      <div className="cabecera">
        <span className="eyebrow">Formación</span>
        <h1>Reuniones</h1>
      </div>

      <div className="contenido">
        {entradas.map(([diaId, r]) => {
          const dia = dias.find((d) => d.id === diaId);
          return (
            <div className="tarjeta" key={diaId}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                <div className="tarjeta-titulo">{r.titulo}</div>
                {dia && <span className="chip">{dia.etiqueta}</span>}
              </div>

              {r.citas?.length > 0 && (
                <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {r.citas.map((c, i) => (
                    <span className="texto-atenuado" key={i} style={{ background: 'var(--color-bg)', padding: '2px 8px', borderRadius: 6 }}>
                      {c}
                    </span>
                  ))}
                </div>
              )}

              {r.citasAutores?.map((ca, i) => (
                <div key={i} style={{ marginTop: 12 }}>
                  <div className="texto-atenuado" style={{ marginBottom: 4 }}>{ca.autor}</div>
                  <p style={{ fontStyle: 'italic' }}>{ca.texto}</p>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
