<script lang="ts">
  import { recipes } from './lib/recipes.svelte'
  import { loadRecipes, saveRecipes } from './lib/storage'
  import RecipeList from './lib/RecipeList.svelte'
  import RecipeDetail from './lib/RecipeDetail.svelte'
  import RecipeForm from './lib/RecipeForm.svelte'

  recipes.custom = loadRecipes(localStorage)

  $effect(() => {
    saveRecipes(localStorage, $state.snapshot(recipes.custom))
  })
</script>

<header>
  <button class="brand" onclick={() => recipes.backToList()}>Recetario</button>
  <button class="primary" onclick={() => recipes.startCreating()}>Nueva receta</button>
</header>

<main>
  {#if recipes.creating}
    <RecipeForm />
  {:else if recipes.selected}
    <RecipeDetail recipe={recipes.selected} />
  {:else}
    <RecipeList />
  {/if}
</main>

<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 44rem;
    margin: 0 auto;
    padding: 1.25rem 1rem;
  }

  .brand {
    border: 0;
    background: none;
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--accent);
  }

  .primary {
    padding: 0.5rem 1rem;
    border: 0;
    border-radius: 0.5rem;
    background: var(--accent);
    color: white;
    font-weight: 600;
  }

  main {
    max-width: 44rem;
    margin: 0 auto;
    padding: 0 1rem 3rem;
  }
</style>
