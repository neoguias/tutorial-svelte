import { describe, expect, it } from 'vitest'
import { formatIngredient, scaleIngredients } from '../src/lib/scale'

const ingredients = [
  { name: 'harina', amount: 200, unit: 'g' },
  { name: 'huevos', amount: 3, unit: '' },
]

describe('scaleIngredients', () => {
  it('doubles the amounts when the servings double', () => {
    const scaled = scaleIngredients(ingredients, 2, 4)
    expect(scaled.map((ingredient) => ingredient.amount)).toEqual([400, 6])
  })

  it('keeps decimals with two digits at most', () => {
    const scaled = scaleIngredients(ingredients, 4, 1)
    expect(scaled.map((ingredient) => ingredient.amount)).toEqual([50, 0.75])
  })

  it('does not modify the original list', () => {
    scaleIngredients(ingredients, 2, 4)
    expect(ingredients[0].amount).toBe(200)
  })
})

describe('formatIngredient', () => {
  it('writes the amount, the unit and the name', () => {
    expect(formatIngredient(ingredients[0])).toBe('200 g harina')
  })

  it('skips the unit when there is none', () => {
    expect(formatIngredient(ingredients[1])).toBe('3 huevos')
  })
})
