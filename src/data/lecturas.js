// Citas biblicas de cada dia (solo la referencia, no el texto: por derechos de autor
// de las traducciones, el campo "texto" se deja vacio para que lo rellenes tu).
export const lecturas = {
  '2026-08-01': {
    primera: { cita: 'Jeremías 26, 11-16.24', texto: '' },
    evangelio: { cita: 'Mateo 14, 1-12', texto: '' }
  },
  '2026-08-02': {
    primera: { cita: 'Isaías 55, 1-3', texto: '' },
    segunda: { cita: 'Romanos 8, 35.37-39', texto: '' },
    evangelio: { cita: 'Mateo 14, 13-21', texto: '' }
  },
  '2026-08-03': {
    primera: { cita: 'Jeremías 28, 1-17', texto: '' },
    evangelio: { cita: 'Mateo 14, 22-36', texto: '' }
  },
  '2026-08-04': {
    primera: { cita: 'Jeremías 30, 1-2.12-15.18-22', texto: '' },
    evangelio: { cita: 'Mateo 15, 1-2.10-14', texto: '' }
  },
  '2026-08-05': {
    primera: { cita: 'Jeremías 31, 1-7', texto: '' },
    evangelio: { cita: 'Mateo 15, 21-28', texto: '' }
  },
  '2026-08-06': {
    // Transfiguracion del Señor
    primera: { cita: 'Daniel 7, 9-10.13-14', texto: '' },
    segunda: { cita: '2 Pedro 1, 16-19', texto: '' },
    evangelio: { cita: 'Mateo 17, 1-9', texto: '' }
  },
  '2026-08-07': {
    primera: { cita: 'Nahún 2, 1.3; 3, 1-3.6-7', texto: '' },
    evangelio: { cita: 'Mateo 16, 24-28', texto: '' }
  },
  '2026-08-08': {
    primera: { cita: 'Habacuc 1, 12–2, 4', texto: '' },
    evangelio: { cita: 'Mateo 17, 14-20', texto: '' }
  },
  '2026-08-09': {
    primera: { cita: '1 Reyes 19, 9a.11-13a', texto: '' },
    segunda: { cita: 'Romanos 9, 1-5', texto: '' },
    evangelio: { cita: 'Mateo 14, 22-33', texto: '' }
  },
  '2026-08-10': {
    primera: { cita: '2 Corintios 9, 6-10', texto: '' },
    evangelio: { cita: 'Juan 12, 24-26', texto: '' }
  }
};

// Lectura que se muestra si la fecha de hoy no tiene entrada (por ejemplo, al
// probar la app fuera de las fechas del campamento).
export const lecturaPorDefecto = {
  primera: { cita: '', texto: 'Aun no hay lectura cargada para hoy.' },
  evangelio: { cita: '', texto: '' }
};
