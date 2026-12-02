export interface Ingredient {
  name: string
  amount: number
  unit: string
}

export interface Recipe {
  id: string
  title: string
  minutes: number
  servings: number
  ingredients: Ingredient[]
  steps: string[]
}

export interface RecipeInput {
  title: string
  minutes: string
  servings: string
  ingredients: string
  steps: string
}

export type FormErrors = Partial<Record<keyof RecipeInput, string>>
