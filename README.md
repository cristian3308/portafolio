# Portafolio de Cristian

Sitio personal hecho con Next.js 16, React 19 y Tailwind CSS. En español e inglés, con tema claro y oscuro.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Textos en español e inglés | `lib/translations.ts` |
| Proyectos, enlaces y stack | `lib/projects.ts` |
| URL pública del sitio (SEO) | `lib/site.ts` |
| Colores y animaciones | `app/globals.css` |

## CV

Coloca el archivo en `public/cv.pdf`. Los botones de descarga aparecen solos cuando el archivo existe.
