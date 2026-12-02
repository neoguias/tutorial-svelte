# Recetario con Svelte 5 y Vite

Un recetario hecho con Svelte 5 y Vite, sin SvelteKit y sin servidor. Muestra tres recetas de ejemplo con un buscador en vivo, una ficha con un contador de raciones que reescala los ingredientes y un formulario para añadir recetas propias, con validación y mensajes de error. Las recetas nuevas se guardan en `localStorage`.

Usa runes (`$state`, `$derived`, `$effect`, `$props`), un snippet, una transición, estilos con ámbito y un módulo `.svelte.ts` con el estado compartido.

El tutorial completo, paso a paso, está en Neoguias: [Tutorial de introducción a Svelte](https://www.neoguias.com/tutorial-svelte/).

## Cómo arrancarlo

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. Las tres recetas de ejemplo están en `src/data/recipes.json` y se importan al compilar.

Para generar la versión de producción y verla:

```bash
npm run build
npm run preview
```

Los tests de la lógica y del estado usan Vitest, y el test de extremo a extremo usa Playwright:

```bash
npm test
npx playwright install chromium
npm run test:e2e
```

Requiere Node 24. Si prefieres no instalar nada, puedes ejecutar los comandos dentro de la imagen `node:24` de Docker, y el test de Playwright dentro de `mcr.microsoft.com/playwright:v1.65.2-noble`.

## Dónde está cada cosa

- [`src/App.svelte`](src/App.svelte): la cabecera, la vista que toca según el estado y el `$effect` que guarda las recetas nuevas.
- [`src/lib/recipes.svelte.ts`](src/lib/recipes.svelte.ts): el estado compartido, con la búsqueda, la receta elegida y las recetas añadidas.
- [`src/lib/RecipeList.svelte`](src/lib/RecipeList.svelte) y [`src/lib/RecipeCard.svelte`](src/lib/RecipeCard.svelte): el buscador y el listado.
- [`src/lib/RecipeDetail.svelte`](src/lib/RecipeDetail.svelte): la ficha con el contador de raciones.
- [`src/lib/RecipeForm.svelte`](src/lib/RecipeForm.svelte): el formulario, con el snippet de los errores y la transición.
- [`src/lib/scale.ts`](src/lib/scale.ts), [`src/lib/validate.ts`](src/lib/validate.ts) y [`src/lib/storage.ts`](src/lib/storage.ts): la lógica pura, sin Svelte.
- [`src/data/recipes.json`](src/data/recipes.json): las tres recetas de ejemplo.
- [`tests`](tests): los tests de Vitest.
- [`e2e/recipe.spec.ts`](e2e/recipe.spec.ts): el test de Playwright que añade una receta.

## Autor

Creado por [Edu Lázaro](https://edulazaro.com) para [Neoguias](https://www.neoguias.com).

## Licencia

Este ejemplo es software libre con [licencia MIT](LICENSE).
