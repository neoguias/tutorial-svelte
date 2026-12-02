<script lang="ts">
  import { recipes } from './recipes.svelte'
  import RecipeCard from './RecipeCard.svelte'
</script>

<input
  type="search"
  placeholder="Busca por nombre o ingrediente"
  aria-label="Buscar recetas"
  bind:value={recipes.query}
/>

<p class="count">
  {recipes.filtered.length} de {recipes.all.length} recetas
</p>

{#if recipes.filtered.length > 0}
  <ul>
    {#each recipes.filtered as recipe (recipe.id)}
      <RecipeCard {recipe} onopen={(id) => recipes.open(id)} />
    {/each}
  </ul>
{:else}
  <p class="empty">Ninguna receta coincide con «{recipes.query}».</p>
{/if}

<style>
  input {
    box-sizing: border-box;
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid var(--line);
    border-radius: 0.5rem;
    font: inherit;
  }

  ul {
    display: grid;
    gap: 0.75rem;
    margin: 0;
    padding: 0;
  }

  .count,
  .empty {
    color: var(--muted);
  }
</style>
