import seed from '../data/recipes.json'
import type { Recipe } from './types'

export class RecipeStore {
  custom = $state<Recipe[]>([])
  query = $state('')
  selectedId = $state<string | null>(null)
  creating = $state(false)

  all = $derived<Recipe[]>([...(seed as Recipe[]), ...this.custom])

  filtered = $derived.by(() => {
    const term = this.query.trim().toLowerCase()
    if (term === '') return this.all
    return this.all.filter(
      (recipe) =>
        recipe.title.toLowerCase().includes(term) ||
        recipe.ingredients.some((ingredient) => ingredient.name.toLowerCase().includes(term)),
    )
  })

  selected = $derived(this.all.find((recipe) => recipe.id === this.selectedId) ?? null)

  add(recipe: Recipe) {
    this.custom.push(recipe)
    this.selectedId = recipe.id
    this.creating = false
  }

  open(id: string) {
    this.selectedId = id
    this.creating = false
  }

  startCreating() {
    this.creating = true
    this.selectedId = null
  }

  backToList() {
    this.selectedId = null
    this.creating = false
  }
}

export const recipes = new RecipeStore()
