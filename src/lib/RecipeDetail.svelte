<script lang="ts">
  import { recipes } from './recipes.svelte'
  import { formatIngredient, scaleIngredients } from './scale'
  import type { Recipe } from './types'

  let { recipe }: { recipe: Recipe } = $props()

  let chosen = $state<number | null>(null)
  let servings = $derived(chosen ?? recipe.servings)
  let ingredients = $derived(scaleIngredients(recipe.ingredients, recipe.servings, servings))
</script>

<button class="back" onclick={() => recipes.backToList()}>← Volver al listado</button>

<h1>{recipe.title}</h1>
<p class="meta">{recipe.minutes} minutos</p>

<div class="servings">
  <button aria-label="Quitar una ración" onclick={() => (chosen = servings - 1)} disabled={servings <= 1}>−</button>
  <span data-testid="servings">{servings} {servings === 1 ? 'ración' : 'raciones'}</span>
  <button aria-label="Añadir una ración" onclick={() => (chosen = servings + 1)} disabled={servings >= 50}>+</button>
</div>

<h2>Ingredientes</h2>
<ul>
  {#each ingredients as ingredient (ingredient.name)}
    <li>{formatIngredient(ingredient)}</li>
  {/each}
</ul>

<h2>Preparación</h2>
<ol>
  {#each recipe.steps as step}
    <li>{step}</li>
  {/each}
</ol>

<style>
  .back {
    border: 0;
    background: none;
    color: var(--muted);
    padding: 0;
  }

  .meta {
    color: var(--muted);
  }

  .servings {
    display: inline-flex;
    align-items: center;
    gap: 1rem;
    padding: 0.25rem;
    border: 1px solid var(--line);
    border-radius: 0.5rem;
    background: var(--paper);
  }

  .servings button {
    width: 2rem;
    height: 2rem;
    border: 0;
    border-radius: 0.375rem;
    background: var(--accent);
    color: white;
    font-size: 1.25rem;
  }

  .servings button:disabled {
    background: var(--line);
    cursor: not-allowed;
  }

  li {
    margin-bottom: 0.4rem;
  }
</style>
