import test from 'node:test';
import assert from 'node:assert/strict';
import { createDodge, stepDodge, FIELD, finalScore, difficulty } from '../src/core/dodge.js';

test('same seed gives the same game', () => {
  const a = createDodge(7), b = createDodge(7);
  for (let i = 0; i < 200; i++) { stepDodge(a, 0.02, { dx: 0 }); stepDodge(b, 0.02, { dx: 0 }); }
  assert.deepEqual(a.rocks, b.rocks);
});

test('Novi stays inside the field', () => {
  const g = createDodge(1);
  for (let i = 0; i < 300; i++) stepDodge(g, 0.02, { dx: 1, dy: 1 });
  assert.ok(g.novi.x <= FIELD.w && g.novi.y <= FIELD.h);
  for (let i = 0; i < 600; i++) stepDodge(g, 0.02, { tx: -50, ty: -50 });
  assert.ok(g.novi.x >= 0 && g.novi.y >= FIELD.h * 0.3 - 1e-9);
});

test('a rock on Novi costs a life, then Novi is briefly safe', () => {
  const g = createDodge(1);
  g.spawnRock = 99; g.spawnGem = 99;
  g.rocks.push({ x: g.novi.x, y: g.novi.y, r: 5, vy: 0, spin: 0, vs: 0 });
  stepDodge(g, 0.016, {});
  assert.equal(g.lives, 2);
  g.rocks.push({ x: g.novi.x, y: g.novi.y, r: 5, vy: 0, spin: 0, vs: 0 });
  stepDodge(g, 0.016, {});
  assert.equal(g.lives, 2);
});

test('three hits end the game and stepping stops', () => {
  const g = createDodge(1);
  g.spawnRock = 99; g.spawnGem = 99;
  for (let i = 0; i < 3; i++) {
    g.invulnerable = 0;
    g.rocks.push({ x: g.novi.x, y: g.novi.y, r: 5, vy: 0, spin: 0, vs: 0 });
    stepDodge(g, 0.016, {});
  }
  assert.equal(g.over, true);
  const t = g.time; stepDodge(g, 0.1, {});
  assert.equal(g.time, t);
});

test('star gems add 50 points and difficulty is capped', () => {
  const g = createDodge(1);
  g.spawnRock = 99; g.spawnGem = 99;
  g.gems.push({ x: g.novi.x, y: g.novi.y, r: 3, vy: 0 });
  stepDodge(g, 0.016, {});
  assert.equal(g.stars, 1);
  assert.ok(finalScore(g) >= 50);
  assert.equal(difficulty(1000), 1);
});
