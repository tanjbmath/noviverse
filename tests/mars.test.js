import test from 'node:test';
import assert from 'node:assert/strict';
import { discoveries, marsPoiIds, sources } from '../src/data/discoveries.js';
import { craterShapes, channelPath, channelDistance, terrainHeight, overviewPosition } from '../src/scenes/mars.js';

test('every Mars field stop is a sourced discovery with a landing stop on finite ground', () => {
  assert.deepEqual(marsPoiIds, ['gale', 'marsChannel', 'marsBasalt', 'marsDust']);
  for (const id of marsPoiIds) {
    const d = discoveries[id];
    assert.ok(d && d.explanation && d.fact && d.detail, id);
    assert.equal(d.position.length, 3, id);
    assert.equal(d.stop.length, 3, id);
    assert.ok(d.sourceIds.length, id);
    for (const source of d.sourceIds) assert.match(sources[source][1], /^https:\/\//);
    assert.ok(Number.isFinite(terrainHeight(d.stop[0], d.stop[2])), id);
    // Stops sit inside the sculpted 95x95 terrain, clear of the big crater bowl.
    assert.ok(Math.abs(d.position[0]) <= 47.5 && Math.abs(d.position[2]) <= 47.5, id);
    if (id !== 'gale') assert.ok(Math.hypot(d.position[0], d.position[2]) > craterShapes[0].radius, id);
  }
  assert.equal(discoveries.gale.stats[0][0], '155.3 km');
});

test('the big crater has an excavated bowl, a raised rim and a central mound', () => {
  const [gale] = craterShapes;
  const floor = terrainHeight(1.9, 0);
  const mound = terrainHeight(0, 0);
  const rim = terrainHeight(gale.radius, 0);
  const plain = terrainHeight(24, 24);
  assert.ok(mound > floor + 0.8, `central mound ${mound} above bowl floor ${floor}`);
  assert.ok(floor < plain - 0.5, `bowl floor ${floor} below plain ${plain}`);
  assert.ok(rim > plain + 0.3, `rim ${rim} above plain ${plain}`);
});

test('the dry river valley is a shallow winding depression', () => {
  const [ax, az] = channelPath[3];
  const onChannel = terrainHeight(ax, az);
  const offChannel = terrainHeight(ax + 6, az + 6);
  assert.ok(channelDistance(ax, az) < 1e-9);
  assert.ok(channelDistance(ax + 6, az + 6) > 4);
  assert.ok(onChannel < offChannel - 0.25, `channel ${onChannel} below plain ${offChannel}`);
  // The valley stop sits on the channel line.
  const stop = discoveries.marsChannel.position;
  assert.ok(channelDistance(stop[0], stop[2]) < 0.6);
});

test('terrain height is deterministic and finite across the field', () => {
  for (let x = -46; x <= 46; x += 2) {
    for (let z = -46; z <= 46; z += 2) {
      assert.ok(Number.isFinite(terrainHeight(x, z)));
      assert.equal(terrainHeight(x, z), terrainHeight(x, z));
    }
  }
});

test('the field overview fits phones and desktop like the lunar trip', () => {
  const desktop = overviewPosition(1280, 720);
  const phone = overviewPosition(390, 844);
  const shortPhone = overviewPosition(390, 650);
  assert.ok(desktop.length() > 20);
  assert.ok(phone.length() > desktop.length(), 'tall narrow viewports pull the camera back');
  assert.ok(shortPhone.length() <= phone.length());
  for (const v of [desktop, phone, shortPhone]) assert.ok([v.x, v.y, v.z].every(Number.isFinite));
});
