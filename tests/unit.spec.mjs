// Unit tests for the pure logic: plan builder, sets and reps, data checks, weight suggestions, plates.
// They call into the app through the test hook (window.__wq) that only dist-test/ includes.
import { test, expect } from '@playwright/test';
import { APP } from './helpers.mjs';

test.beforeEach(async ({ page }) => { await page.goto(APP); });

test('plan builder: every split, gear and ache combination gives sensible days', async ({ page }) => {
  const problems = await page.evaluate(() => {
    const { genPlan, EX } = window.__wq, out = [];
    const ok = { gym: ['g', 'd', 'b', 'p'], db: ['d', 'b'], home: ['b'] };
    for (const days of [2, 3, 4, 5, 6]) for (const eq of ['gym', 'db', 'home']) for (const bar of [false, true])
      for (const aches of [[], ['neck'], ['knees', 'lowback'], ['shoulders']]) for (const exp of ['new', 'some', 'exp']) {
        const a = { goal: 'muscle', days, eq, bar, exp, aches, unit: 'lb' }, p = genPlan(a), tag = JSON.stringify(a);
        if (p.days.length !== days) out.push(tag + ': wrong number of days');
        for (const d of p.days) {
          const ids = d.slots.map(s => s[0]);
          if (new Set(ids).size !== ids.length) out.push(tag + ': repeated move in ' + d.n);
          if (ids.length < 3) out.push(tag + ': only ' + ids.length + ' moves in ' + d.n);
          for (const id of ids) {
            const e = EX[id];
            if (!(ok[eq].includes(e.eq) || (e.eq === 'p' && (bar || eq === 'gym')))) out.push(tag + ': ' + id + ' needs other gear');
            if ((e.av || []).some(x => aches.includes(x))) out.push(tag + ': ' + id + ' loads a sore spot');
          }
        }
      }
    return out;
  });
  expect(problems).toEqual([]);
});

test('sets and reps follow the goal and experience', async ({ page }) => {
  const r = await page.evaluate(() => {
    const { rx } = window.__wq;
    return {
      strengthMain: rx('bbbench', 0, { goal: 'strength', exp: 'some' }).slice(1, 4),
      strengthNew: rx('bbbench', 0, { goal: 'strength', exp: 'new' }).slice(1, 4),
      muscleAccessory: rx('latraise', 5, { goal: 'muscle', exp: 'some' }).slice(1, 4),
      hold: rx('plank', 6, { goal: 'muscle', exp: 'some' }).slice(1, 4),
      experiencedMain: rx('legpress', 0, { goal: 'muscle', exp: 'exp' })[1],
    };
  });
  expect(r.strengthMain).toEqual([3, 4, 6]);
  expect(r.strengthNew).toEqual([3, 6, 8]);
  expect(r.muscleAccessory).toEqual([2, 12, 15]);
  expect(r.hold).toEqual([2, 20, 40]);
  expect(r.experiencedMain).toBe(4);
});

test('saved plans are checked: junk rejected, empty days kept, numbers clamped', async ({ page }) => {
  const r = await page.evaluate(() => {
    const { normPlan } = window.__wq;
    const good = normPlan({ name: 'Mine', days: [{ id: 'D1', n: 'Push', slots: [['dbbench', 99, 0, 500, '', '']] }, { id: 'D2', n: 'Empty', slots: [] }] });
    return {
      junk: [normPlan(null), normPlan({ days: [] }), normPlan({ days: [{ id: 'bad id!', slots: [] }] })],
      days: good.days.map(d => d.slots.length),
      slot: good.days[0].slots[0],
      unknownMoveDropped: normPlan({ days: [{ id: 'D1', slots: [['nope', 3, 8, 12]] }] }).days[0].slots.length,
    };
  });
  expect(r.junk).toEqual([null, null, null]);
  expect(r.days).toEqual([1, 0]);
  expect(r.slot.slice(0, 4)).toEqual(['dbbench', 8, 8, 300]);
  expect(r.unknownMoveDropped).toBe(0);
});

test('your own exercises are checked before they join the library', async ({ page }) => {
  const r = await page.evaluate(() => {
    const { normCustom, applyCustom, EX } = window.__wq;
    const c = normCustom({ c_abc123: { n: '  Cable crunch  ', k: 'weird', m: 'nope', inc: 7 }, bad: { n: 'x' }, c_noname: { n: ' ' } });
    applyCustom(c);
    return { keys: Object.keys(c), item: c.c_abc123, inLibrary: !!EX.c_abc123 && EX.c_abc123.custom };
  });
  expect(r.keys).toEqual(['c_abc123']);
  expect(r.item).toMatchObject({ n: 'Cable crunch', k: 'load', m: 'core', inc: 5, per: '' });
  expect(r.inLibrary).toBe(true);
});

test('weight suggestions: add weight after a clean session, go lighter in week 4', async ({ page }) => {
  const r = await page.evaluate(() => {
    const { suggest, EX } = window.__wq, x = { lo: 8, hi: 12 }, ex = EX.dbbench;
    const hit = { sets: [{ w: 50, r: 12 }, { w: 50, r: 12 }] }, miss = { sets: [{ w: 50, r: 12 }, { w: 50, r: 9 }] };
    return { up: suggest(ex, x, 2, hit), same: suggest(ex, x, 2, miss).kind, deload: suggest(ex, x, 4, hit), first: suggest(ex, x, 1, null).kind };
  });
  expect(r.up).toEqual({ kind: 'up', w: 55 });
  expect(r.same).toBe('same');
  expect(r.deload).toEqual({ kind: 'deload', w: 45 });
  expect(r.first).toBe('new');
});

test('plate calculator', async ({ page }) => {
  const r = await page.evaluate(() => {
    const { plateText } = window.__wq;
    return [plateText(0), plateText(30), plateText(45), plateText(135), plateText(185), plateText(100), plateText(48)];
  });
  expect(r).toEqual([
    'Enter a weight to see the plates per side.', 'Less than the 45 lb bar.', 'Just the bar · bar 45 lb',
    'Per side: 45 · bar 45 lb', 'Per side: 45 + 25 · bar 45 lb', 'Per side: 25 + 2.5 · bar 45 lb', 'Just the bar (≈) · bar 45 lb',
  ]);
});
