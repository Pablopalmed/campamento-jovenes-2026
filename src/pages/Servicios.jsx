import { useState } from 'react';
import { dias } from '../data/horario';
import { servicios } from '../data/servicios';
import { asignaciones } from '../data/serviciosAsignaciones';

export default function Servicios() {
  const [abierto, setAbierto] = useState(null);

  return (
    <div className="pantalla">
      <div className="cabecera">
        <span className="eyebrow">Quien hace que</span>
        <h1>Servicios</h1>
      </div>

      <div className="contenido">
        <div className="tarjeta" style={{ padding: 0, overflowX: 'auto' }}>
          <table className="tabla-servicios">
            <thead>
              <tr>
                <th className="col-servicio">Servicio</th>
                {dias.map((d) => (
                  <th key={d.id}>{d.etiqueta.replace('DIA ', 'D')}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {servicios.map((s) => (
                <tr key={s.id}>
                  <td className="col-servicio">{s.nombre}</td>
                  {dias.map((d) => (
                    <td key={d.id}>{asignaciones[d.id]?.[s.id] || '-'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {servicios.map((s) => {
            const estaAbierto = abierto === s.id;
            return (
              <div className="tarjeta" key={s.id} onClick={() => setAbierto(estaAbierto ? null : s.id)}>
                <div className="tarjeta-titulo">{s.nombre}</div>
                {estaAbierto ? (
                  <p style={{ marginTop: 8 }}>{s.descripcion}</p>
                ) : (
                  <span className="texto-atenuado">Toca para ver en que consiste</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
