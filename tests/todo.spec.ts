import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('milk');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('peanut');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('tea');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('coffee');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('dog');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('cat');
  await expect(page.getByTestId('text-input')).toBeVisible();
  await expect(page.getByText('milk')).toBeVisible();
  await expect(page.getByText('coffee')).toBeVisible();
  await expect(page.getByTestId('todo-list').getByText('tea')).toBeVisible();
});