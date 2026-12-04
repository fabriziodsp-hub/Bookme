import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { login, noSplash, SLUG } from './helpers';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];

test('client switches the language; the choice is kept on reload (D-073)', async ({ page }) => {
  await noSplash(page);
  await page.goto(`/${SLUG}`);
  await expect(page.getByRole('link', { name: 'Termin buchen' }).first()).toBeVisible();
  const sel = page.getByLabel('Sprache · Language · Lingua');
  await sel.selectOption('it');
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(page.getByRole('link', { name: 'Prenota un appuntamento' }).first()).toBeVisible();
  await page.reload();
  await expect(page.getByRole('link', { name: 'Prenota un appuntamento' }).first()).toBeVisible();
  const r = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(r.violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
  await page.getByLabel('Sprache · Language · Lingua').selectOption('en');
  await expect(page.getByRole('link', { name: 'Book an appointment' }).first()).toBeVisible();
});

test('staff choose the language in Einstellungen › Ansicht (D-073)', async ({ page }) => {
  await login(page);
  await page.goto(`/${SLUG}/team/einstellungen/ansicht`);
  await page.getByRole('button', { name: 'English' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('link', { name: 'Calendar' })).toBeVisible();
  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.getByRole('link', { name: 'Kalender' })).toBeVisible();
});
