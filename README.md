# Portafolio — Cristian Florez Revilla

https://portfolio-chi-lyart-84.vercel.app

Next.js sobre Vercel. Lo que lo distingue de una página estática: las cifras de
la apertura y de cada caso de estudio **se leen en vivo** de la API de los
sistemas que describe, con revalidación cada 5 minutos. Si uno de los dos se
cae, su bloque desaparece y el resto de la página sigue en pie —una métrica en
vivo que tumba el portafolio entero es peor que no tenerla.

- `lib/projects.ts` — el contenido: casos de estudio, proyectos anteriores, stack.
- `components/live-reading.tsx` — lectura de las APIs y su presentación.
- `app/globals.css` — el mundo visual: tinta cálida, crema, un acento cinabrio.

```bash
npm install && npm run dev
```
