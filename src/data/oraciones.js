// Estructura de Laudes y Completas por dia, siguiendo el esqueleto del documento original.
// Todos los campos de texto se dejan vacios (derechos de autor de las traducciones
// liturgicas): copia y pega tu mismo el contenido desde tu Word en cada campo.
// El dia10 solo tiene Laudes: el campamento acaba esa mañana.

function laudesVacio() {
  return {
    invocacion: '',
    antifonaInicial: '',
    salmoInvitatorio: '',
    himno: '',
    salmodia: [
      { antifona: '', salmo: '' },
      { antifona: '', salmo: '' },
      { antifona: '', salmo: '' }
    ],
    lecturaBreve: '',
    responsorioBreve: '',
    canticoEvangelico: { antifona: '', texto: '' },
    preces: '',
    padrenuestro: '',
    oracion: '',
    bendicion: ''
  };
}

function completasVacio() {
  return {
    examenConciencia: '',
    himno: '',
    salmodia: [
      { antifona: '', salmo: '' },
      { antifona: '', salmo: '' }
    ],
    lecturaBreve: '',
    canticoEvangelico: { antifona: '', texto: '' },
    oracion: '',
    bendicion: '',
    antifonaFinalVirgen: ''
  };
}

export const oraciones = {
  dia1: { fechaTexto: 'SÁBADO 01/08/26', laudes: laudesVacio(), completas: completasVacio() },
  dia2: { fechaTexto: 'DOMINGO 02/08/26', laudes: laudesVacio(), completas: completasVacio() },
  dia3: { fechaTexto: 'LUNES 03/08/26', laudes: laudesVacio(), completas: completasVacio() },
  dia4: { fechaTexto: 'MARTES 04/08/26 - San Juan María Vianney', laudes: laudesVacio(), completas: completasVacio() },
  dia5: { fechaTexto: 'MIÉRCOLES 05/08/26', laudes: laudesVacio(), completas: completasVacio() },
  dia6: { fechaTexto: 'JUEVES 06/08/26 - La Transfiguración del Señor', laudes: laudesVacio(), completas: completasVacio() },
  dia7: { fechaTexto: 'VIERNES 07/08/26', laudes: laudesVacio(), completas: completasVacio() },
  dia8: { fechaTexto: 'SÁBADO 08/08/26 - Santo Domingo de Guzmán', laudes: laudesVacio(), completas: completasVacio() },
  dia9: { fechaTexto: 'DOMINGO 09/08/26', laudes: laudesVacio(), completas: completasVacio() },
  dia10: { fechaTexto: 'LUNES 10/08/26 - San Lorenzo', laudes: laudesVacio() }
};
