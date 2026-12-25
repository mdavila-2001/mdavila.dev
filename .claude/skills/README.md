# Skills del proyecto

Copias sin modificar de repositorios públicos, fijadas a un commit. Antes de
instalarlas se revisaron todos sus archivos: solo contienen Markdown y licencias,
sin scripts, hooks ni binarios.

| Skills | Origen | Commit | Licencia |
| --- | --- | --- | --- |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) | `719bc4d770751e89b8937629f83a2f87bcdef070` | Apache 2.0 |
| `gsap-core`, `gsap-scrolltrigger`, `gsap-performance` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | `aed9cfd3277740755f6bfc1155c7aa645403b760` | MIT |
| `threejs-*` | [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) | `9dd1234d3a3bbc23be6d0d46bce63c2962b940c6` | MIT |
| `animate`, `review-animations` | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `82d613b20ae1ef6e8c1951232d8f8edabf784f95` | MIT |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `18e8440f8e9eebe072fe1617bf19af957e942a97` | MIT (según su README) |

## Criterio en este proyecto

- Las microinteracciones se hacen con CSS o WAAPI, como pide `animate`. GSAP no
  está instalado: se añade solo si hace falta una secuencia que CSS no resuelva.
- `gsap-react` no se incluye porque el sitio no usa islas de React.
- `animate` y `review-animations` mencionan otras skills de su repositorio
  (por ejemplo, `choreograph`) que aquí no están instaladas.

## Actualizar

Clona el repositorio de origen, compara con `git diff <commit fijado>..HEAD`,
revisa los cambios y actualiza el commit de la tabla.
