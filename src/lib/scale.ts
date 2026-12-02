import type { Ingredient } from './types'

export function scaleIngredients(
  ingredients: Ingredient[],
  baseServings: number,
  servings: number,
): Ingredient[] {
  const factor = servings / baseServings
  return ingredients.map((ingredient) => ({
    ...ingredient,
    amount: Math.round(ingredient.amount * factor * 100) / 100,
  }))
}

export function formatIngredient({ amount, unit, name }: Ingredient): string {
  const quantity = new Intl.NumberFormat('es-ES').format(amount)
  return [quantity, unit, name].filter(Boolean).join(' ')
}
