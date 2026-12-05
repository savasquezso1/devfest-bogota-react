# DevFest Bogotá (React + Vite + GSAP)

Port of the single-file HTML site. Same CSS (`src/styles.css`, copied as is), same effects, one component per section.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # static site in dist/

## Where things are
- `src/content.js`: all copy (brand, nav, services, steps, FAQ, ads, logos, typed words). Rebrand here first.
- `src/styles.css`: the full design (colors in `:root`, one block per section).
- `public/textures/crumple.png`: the crumpled-paper texture used as `--crumple`. Swap the file to change it.
- `src/components/`: Nav, Cursor, Hero, Ribbons, Manifesto, HorizontalScroll, Logos, GoogleSection, Services, Process, Faq, Contact, Footer.
- `src/hooks/`: `useFontsReady` (effects wait for fonts), `useLenis` (smooth scroll), `useReveals` (`.rl` / `.rv` reveals).
- `src/gsap.js`: registers ScrollTrigger, Draggable, InertiaPlugin, SplitText once.

## Notes
- GSAP 3.13+ ships SplitText and InertiaPlugin free on npm; check the current GSAP license if the project is commercial.
- Effects use element refs, not global selectors, so each section can be moved or removed on its own.
- Honors `prefers-reduced-motion` (no pinned scroll, reveals or smooth scroll).

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube el proyecto (la rama principal debe llamarse `main`):

       git init
       git add .
       git commit -m "DevFest Bogotá"
       git branch -M main
       git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
       git push -u origin main

2. En GitHub: Settings > Pages > Source: **GitHub Actions**.
3. Cada `git push` a `main` ejecuta `.github/workflows/deploy.yml`, construye el sitio y lo publica en `https://TU-USUARIO.github.io/TU-REPO/`.

`vite.config.js` usa `base: './'`, así que funciona igual en `usuario.github.io` y en `usuario.github.io/repo/`.
Las fotos de los speakers están en `public/speakers/` y los logos en `public/brand/`.
