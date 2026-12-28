# mdavila.dev

Portafolio de Danny Marcelo Dávila Barrancos, en español e inglés, hecho con Astro y Three.js.

> El sitio se mudó a https://mdavila-2001.github.io/davilabs-portfolio/ y su código sigue en
> [davilabs-portfolio](https://github.com/mdavila-2001/davilabs-portfolio). La dirección anterior,
> https://marcelodaviladev.vercel.app, redirige a la nueva.

## Desarrollo

Requiere Node 22.12 o superior y pnpm.

```bash
pnpm install
pnpm dev
```

`pnpm build` comprueba los tipos y genera el sitio en `dist/`.

## Estructura

```text
src/
├── components/
│   ├── atoms/       piezas mínimas: botón, etiqueta, campo, logo
│   ├── molecules/   grupos con una función: navegación, tarjeta, diagrama
│   ├── organisms/   secciones completas: cabecera, hero, línea de tiempo
│   └── templates/   estructura común de las páginas
├── data/            contenido: perfil, proyectos, experiencia, habilidades
├── i18n/            idiomas, rutas y textos de la interfaz
├── pages/[lang]/    una página por ruta, en /es/ y /en/
├── scripts/         escena 3D del hero
└── styles/          tokens de diseño y estilos base
```

Cada nivel solo importa de los niveles inferiores.

## Editar el contenido

- **Proyectos:** `src/data/projects.ts`. Con `featured: true` aparecen en Inicio.
- **Experiencia:** `src/data/experience.ts`.
- **CV:** reemplaza `public/cv/marcelo-davila-cv.pdf`.

## Publicación

Vercel despliega la rama `master`, pero `vercel.json` redirige todas las rutas al sitio nuevo.

## Skills de diseño

`.claude/skills/` contiene las skills de diseño, animación y 3D que usa Claude Code en este
proyecto. Su [README](.claude/skills/README.md) indica el origen, el commit y la licencia de cada una.
