import { expect, test } from '@playwright/test'

test('adds a recipe and scales its ingredients', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('listitem')).toHaveCount(3)

  await page.getByRole('button', { name: 'Nueva receta' }).click()
  await page.getByRole('button', { name: 'Guardar receta' }).click()
  await expect(page.getByRole('alert')).toHaveCount(5)

  await page.getByLabel('Nombre').fill('Crema de calabaza')
  await page.getByLabel('Minutos').fill('30')
  await page.getByLabel('Raciones').fill('2')
  await page.getByLabel('Ingredientes').fill('600 g calabaza\n1 cebolla')
  await page.getByLabel('Pasos').fill('Trocea la calabaza.\nCuécela con la cebolla.')
  await page.getByRole('button', { name: 'Guardar receta' }).click()

  await expect(page.getByRole('heading', { name: 'Crema de calabaza' })).toBeVisible()
  await expect(page.getByText('600 g calabaza')).toBeVisible()

  await page.getByRole('button', { name: 'Añadir una ración' }).click()
  await expect(page.getByTestId('servings')).toHaveText('3 raciones')
  await expect(page.getByText('900 g calabaza')).toBeVisible()

  await page.reload()
  await page.getByRole('button', { name: 'Recetario' }).click()
  await expect(page.getByRole('listitem')).toHaveCount(4)
})
