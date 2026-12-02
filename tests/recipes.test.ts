import { describe, expect, it } from 'vitest'
import { RecipeStore } from '../src/lib/recipes.svelte'
import { loadRecipes, saveRecipes } from '../src/lib/storage'
import type { Recipe } from '../src/lib/types'

const extra: Recipe = {
  id: 'arroz-blanco',
  title: 'Arroz blanco',
  minutes: 20,
  servings: 2,
  ingredients: [{ name: 'arroz', amount: 150, unit: 'g' }],
  steps: ['Cuece el arroz.'],
}

describe('RecipeStore', () => {
  it('starts with the three seed recipes', () => {
    const store = new RecipeStore()
    expect(store.all).toHaveLength(3)
  })

  it('filters by title and by ingredient', () => {
    const store = new RecipeStore()
    store.query = 'gazpa'
    expect(store.filtered.map((recipe) => recipe.id)).toEqual(['gazpacho'])
    store.query = 'huevos'
    expect(store.filtered.map((recipe) => recipe.id)).toEqual(['tortilla-de-patatas'])
  })

  it('adds a recipe, selects it and leaves the form', () => {
    const store = new RecipeStore()
    store.startCreating()
    store.add(extra)
    expect(store.all).toHaveLength(4)
    expect(store.selected?.title).toBe('Arroz blanco')
    expect(store.creating).toBe(false)
  })
})

describe('storage', () => {
  it('saves and loads the recipes', () => {
    const data = new Map<string, string>()
    const storage = {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => void data.set(key, value),
    }
    expect(loadRecipes(storage)).toEqual([])
    saveRecipes(storage, [extra])
    expect(loadRecipes(storage)).toEqual([extra])
  })

  it('ignores corrupt data', () => {
    expect(loadRecipes({ getItem: () => '{no json' })).toEqual([])
  })
})
