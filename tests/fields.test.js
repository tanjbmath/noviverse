import test from 'node:test';
import assert from 'node:assert/strict';
import {
  discoveries, sources, LANDABLE_WORLDS,
  mercuryPoiIds, venusPoiIds, jupiterPoiIds, saturnPoiIds, uranusPoiIds, neptunePoiIds,
} from '../src/data/discoveries.js';
import { fieldConfigs } from '../src/scenes/field-configs.js';
import { fieldTerrainHeight, fieldOverviewPosition } from '../src/scenes/fields.js';

const FIELD_POI_IDS = {
  mercury: mercuryPoiIds,
  venus: venusPoiIds,
  jupiter: jupiterPoiIds,
  saturn: saturnPoiIds,
  uranus: uranusPoiIds,
  neptune: neptunePoiIds,
};

test('every solar planet except none is landable, Mars included', () => {
  assert.deepEqual([...LANDABLE_WORLDS].sort(), ['jupiter', 'mars', 'mercury', 'neptune', 'saturn', 'uranus', 'venus']);
});

test('every world field stop is a sourced discovery on finite ground', () => {
  for (const [id, poiIds] of Object.entries(FIELD_POI_IDS)) {
    assert.equal(fieldConfigs[id].poiIds, poiIds, `${id} config lists its poi ids`);
    assert.equal(poiIds.length, 4, `${id} has four stops`);
    for (const poi of poiIds) {
      const d = discoveries[poi];
      assert.ok(d && d.explanation && d.fact && d.detail, poi);
      assert.ok(d.short, poi);
      assert.equal(d.position.length, 3, poi);
      assert.equal(d.stop.length, 3, poi);
      assert.ok(d.sourceIds.length, poi);
      for (const source of d.sourceIds) assert.match(sources[source][1], /^https:\/\//);
      assert.ok(Number.isFinite(fieldTerrainHeight(id, d.stop[0], d.stop[2])), poi);
      assert.ok(Math.abs(d.position[0]) <= 47.5 && Math.abs(d.position[2]) <= 47.5, poi);
      // Secondary stops sit clear of the big central feature.
      if (poi !== poiIds[0]) assert.ok(Math.hypot(d.position[0], d.position[2]) > 5.6, poi);
    }
  }
});

test('real named features carry their catalog sources and data', () => {
  assert.equal(discoveries.caloris.stats[0][0], '1,500 km');
  assert.ok(discoveries.caloris.sourceIds.includes('caloris'));
  assert.ok(discoveries.discoveryRupes.sourceIds.includes('discoveryRupes'));
  assert.ok(discoveries.maatMons.sourceIds.includes('maatMons'));
  assert.equal(discoveries.maatMons.stats[0][0], '395 km');
  assert.equal(sources.caloris[1], 'https://planetarynames.wr.usgs.gov/Feature/979');
  assert.equal(sources.discoveryRupes[1], 'https://planetarynames.wr.usgs.gov/Feature/1548');
  assert.equal(sources.maatMons[1], 'https://planetarynames.wr.usgs.gov/Feature/3550');
});

test('Mercury terrain: Caloris bowl, rim and the Discovery Rupes scarp read clearly', () => {
  const floor = fieldTerrainHeight('mercury', 1.9, 0);
  const rim = fieldTerrainHeight('mercury', 5.6, 0);
  const plain = fieldTerrainHeight('mercury', 24, 24);
  assert.ok(floor < plain - 0.5, `bowl floor ${floor} below plain ${plain}`);
  assert.ok(rim > plain + 0.3, `rim ${rim} above plain ${plain}`);
  const onScarp = fieldTerrainHeight('mercury', -11, -8);
  const offScarp = fieldTerrainHeight('mercury', -6, -8);
  assert.ok(onScarp > offScarp + 0.2, `scarp ${onScarp} raised above ${offScarp}`);
});

test('Venus terrain has no craters but a gentle volcanic rise', () => {
  assert.equal(fieldConfigs.venus.craters.length, 0);
  const summit = fieldTerrainHeight('venus', 0, 0);
  const plain = fieldTerrainHeight('venus', 24, 24);
  assert.ok(summit > plain + 1, `volcano rise ${summit} above plain ${plain}`);
});

test('cloud decks stay gentle: no giant has ground you could stand on', () => {
  for (const id of ['jupiter', 'saturn', 'uranus', 'neptune']) {
    assert.equal(fieldConfigs[id].terrain, 'clouds', id);
    for (let x = -40; x <= 40; x += 4) {
      for (let z = -40; z <= 40; z += 4) {
        assert.ok(Math.abs(fieldTerrainHeight(id, x, z)) < 0.5, `${id} deck swell at ${x},${z}`);
      }
    }
  }
});

test('field terrain is deterministic and finite on every world', () => {
  for (const id of Object.keys(FIELD_POI_IDS)) {
    for (let x = -46; x <= 46; x += 4) {
      for (let z = -46; z <= 46; z += 4) {
        assert.ok(Number.isFinite(fieldTerrainHeight(id, x, z)), `${id} ${x},${z}`);
        assert.equal(fieldTerrainHeight(id, x, z), fieldTerrainHeight(id, x, z));
      }
    }
  }
});

test('the field overview fits phones and desktop like the Mars trip', () => {
  const desktop = fieldOverviewPosition(1280, 720);
  const phone = fieldOverviewPosition(390, 844);
  assert.ok(desktop.length() > 20);
  assert.ok(phone.length() > desktop.length(), 'tall narrow viewports pull the camera back');
  for (const v of [desktop, phone]) assert.ok([v.x, v.y, v.z].every(Number.isFinite));
});
