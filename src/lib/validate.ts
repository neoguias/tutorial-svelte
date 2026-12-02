import type { FormErrors, Ingredient, Recipe, RecipeInput } from './types'

export const UNITS = ['g', 'kg', 'ml', 'l', 'cucharadas', 'cucharaditas', 'dientes']

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function parseIngredient(line: string): Ingredient | null {
  const match = line.trim().match(/^(\d+(?:[.,]\d+)?)\s+(.+)$/)
  if (!match) return null

  const amount = Number(match[1].replace(',', '.'))
  const words = match[2].split(/\s+/)
  const unit = UNITS.includes(words[0]) && words.length > 1 ? words.shift()! : ''
  const name = words.join(' ')

  if (amount <= 0 || name === '') return null
  return { name, amount, unit }
}

function lines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
}

export function validateRecipe(
  input: RecipeInput,
  existingIds: string[] = [],
): { recipe: Recipe | null; errors: FormErrors } {
  const errors: FormErrors = {}

  const title = input.title.trim()
  if (title.length < 3) {
    errors.title = 'El nombre debe tener al menos 3 caracteres.'
  } else if (existingIds.includes(slugify(title))) {
    errors.title = 'Ya existe una receta con ese nombre.'
  }

  const minutes = Number(input.minutes)
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) {
    errors.minutes = 'Indica los minutos como un número entre 1 y 600.'
  }

  const servings = Number(input.servings)
  if (!Number.isInteger(servings) || servings < 1 || servings > 50) {
    errors.servings = 'Las raciones deben ser un número entre 1 y 50.'
  }

  const ingredients: Ingredient[] = []
  const ingredientLines = lines(input.ingredients)
  if (ingredientLines.length === 0) {
    errors.ingredients = 'Añade al menos un ingrediente.'
  }
  for (const [index, line] of ingredientLines.entries()) {
    const ingredient = parseIngredient(line)
    if (!ingredient) {
      errors.ingredients = `La línea ${index + 1} no es válida. Usa el formato «400 g harina».`
      break
    }
    ingredients.push(ingredient)
  }

  const steps = lines(input.steps)
  if (steps.length === 0) {
    errors.steps = 'Añade al menos un paso.'
  }

  if (Object.keys(errors).length > 0) {
    return { recipe: null, errors }
  }

  return {
    recipe: { id: slugify(title), title, minutes, servings, ingredients, steps },
    errors,
  }
}
