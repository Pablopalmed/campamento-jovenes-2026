import { useState } from 'react';
import { dias } from '../data/horario';
import { oraciones } from '../data/oraciones';
import { lecturas, lecturaPorDefecto } from '../data/lecturas';

const pestanas = [
  { id: 'laudes', etiqueta: 'Laudes' },
  { id: 'completas', etiqueta: 'Completas' },
  { id: 'lecturas', etiqueta: 'Lecturas' }
];

function Vacio() {
  return <span className="vacio">Pendiente de rellenar</span>;
}

function BloqueSalmodia({ salmodia }) {
  return salmodia.map((s, i) => (
    <div className="bloque-oracion" key={i}>
      <h3>Antífona {i + 1}</h3>
      {s.antifona ? <p>{s.antifona}</p> : <Vacio />}
      <div style={{ marginTop: 6 }}>{s.salmo ? <p>{s.salmo}</p> : <Vacio />}</div>
    </div>
  ));
}

export default function Oracion() {
  const [diaSeleccionado, setDiaSeleccionado] = useState(dias[0].id);
  const [tab, setTab] = useState('laudes');

  const dia = dias.find((d) => d.id === diaSeleccionado);
  const oracionDia = oraciones[diaSeleccionado];
  const lecturaDelDia = lecturas[dia?.fechaISO] || lecturaPorDefecto;

  return (
    <div className="pantalla">
      <div className="cabecera">
        <span className="eyebrow">Momento de oracion</span>
        <h1>Oración</h1>
      </div>

      <div className="selector-dias">
        {dias.map((d) => (
          <button
            key={d.id}
            className={'dia-boton' + (d.id === diaSeleccionado ? ' activo' : '')}
            onClick={() => setDiaSeleccionado(d.id)}
          >
            {d.etiqueta}
          </button>
        ))}
      </div>

      <div className="tabs-oracion">
        {pestanas.map((p) => (
          <button
            key={p.id}
            className={'tab-oracion' + (tab === p.id ? ' activo' : '')}
            onClick={() => setTab(p.id)}
          >
            {p.etiqueta}
          </button>
        ))}
      </div>

      <div className="contenido">
        <div className="texto-atenuado" style={{ marginTop: -6 }}>{oracionDia?.fechaTexto}</div>

        {tab === 'laudes' && oracionDia?.laudes && (
          <div className="tarjeta">
            <div className="bloque-oracion">
              <h3>Invocación</h3>
              {oracionDia.laudes.invocacion ? <p>{oracionDia.laudes.invocacion}</p> : <Vacio />}
            </div>
            <div className="bloque-oracion">
              <h3>Antífona inicial</h3>
              {oracionDia.laudes.antifonaInicial ? <p>{oracionDia.laudes.antifonaInicial}</p> : <Vacio />}
            </div>
            <div className="bloque-oracion">
              <h3>Salmo invitatorio</h3>
              {oracionDia.laudes.salmoInvitatorio ? <p>{oracionDia.laudes.salmoInvitatorio}</p> : <Vacio />}
            </div>
            <div className="bloque-oracion">
              <h3>Himno</h3>
              {oracionDia.laudes.himno ? <p>{oracionDia.laudes.himno}</p> : <Vacio />}
            </div>
            <BloqueSalmodia salmodia={oracionDia.laudes.salmodia} />
            <div className="bloque-oracion">
              <h3>Lectura breve</h3>
              {oracionDia.laudes.lecturaBreve ? <p>{oracionDia.laudes.lecturaBreve}</p> : <Vacio />}
            </div>
            <div className="bloque-oracion">
              <h3>Responsorio breve</h3>
              {oracionDia.laudes.responsorioBreve ? <p>{oracionDia.laudes.responsorioBreve}</p> : <Vacio />}
            </div>
            <div className="bloque-oracion">
              <h3>Cántico evangélico</h3>
              {oracionDia.laudes.canticoEvangelico?.antifona ? <p>{oracionDia.laudes.canticoEvangelico.antifona}</p> : <Vacio />}
              <div style={{ marginTop: 6 }}>{oracionDia.laudes.canticoEvangelico?.texto ? <p>{oracionDia.laudes.canticoEvangelico.texto}</p> : <Vacio />}</div>
            </div>
            <div className="bloque-oracion">
              <h3>Preces</h3>
              {oracionDia.laudes.preces ? <p>{oracionDia.laudes.preces}</p> : <Vacio />}
            </div>
            <div className="bloque-oracion">
              <h3>Padrenuestro</h3>
              {oracionDia.laudes.padrenuestro ? <p>{oracionDia.laudes.padrenuestro}</p> : <Vacio />}
            </div>
            <div className="bloque-oracion">
              <h3>Oración final</h3>
              {oracionDia.laudes.oracion ? <p>{oracionDia.laudes.oracion}</p> : <Vacio />}
            </div>
            <div className="bloque-oracion">
              <h3>Bendición</h3>
              {oracionDia.laudes.bendicion ? <p>{oracionDia.laudes.bendicion}</p> : <Vacio />}
            </div>
          </div>
        )}

        {tab === 'completas' && (
          oracionDia?.completas ? (
            <div className="tarjeta">
              <div className="bloque-oracion">
                <h3>Invocación</h3>
                {oracionDia.completas.invocacion ? <p>{oracionDia.completas.invocacion}</p> : <Vacio />}
              </div>
              <div className="bloque-oracion">
                <h3>Examen de conciencia</h3>
                {oracionDia.completas.examenConciencia ? <p>{oracionDia.completas.examenConciencia}</p> : <Vacio />}
              </div>
              <div className="bloque-oracion">
                <h3>Himno</h3>
                {oracionDia.completas.himno ? <p>{oracionDia.completas.himno}</p> : <Vacio />}
              </div>
              <BloqueSalmodia salmodia={oracionDia.completas.salmodia} />
              <div className="bloque-oracion">
                <h3>Lectura breve</h3>
                {oracionDia.completas.lecturaBreve ? <p>{oracionDia.completas.lecturaBreve}</p> : <Vacio />}
              </div>
              <div className="bloque-oracion">
                <h3>Responsorio</h3>
                {oracionDia.completas.responsorio ? <p>{oracionDia.completas.responsorio}</p> : <Vacio />}
              </div>
              <div className="bloque-oracion">
                <h3>Cántico de Simeón</h3>
                {oracionDia.completas.canticoEvangelico?.antifona ? <p>{oracionDia.completas.canticoEvangelico.antifona}</p> : <Vacio />}
                <div style={{ marginTop: 6 }}>{oracionDia.completas.canticoEvangelico?.texto ? <p>{oracionDia.completas.canticoEvangelico.texto}</p> : <Vacio />}</div>
              </div>
              <div className="bloque-oracion">
                <h3>Oración final</h3>
                {oracionDia.completas.oracion ? <p>{oracionDia.completas.oracion}</p> : <Vacio />}
              </div>
              <div className="bloque-oracion">
                <h3>Bendición</h3>
                {oracionDia.completas.bendicion ? <p>{oracionDia.completas.bendicion}</p> : <Vacio />}
              </div>
              <div className="bloque-oracion">
                <h3>Antífona final a la Virgen</h3>
                {oracionDia.completas.antifonaFinalVirgen ? <p>{oracionDia.completas.antifonaFinalVirgen}</p> : <Vacio />}
              </div>
            </div>
          ) : (
            <div className="tarjeta">
              <p className="texto-atenuado">Este día el campamento acaba por la mañana, no hay Completas.</p>
            </div>
          )
        )}

        {tab === 'lecturas' && (
          <div className="tarjeta">
            <div className="bloque-oracion">
              <h3>Primera lectura {lecturaDelDia.primera?.cita && `(${lecturaDelDia.primera.cita})`}</h3>
              {lecturaDelDia.primera?.texto ? <p>{lecturaDelDia.primera.texto}</p> : <Vacio />}
            </div>
            {lecturaDelDia.segunda && (
              <div className="bloque-oracion">
                <h3>Segunda lectura {lecturaDelDia.segunda.cita && `(${lecturaDelDia.segunda.cita})`}</h3>
                {lecturaDelDia.segunda.texto ? <p>{lecturaDelDia.segunda.texto}</p> : <Vacio />}
              </div>
            )}
            <div className="bloque-oracion">
              <h3>Evangelio {lecturaDelDia.evangelio?.cita && `(${lecturaDelDia.evangelio.cita})`}</h3>
              {lecturaDelDia.evangelio?.texto ? <p>{lecturaDelDia.evangelio.texto}</p> : <Vacio />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
