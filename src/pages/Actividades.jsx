import { dias } from '../data/horario';
import { actividades } from '../data/actividades';

const ORDEN_FRANJAS = ['Mañana', 'Tarde', 'Noche'];

export default function Actividades() {
  return (
    <div className="pantalla">
      <div className="cabecera">
        <span className="eyebrow">Detalle</span>
        <h1>Actividades</h1>
      </div>

      <div className="contenido">
        {dias.map((dia) => {
          const actividadesDelDia = actividades.filter((a) => a.dia === dia.id);
          if (actividadesDelDia.length === 0) return null;

          return (
            <div key={dia.id}>
              <h2 style={{ margin: '6px 0 10px', color: 'var(--color-red)', fontSize: '1.1rem' }}>
                {dia.etiqueta} · {dia.fechaTexto}
              </h2>

              {ORDEN_FRANJAS.map((franja) => {
                const actividadesFranja = actividadesDelDia.filter((a) => a.franja === franja);
                if (actividadesFranja.length === 0) return null;

                return (
                  <div key={franja} style={{ marginBottom: 14 }}>
                    <div className="texto-atenuado" style={{ marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.75rem' }}>
                      {franja}
                    </div>
                    <div className="tarjeta" style={{ padding: 0 }}>
                      {actividadesFranja.map((act, i) => (
                        <div
                          key={act.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '12px 16px',
                            borderBottom: i < actividadesFranja.length - 1 ? '1px solid var(--color-border)' : 'none'
                          }}
                        >
                          <div className="franja-texto">{act.nombre || <span className="texto-atenuado">Pendiente</span>}</div>
                          {act.responsable && <span className="chip">{act.responsable}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
