# Lumo Cancún: propuesta de sitio

Rediseño de [lumocancun.com](https://lumocancun.com) hecho con [Astro](https://astro.build).

La portada tiene una calculadora de lote: eliges una pieza y la cantidad, y dibuja cómo se acomodan en un tablero de 130 × 90 cm (corte láser) o en la cama de 33 × 32 cm (impresión 3D). Dice cuántos tableros o tandas lleva el lote y arma el mensaje de WhatsApp con esos datos.

## Uso

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde cambiar cosas

- Textos, fotos, contacto, pasos y preguntas: `src/data/site.ts`
- Piezas de la calculadora y medidas de las máquinas: `src/components/Planner.astro`
- Colores y tipografía: `src/styles/global.css`

Las fotos se cargan desde lumocancun.com. Para producción, cópialas a `public/` y cambia la base en `src/data/site.ts`.

## Publicación

Cada push a `main` publica el sitio en GitHub Pages (`.github/workflows/deploy.yml`). En el repositorio, activa **Settings → Pages → Source: GitHub Actions**.

Mientras sea una propuesta, el sitio muestra una nota arriba y pide a los buscadores no indexarlo. Para quitarla, construye con `CONCEPT=false`.
