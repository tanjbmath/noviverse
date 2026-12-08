// Asteroid dodge: pure game rules with no DOM, so they are easy to test.
// The field is 100 wide and 160 tall. Novi flies near the bottom and steers
// left, right, up and down while rocks fall from the top.
export const FIELD = { w: 100, h: 160 };
const NOVI_RADIUS = 4.2;
const START_LIVES = 3;
const INVULNERABLE_SECONDS = 1.4;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createDodge(seed = 1) {
  return {
    rng: mulberry32(seed),
    time: 0, score: 0, stars: 0, lives: START_LIVES, over: false, hitFlash: 0, invulnerable: 0,
    novi: { x: FIELD.w / 2, y: FIELD.h * 0.8, tilt: 0 },
    rocks: [], gems: [], spawnRock: 0.5, spawnGem: 2,
  };
}

// Difficulty rises gently for the first minute, then levels off.
export function difficulty(time) { return Math.min(1, time / 60); }

// input: { tx, ty } is a target point (finger or pointer), or { dx, dy } in -1..1 (keys).
export function stepDodge(state, dt, input = {}) {
  if (state.over) return state;
  dt = Math.min(dt, 0.05);
  state.time += dt;
  const novi = state.novi, lastX = novi.x;
  if (input.tx !== undefined && input.ty !== undefined) {
    const follow = 1 - Math.exp(-dt * 12);
    novi.x += (input.tx - novi.x) * follow;
    novi.y += (input.ty - novi.y) * follow;
  } else {
    novi.x += (input.dx || 0) * 62 * dt;
    novi.y += (input.dy || 0) * 52 * dt;
  }
  novi.x = Math.max(NOVI_RADIUS, Math.min(FIELD.w - NOVI_RADIUS, novi.x));
  novi.y = Math.max(FIELD.h * 0.3, Math.min(FIELD.h - NOVI_RADIUS - 2, novi.y));
  novi.tilt = Math.max(-1, Math.min(1, (novi.x - lastX) / Math.max(dt, 1e-4) / 60));

  const level = difficulty(state.time);
  state.spawnRock -= dt;
  while (state.spawnRock <= 0) {
    const r = 3 + state.rng() * 5;
    state.rocks.push({ x: r + state.rng() * (FIELD.w - 2 * r), y: -r, r, vy: 34 + level * 34 + state.rng() * 18, spin: state.rng() * 6, vs: (state.rng() - 0.5) * 3 });
    state.spawnRock += 0.95 - level * 0.55 + state.rng() * 0.25;
  }
  state.spawnGem -= dt;
  if (state.spawnGem <= 0) {
    state.gems.push({ x: 6 + state.rng() * (FIELD.w - 12), y: -4, r: 3, vy: 40 });
    state.spawnGem += 2.2 + state.rng() * 2;
  }
  for (const rock of state.rocks) { rock.y += rock.vy * dt; rock.spin += rock.vs * dt; }
  for (const gem of state.gems) gem.y += gem.vy * dt;
  state.rocks = state.rocks.filter(rock => rock.y < FIELD.h + rock.r + 2);
  state.gems = state.gems.filter(gem => gem.y < FIELD.h + 6);

  state.invulnerable = Math.max(0, state.invulnerable - dt);
  state.hitFlash = Math.max(0, state.hitFlash - dt);
  state.gems = state.gems.filter(gem => {
    if (Math.hypot(gem.x - novi.x, gem.y - novi.y) < gem.r + NOVI_RADIUS + 1) { state.stars++; state.score += 50; return false; }
    return true;
  });
  if (!state.invulnerable) {
    // Rocks are drawn a little lumpy, so the hit circle is forgiving.
    const hit = state.rocks.find(rock => Math.hypot(rock.x - novi.x, rock.y - novi.y) < rock.r * 0.85 + NOVI_RADIUS * 0.7);
    if (hit) {
      state.lives--; state.invulnerable = INVULNERABLE_SECONDS; state.hitFlash = 0.35;
      state.rocks = state.rocks.filter(rock => rock !== hit);
      if (state.lives <= 0) state.over = true;
    }
  }
  state.score += dt * 10;
  return state;
}

export function finalScore(state) { return Math.round(state.score); }
