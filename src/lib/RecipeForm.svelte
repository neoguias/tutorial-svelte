<script lang="ts">
  import { slide } from 'svelte/transition'
  import { recipes } from './recipes.svelte'
  import { validateRecipe } from './validate'
  import type { FormErrors, RecipeInput } from './types'

  let values: RecipeInput = $state({
    title: '',
    minutes: '',
    servings: '',
    ingredients: '',
    steps: '',
  })
  let errors: FormErrors = $state({})

  function submit(event: SubmitEvent) {
    event.preventDefault()
    const result = validateRecipe(
      values,
      recipes.all.map((recipe) => recipe.id),
    )
    errors = result.errors
    if (result.recipe) {
      recipes.add(result.recipe)
    }
  }
</script>

{#snippet fieldError(message: string | undefined)}
  {#if message}
    <p class="error" role="alert" transition:slide>{message}</p>
  {/if}
{/snippet}

<h1>Nueva receta</h1>

<form onsubmit={submit} novalidate>
  <label>
    Nombre
    <input name="title" bind:value={values.title} />
  </label>
  {@render fieldError(errors.title)}

  <div class="row">
    <label>
      Minutos
      <input name="minutes" inputmode="numeric" bind:value={values.minutes} />
    </label>
    <label>
      Raciones
      <input name="servings" inputmode="numeric" bind:value={values.servings} />
    </label>
  </div>
  {@render fieldError(errors.minutes)}
  {@render fieldError(errors.servings)}

  <label>
    Ingredientes (uno por línea, por ejemplo «400 g harina»)
    <textarea name="ingredients" rows="5" bind:value={values.ingredients}></textarea>
  </label>
  {@render fieldError(errors.ingredients)}

  <label>
    Pasos (uno por línea)
    <textarea name="steps" rows="5" bind:value={values.steps}></textarea>
  </label>
  {@render fieldError(errors.steps)}

  <button type="submit">Guardar receta</button>
</form>

<style>
  form {
    display: grid;
    gap: 0.75rem;
  }

  label {
    display: grid;
    gap: 0.25rem;
    font-weight: 600;
  }

  input,
  textarea {
    padding: 0.6rem 0.75rem;
    border: 1px solid var(--line);
    border-radius: 0.5rem;
    font: inherit;
    font-weight: 400;
  }

  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  .error {
    margin: 0;
    color: #b42318;
  }

  button {
    justify-self: start;
    padding: 0.6rem 1.25rem;
    border: 0;
    border-radius: 0.5rem;
    background: var(--accent);
    color: white;
    font-weight: 600;
  }
</style>
