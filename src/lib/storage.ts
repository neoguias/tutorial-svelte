import type { Recipe } from './types'

export const STORAGE_KEY = 'recetario:recetas'

export function loadRecipes(storage: Pick<Storage, 'getItem'>): Recipe[] {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Recipe[]) : []
  } catch {
    return []
  }
}

export function saveRecipes(storage: Pick<Storage, 'setItem'>, recipes: Recipe[]): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(recipes))
}
