import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { expect } from '@playwright/test';

export const APP = pathToFileURL(resolve('dist-test/index.html')).href;

// Opens the app on a fresh profile and collects any page errors, which every test checks at the end.
export async function open(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(APP);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('.sign h1')).toHaveText('Workout Quest');
  return errors;
}

// Walks the 7-question setup with the given answers.
export async function quiz(page, { goal = 'muscle', days = 4, eq = 'gym', exp = 'some', aches = [], unit = 'lb' } = {}) {
  await page.click('[data-a=qquiz]');
  await page.click('[data-a=qnext]');
  await page.click(`[data-a=qset][data-k=goal][data-v=${goal}]`); await page.click('[data-a=qnext]');
  await page.click(`[data-a=qset][data-k=days][data-v="${days}"]`); await page.click('[data-a=qnext]');
  await page.click(`[data-a=qset][data-k=eq][data-v=${eq}]`); await page.click('[data-a=qnext]');
  await page.click(`[data-a=qset][data-k=exp][data-v=${exp}]`); await page.click('[data-a=qnext]');
  for (const a of aches) await page.click(`[data-a=qset][data-k=aches][data-v=${a}]`);
  await page.click('[data-a=qnext]');
  await page.click(`[data-a=qset][data-k=unit][data-v=${unit}]`); await page.click('[data-a=qnext]');
  await page.click('[data-a=qdone]');
}

export const saved = page => page.evaluate(() => JSON.parse(localStorage.getItem('workout-quest-v1')));
