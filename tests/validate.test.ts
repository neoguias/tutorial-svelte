import { describe, expect, it } from 'vitest'
import { parseIngredient, validateRecipe } from '../src/lib/validate'
import type { RecipeInput } from '../src/lib/types'

const valid: RecipeInput = {
  title: 'Crema de calabaza',
  minutes: '30',
  servings: '4',
  ingredients: '600 g calabaza\n1 cebolla\n2 cucharadas aceite',
  steps: 'Trocea la calabaza.\nCuécela con la cebolla.',
}

describe('parseIngredient', () => {
  it('reads amount, unit and name', () => {
    expect(parseIngredient('400 g harina')).toEqual({ name: 'harina', amount: 400, unit: 'g' })
  })

  it('accepts a decimal comma and no unit', () => {
    expect(parseIngredient('1,5 limones')).toEqual({ name: 'limones', amount: 1.5, unit: '' })
  })

  it('rejects a line without amount', () => {
    expect(parseIngredient('harina')).toBeNull()
  })
})

describe('validateRecipe', () => {
  it('builds a recipe from valid input', () => {
    const { recipe, errors } = validateRecipe(valid)
    expect(errors).toEqual({})
    expect(recipe?.id).toBe('crema-de-calabaza')
    expect(recipe?.ingredients).toHaveLength(3)
    expect(recipe?.steps).toHaveLength(2)
  })

  it('reports every empty field', () => {
    const { recipe, errors } = validateRecipe({
      title: '',
      minutes: '',
      servings: '',
      ingredients: '',
      steps: '',
    })
    expect(recipe).toBeNull()
    expect(Object.keys(errors)).toEqual(['title', 'minutes', 'servings', 'ingredients', 'steps'])
  })

  it('points to the invalid ingredient line', () => {
    const { errors } = validateRecipe({ ...valid, ingredients: '600 g calabaza\nsal' })
    expect(errors.ingredients).toContain('línea 2')
  })

  it('rejects a title that already exists', () => {
    const { errors } = validateRecipe(valid, ['crema-de-calabaza'])
    expect(errors.title).toBe('Ya existe una receta con ese nombre.')
  })
})
