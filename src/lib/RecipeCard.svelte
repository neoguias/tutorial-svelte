<script lang="ts">
  import type { Recipe } from './types'

  interface Props {
    recipe: Recipe
    onopen: (id: string) => void
  }

  let { recipe, onopen }: Props = $props()
</script>

<li>
  <button onclick={() => onopen(recipe.id)}>
    <strong>{recipe.title}</strong>
    <span>{recipe.minutes} min · {recipe.servings} raciones</span>
  </button>
</li>

<style>
  li {
    list-style: none;
  }

  button {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: 0.5rem;
    background: var(--paper);
    text-align: left;
    color: inherit;
  }

  button:hover {
    border-color: var(--accent);
  }

  span {
    color: var(--muted);
  }
</style>
