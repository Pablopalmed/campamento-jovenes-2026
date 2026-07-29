# Campamento Jovenes 2026

PWA del campamento de jovenes: horario, actividades, grupos, servicios,
oracion, reuniones y rutas. Funciona sin conexion a internet.

## Arrancar en local

```
npm install
npm run dev
```

## Publicar (build + GitHub Pages)

El repo ya trae un workflow de GitHub Actions (`.github/workflows/deploy.yml`)
que compila y publica automaticamente en cada push a `main`. Solo hay que
activar en Settings -> Pages -> Source: GitHub Actions.

## Contenido pendiente de rellenar tu mismo

Por temas de derechos de autor de traducciones liturgicas, los siguientes
archivos tienen la estructura lista pero el texto vacio, para que lo copies
y pegues desde tus propias fuentes:

- `src/data/oraciones.js` -> Laudes y Completas de cada dia
- `src/data/lecturas.js` -> texto de las lecturas de cada dia (las citas ya
  estan puestas)

Y estos otros archivos tienen datos pendientes de que los completes cuando
los tengas:

- `src/data/rutas.js` -> nombre y enlace de Wikiloc de las 3 rutas
- `src/data/actividades.js` -> actividad de la tarde del domingo 09/08
  (`act-d9-tarde`)

## Calculo del dia actual

De momento `Inicio.jsx` siempre muestra el Dia 1. Pendiente: calcular el dia
real segun la fecha del dispositivo comparando con `fechaISO` de cada dia en
`src/data/horario.js`.
