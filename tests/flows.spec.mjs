// End-to-end tests of the main flows, at a small phone size.
import { test, expect } from '@playwright/test';
import { open, quiz, saved } from './helpers.mjs';

test('quiz plan: log sets with the rest timer, finish, and it is saved', async ({ page }) => {
  const errors = await open(page);
  await quiz(page, { goal: 'strength' });
  await expect(page.locator('.sign h1')).toHaveText('Upper A');
  await page.click('[data-a=skip]');
  await page.fill('#in-w', '60'); await page.fill('#in-r', '8');
  await page.click('[data-a=logset]');
  await expect(page.locator('.rest')).toBeVisible();
  await expect(page.locator('#rest-t')).toHaveText(/^2:[23]\d$/);
  await page.click('[data-a=restskip]');
  await expect(page.locator('.rest')).toHaveCount(0);
  await page.click('[data-a=end]'); await page.click('[data-a=finish]');
  await expect(page.locator('.sign h1')).toHaveText('Stage clear!');
  await page.reload();
  const d = await saved(page);
  const s = Object.values(d.sessions)[0];
  expect(s.done || !!s.finishedAt).toBeTruthy();
  expect(Object.values(s.ex)[0]).toEqual([{ r: 8, w: 60 }]);
  expect(errors).toEqual([]);
});

test('build my own plan with my own exercise and the library', async ({ page }) => {
  const errors = await open(page);
  await page.click('[data-a=qown]'); await page.click('[data-a=qnext]'); await page.click('[data-a=qnext]');
  await page.click('[data-a=qset][data-k=odays][data-v="2"]'); await page.click('[data-a=qownmake]');
  await expect(page.locator('.sign h1')).toHaveText('Edit day');
  await page.click('[data-a=edadd]'); await page.click('[data-a=cxnew]');
  await page.fill('#cx-n', 'Cable crunch'); await page.selectOption('#cx-m', 'core'); await page.selectOption('#cx-k', 'reps');
  await page.click('[data-a=cxsave]');
  await expect(page.locator('.ern').first()).toContainText('Cable crunch');
  await page.click('.btn[data-a=edsave]');
  await page.click('[data-a=lib]'); await page.fill('#lib-q', 'leg press');
  await page.click('#lib-list [data-a=libcard][data-id=legpress]'); await page.click('[data-a=libadd][data-d=D2]');
  await expect(page.locator('.dlg [role=status]')).toContainText('Added to Day 2');
  await page.reload();
  const d = await saved(page);
  expect(d.profile.plan.days.map(x => x.slots.map(s => s[0]))).toEqual([[Object.keys(d.profile.custom)[0]], ['legpress']]);
  expect(errors).toEqual([]);
});

test('notes show next time; CSV download; delete all data', async ({ page }) => {
  const errors = await open(page);
  await quiz(page);
  await page.click('[data-a=skip]');
  await page.click('[data-a=note]'); await page.fill('#note-in', 'Seat on notch 4'); await page.click('[data-a=notesave]');
  await page.click('[data-a=logset]');
  await page.click('[data-a=end]'); await page.click('[data-a=finish]');
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('workout-quest-v1')); d.profile.doneDays = []; localStorage.setItem('workout-quest-v1', JSON.stringify(d)); });
  await page.reload(); await page.click('[data-a=skip]');
  await expect(page.getByText('Seat on notch 4')).toBeVisible();
  await page.click('[data-a=end]'); await page.click('[data-a=discard]'); await page.click('[data-a=discard]');
  await page.click('[data-a=nav][data-v=plan]');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('[data-a=dlcsv]')]);
  const csv = (await (await import('node:fs/promises')).readFile(await dl.path(), 'utf8')).split('\n');
  expect(csv[0]).toBe('date,workout,week,exercise,set,weight,unit,reps_or_seconds,note');
  expect(csv[1]).toContain('Seat on notch 4');
  await page.click('[data-a=wipe]'); await page.fill('#wipe-in', 'DELETE'); await page.click('[data-a=wipego]');
  await expect(page.locator('.sign h1')).toHaveText('Workout Quest');
  expect(Object.keys((await saved(page)).sessions)).toEqual([]);
  expect(errors).toEqual([]);
});

test('workout screen: rest takes the Log spot, hold an arrow to count, tap to type, night sky', async ({ page }) => {
  const errors = await open(page);
  await quiz(page);
  await page.click('[data-a=skip]');
  await page.waitForTimeout(400); // let the screen wipe finish: raw mouse presses don't wait for it
  const r0 = Number(await page.inputValue('#in-r'));
  const up = page.locator('[data-a=step][data-f=r][data-d="1"]');
  const box = await up.boundingBox();
  await page.mouse.move(box.x + 10, box.y + 10); await page.mouse.down(); await page.waitForTimeout(1300); await page.mouse.up();
  expect(Number(await page.inputValue('#in-r')) - r0).toBeGreaterThan(5);
  await page.click('#in-w'); await page.keyboard.type('4x5');
  await expect(page.locator('#in-w')).toHaveValue('45');
  const before = await page.locator('.stp').first().boundingBox();
  await page.click('[data-a=logset]');
  await expect(page.locator('.slot .rest')).toBeVisible();
  await expect(page.locator('[data-a=logset]')).toHaveCount(0);
  expect((await page.locator('.stp').first().boundingBox()).y).toBe(before.y);
  await page.click('[data-a=restskip]');
  await expect(page.locator('.slot > [data-a=logset]')).toBeVisible();
  await page.click('[data-a=end]'); await page.click('[data-a=keep]');
  await page.click('[data-a=nav][data-v=plan]');
  await page.click('[data-a=theme][data-v=night]');
  await expect(page.locator('body')).toHaveClass(/night/);
  expect(errors).toEqual([]);
});

test('bodyweight-only workout shows reps instead of volume', async ({ page }) => {
  const errors = await open(page);
  await quiz(page);
  await page.click('[data-a=skip]');
  await page.fill('#in-w', '0'); await page.fill('#in-r', '8'); await page.click('[data-a=logset]');
  await page.click('[data-a=end]'); await page.click('[data-a=finish]');
  await expect(page.locator('.wrap .card').first()).toContainText('REPS');
  await expect(page.locator('.wrap .card').first()).toContainText('8');
  expect(errors).toEqual([]);
});
