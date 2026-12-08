import { createDodge, stepDodge, finalScore, FIELD } from '../core/dodge.js';

const BEST_KEY = 'noviverse.dodge.best.v1';
function readBest() { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } }
function writeBest(value) { try { localStorage.setItem(BEST_KEY, String(value)); } catch { /* session only */ } }

// Asteroid dodge: steer Novi with a finger, mouse or arrow keys / WASD.
export function dodgeActivity(ui, { reduced = false, sound = null } = {}) {
  ui.openModal(`<div class="game-wrap">
    <p class="eyebrow">NOVI’S FLIGHT SCHOOL</p>
    <h2 id="modal-title">Asteroid dodge</h2>
    <div class="game-hud" aria-live="off"><span id="g-score">0</span><span id="g-lives" aria-label="Lives"></span><span id="g-best"></span></div>
    <div class="game-stage"><canvas id="g-canvas" width="400" height="640" aria-label="Asteroid dodge game. Drag to steer Novi, or use the arrow keys."></canvas>
      <div class="game-overlay" id="g-overlay"></div></div>
    <p class="muted game-help">Drag anywhere to steer Novi. Arrow keys or WASD also work. Grab the stars, dodge the rocks.</p>
  </div>`, () => { alive = false; cancelAnimationFrame(raf); removeEventListener('keydown', onKey); removeEventListener('keyup', onKeyUp); document.removeEventListener('visibilitychange', onVis); });
  const modal = ui.elements.modal;
  modal.classList.add('game-open');
  modal.addEventListener('close', () => modal.classList.remove('game-open'), { once: true });
  const canvas = modal.querySelector('#g-canvas'), ctx = canvas.getContext('2d');
  const overlay = modal.querySelector('#g-overlay'), scoreEl = modal.querySelector('#g-score'), livesEl = modal.querySelector('#g-lives'), bestEl = modal.querySelector('#g-best');
  const S = canvas.width / FIELD.w;
  let alive = true, raf = 0, last = 0, state = null, running = false, best = readBest();
  const keys = new Set(); let target = null;
  const stars = Array.from({ length: 46 }, (_, i) => ({ x: (i * 37.7) % FIELD.w, y: (i * 61.3) % FIELD.h, s: 0.3 + (i % 4) * 0.25 }));

  function showOverlay(html, button) {
    overlay.innerHTML = `${html}<button class="primary" id="g-go">${button}</button>`;
    overlay.hidden = false;
    overlay.querySelector('#g-go').addEventListener('click', start);
    overlay.querySelector('#g-go').focus();
  }
  function start() {
    state = createDodge((Date.now() & 0xffffff) + 1); running = true; target = null; last = 0;
    overlay.hidden = true; canvas.focus?.();
    sound?.unlock?.(); sound?.playEffect?.('start');
    bestEl.textContent = `Best ${best}`;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  function finish() {
    running = false;
    const score = finalScore(state), isBest = score > best;
    if (isBest) { best = score; writeBest(best); }
    ui.actions.activityComplete?.('game:dodge');
    showOverlay(`<h3>${score} points</h3><p>${state.stars} stars collected${isBest ? '. New best!' : `. Best is ${best}.`}</p>`, 'Fly again');
  }
  function point(e) {
    const r = canvas.getBoundingClientRect();
    // Aim a little above the finger so Novi stays visible.
    return { tx: (e.clientX - r.left) / r.width * FIELD.w, ty: (e.clientY - r.top) / r.height * FIELD.h - 14 };
  }
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture?.(e.pointerId); target = point(e); e.preventDefault(); });
  canvas.addEventListener('pointermove', e => { if (target || e.pointerType === 'mouse' && e.buttons) { target = point(e); } });
  const end = () => { target = null; };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  const dirKeys = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'u', w: 'u', W: 'u', ArrowDown: 'd', s: 'd', S: 'd' };
  function onKey(e) { if (dirKeys[e.key] && running) { keys.add(dirKeys[e.key]); e.preventDefault(); } }
  function onKeyUp(e) { keys.delete(dirKeys[e.key]); }
  function onVis() { if (document.hidden && running) { running = false; showOverlay('<h3>Paused</h3>', 'Resume'); overlay.querySelector('#g-go').onclick = e => { e.stopImmediatePropagation(); overlay.hidden = true; running = true; last = 0; raf = requestAnimationFrame(frame); }; } }
  addEventListener('keydown', onKey); addEventListener('keyup', onKeyUp); document.addEventListener('visibilitychange', onVis);

  function frame(now) {
    if (!alive || !running) return;
    const dt = last ? (now - last) / 1000 : 0; last = now;
    const input = target ? { ...target } : { dx: (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0), dy: (keys.has('d') ? 1 : 0) - (keys.has('u') ? 1 : 0) };
    const before = { stars: state.stars, lives: state.lives };
    stepDodge(state, dt, input);
    if (state.stars > before.stars) sound?.playEffect?.('star');
    if (state.lives < before.lives) sound?.playEffect?.(state.over ? 'over' : 'hit');
    draw(now / 1000);
    if (state.over) finish(); else raf = requestAnimationFrame(frame);
  }
  function drawNovi(n, blink) {
    ctx.save(); ctx.translate(n.x * S, n.y * S); ctx.rotate(n.tilt * 0.35); ctx.scale(S / 4.2 * 0.8, S / 4.2 * 0.8);
    if (blink) ctx.globalAlpha = 0.35;
    const flame = 9 + Math.random() * 6;
    ctx.fillStyle = '#ffb457'; ctx.beginPath(); ctx.moveTo(-5, 16); ctx.lineTo(0, 16 + flame * 1.4); ctx.lineTo(5, 16); ctx.fill();
    ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.moveTo(-2.5, 16); ctx.lineTo(0, 16 + flame * 0.8); ctx.lineTo(2.5, 16); ctx.fill();
    ctx.fillStyle = '#ff7a8a'; ctx.beginPath(); ctx.moveTo(-8, 4); ctx.lineTo(-16, 20); ctx.lineTo(-7, 16); ctx.fill(); ctx.beginPath(); ctx.moveTo(8, 4); ctx.lineTo(16, 20); ctx.lineTo(7, 16); ctx.fill();
    ctx.fillStyle = '#eef6fb'; ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(12, -12, 10, 8, 8, 17); ctx.lineTo(-8, 17); ctx.bezierCurveTo(-10, 8, -12, -12, 0, -22); ctx.fill();
    ctx.fillStyle = '#ff7a8a'; ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(5, -18, 8, -14, 9, -10); ctx.lineTo(-9, -10); ctx.bezierCurveTo(-8, -14, -5, -18, 0, -22); ctx.fill();
    ctx.fillStyle = '#4dc6f5'; ctx.beginPath(); ctx.arc(0, 0, 5.2, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffff99'; ctx.beginPath(); ctx.arc(-1.6, -1.8, 1.6, 0, 7); ctx.fill();
    ctx.restore();
  }
  function draw(t) {
    const shake = state.hitFlash > 0 && !reduced ? (Math.random() - 0.5) * 8 : 0;
    ctx.save(); ctx.translate(shake, shake);
    const g = ctx.createLinearGradient(0, 0, 0, canvas.height); g.addColorStop(0, '#060b18'); g.addColorStop(1, '#14233c');
    ctx.fillStyle = g; ctx.fillRect(-10, -10, canvas.width + 20, canvas.height + 20);
    ctx.fillStyle = '#dbe9f5';
    for (const s of stars) { const y = ((s.y + t * 18 * s.s * (reduced ? 0 : 1)) % FIELD.h); ctx.globalAlpha = 0.35 + s.s * 0.5; ctx.fillRect(s.x * S, y * S, s.s * 2.4, s.s * 2.4); }
    ctx.globalAlpha = 1;
    for (const rock of state.rocks) {
      ctx.save(); ctx.translate(rock.x * S, rock.y * S); ctx.rotate(rock.spin);
      ctx.fillStyle = '#8a7f78'; ctx.strokeStyle = '#b8aca3'; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = rock.r * S * (0.82 + 0.18 * Math.sin(i * 2.3 + rock.r)); ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#6a615b'; ctx.beginPath(); ctx.arc(-rock.r * S * 0.25, -rock.r * S * 0.15, rock.r * S * 0.22, 0, 7); ctx.fill(); ctx.restore();
    }
    for (const gem of state.gems) {
      ctx.save(); ctx.translate(gem.x * S, gem.y * S); ctx.rotate(t * 2); ctx.fillStyle = '#ffd86b'; ctx.shadowColor = '#ffd86b'; ctx.shadowBlur = 14; ctx.beginPath();
      for (let i = 0; i < 10; i++) { const r = (i % 2 ? 0.45 : 1) * gem.r * S * 1.15, a = i / 10 * Math.PI * 2 - Math.PI / 2; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    drawNovi(state.novi, state.invulnerable > 0 && Math.floor(t * 10) % 2 === 0);
    ctx.restore();
    scoreEl.textContent = `${finalScore(state)} pts · ${state.stars} ★`;
    livesEl.textContent = '♥'.repeat(Math.max(0, state.lives)) + '♡'.repeat(Math.max(0, 3 - state.lives));
  }
  bestEl.textContent = best ? `Best ${best}` : '';
  livesEl.textContent = '♥♥♥';
  state = createDodge(1); draw(0);
  showOverlay('<h3>Ready for take-off?</h3><p>Steer Novi through the asteroid field and collect stars.</p>', 'Start flying');
}
