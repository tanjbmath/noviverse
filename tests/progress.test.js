import test from 'node:test';
import assert from 'node:assert/strict';
import { Progress } from '../src/core/progress.js';
import { missions, missionStatus, awardStamps, stampCount } from '../src/data/missions.js';
import { quizzes } from '../src/data/quizzes.js';
import { discoveries } from '../src/data/discoveries.js';
import { wonders } from '../src/data/wonders.js';

function fakeStorage() {
  const map = new Map();
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: key => map.delete(key),
  };
}

test('progress records entries once and persists them on the device', () => {
  const storage = fakeStorage();
  const progress = new Progress(storage);
  assert.equal(progress.has('tycho'), false);
  assert.equal(progress.record('tycho'), true);
  assert.equal(progress.record('tycho'), false, 'duplicates do not change the journal');
  assert.ok(progress.when('tycho'));
  const reloaded = new Progress(storage);
  assert.equal(reloaded.has('tycho'), true, 'a later session restores the journal');
  reloaded.reset();
  assert.equal(new Progress(storage).has('tycho'), false, 'reset erases the journal');
});

test('progress works without storage and notifies subscribers', () => {
  const progress = new Progress(null);
  const seen = [];
  progress.subscribe(id => seen.push(id));
  progress.record('sun');
  progress.reset();
  assert.deepEqual(seen, ['sun', null]);
  assert.equal(progress.has('sun'), false);
});

test('missions award a stamp only when every goal is complete', () => {
  const progress = new Progress(fakeStorage());
  const mercury = missions.find(mission => mission.world === 'mercury');
  progress.record('mercury');
  assert.equal(missionStatus(progress, mercury).complete, false);
  assert.equal(awardStamps(progress).length, 0);
  progress.record('surface:mercury');
  progress.record('quiz:mercury');
  const awarded = awardStamps(progress);
  assert.equal(awarded.length, 1);
  assert.equal(awarded[0].world, 'mercury');
  assert.equal(awardStamps(progress).length, 0, 'a stamp is awarded once');
  assert.equal(stampCount(progress), 1);
  assert.equal(missionStatus(progress, mercury).goals.every(goal => goal.complete), true);
});

test('every mission goal references real game content', () => {
  const activityIds = new Set(['solar', 'gravity', 'impact', 'wonder-challenge']);
  for (const mission of missions) {
    assert.ok(mission.briefing && mission.stamp && mission.icon, mission.world);
    assert.ok(mission.goals.length >= 3, `${mission.world} needs at least three goals`);
    for (const goal of mission.goals) {
      assert.ok(goal.label, goal.id);
      if (goal.id.startsWith('quiz:')) assert.ok(quizzes[goal.id.slice(5)], goal.id);
      else if (goal.id.startsWith('surface:')) assert.ok(discoveries[goal.id.slice(8)]?.surface, goal.id);
      else if (goal.id.startsWith('site:')) assert.ok(wonders[goal.id.slice(5)], goal.id);
      else if (activityIds.has(goal.id)) continue;
      else assert.ok(discoveries[goal.id], goal.id);
    }
  }
  assert.equal(missions.length, 10);
});

test('every quiz is playable and references a source link', () => {
  for (const [id, quiz] of Object.entries(quizzes)) {
    assert.ok(quiz.eyebrow && quiz.title && quiz.outro, id);
    assert.match(quiz.link[1], /^https:\/\//);
    assert.ok(quiz.questions.length >= 3, id);
    for (const question of quiz.questions) {
      assert.ok(question.choices.length >= 2, question.question);
      assert.ok(question.answer >= 0 && question.answer < question.choices.length);
      assert.ok(question.explanation.length > 20, question.question);
    }
  }
});

test('every planet quiz mission has a quiz and every planet offers it in its panel', () => {
  for (const planet of ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']) {
    assert.ok(quizzes[planet], planet);
    assert.equal(discoveries[planet].activity, `quiz:${planet}`);
    assert.ok(discoveries[planet].activityTitle);
  }
});
