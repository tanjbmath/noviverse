import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { planetFeatures } from '../src/data/features.js';
import { LANDABLE_WORLDS } from '../src/data/discoveries.js';

// Every highlight cites a NASA Image and Video Library record. Most are JPL PIA
// ids; the Moon, Sun and Earth photographs come from Goddard, Johnson and AFRC
// records, so the id is any NASA library id rather than PIA only.
const NASA_RECORD = /^https:\/\/images\.nasa\.gov\/details\/[A-Za-z0-9_-]+$/;
import { HIGHLIGHT_SPREAD } from '../src/scenes/space.js';

const root = new URL('../public/', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('asset-manifest.json', root), 'utf8'));
const recorded = new Map(manifest.assets.map(asset => [asset.file, asset]));

test('every world with a field site offers surface highlights', () => {
  for (const id of LANDABLE_WORLDS) {
    const items = planetFeatures[id];
    assert.ok(Array.isArray(items), `${id} has no highlights`);
    assert.ok(items.length >= 2 && items.length <= HIGHLIGHT_SPREAD.length, `${id} has ${items.length} highlights`);
  }
});

test('the Moon, the Sun and Earth offer surface highlights too', () => {
  for (const id of ['moon', 'sun', 'earth']) {
    const items = planetFeatures[id];
    assert.ok(Array.isArray(items), `${id} has no highlights`);
    assert.ok(items.length >= 3 && items.length <= HIGHLIGHT_SPREAD.length, `${id} has ${items.length} highlights`);
  }
  for (const item of planetFeatures.earth) {
    assert.ok(item.lat >= -90 && item.lat <= 90, `${item.id} needs a latitude for its marker`);
    assert.ok(item.lon >= -180 && item.lon <= 180, `${item.id} needs a longitude for its marker`);
  }
});

test('highlight ids are unique across every world', () => {
  const ids = Object.values(planetFeatures).flat().map(item => item.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('every highlight names itself, explains itself and cites NASA', () => {
  for (const [planet, items] of Object.entries(planetFeatures)) {
    for (const item of items) {
      assert.ok(item.title && item.title.length < 40, `${item.id} needs a short title`);
      assert.ok(item.kicker && item.kicker.length < 60, `${item.id} needs a kicker`);
      assert.ok(item.caption && item.caption.length > 80, `${item.id} needs a real caption`);
      assert.ok(item.credit, `${item.id} needs an image credit`);
      assert.match(item.source, NASA_RECORD, `${item.id} needs a NASA source`);
      assert.ok(item.sourceLabel && item.sourceLabel.length <= 30, `${item.id} needs a short source label`);
      assert.ok(item.image.endsWith('.jpg'), `${item.id} needs a JPEG photograph`);
      assert.ok(planetFeatures[planet], `${item.id} belongs to a known planet`);
    }
  }
});

test('every highlight photograph is delivered and recorded with its source', async () => {
  for (const items of Object.values(planetFeatures)) {
    for (const item of items) {
      const file = `features/${item.image}`;
      const bytes = await readFile(new URL(file, root));
      assert.equal(bytes[0], 0xff, `${file} is not a JPEG`);
      assert.equal(bytes[1], 0xd8, `${file} is not a JPEG`);
      const record = recorded.get(file);
      assert.ok(record, `${file} is missing from asset-manifest.json`);
      assert.equal(record.bytes, bytes.length, `${file} byte count drifted`);
      assert.equal(record.sha256, createHash('sha256').update(bytes).digest('hex'), `${file} hash drifted`);
      assert.match(record.source, NASA_RECORD, `${file} needs a NASA source`);
      const entry = Object.values(planetFeatures).flat().find(item => `features/${item.image}` === file);
      assert.ok(entry, `${file} is not referenced by any highlight`);
      assert.equal(record.source, entry.source, `${file} manifest source must match its highlight entry`);
      assert.ok(record.credit && record.credit.length > 2, `${file} manifest record needs a credit`);
      assert.ok(record.credit, `${file} needs a credit`);
    }
  }
});

test('every highlight clip is delivered, recorded and credited like a photograph', async () => {
  const clips = Object.values(planetFeatures).flat().filter(item => item.video);
  assert.ok(clips.length >= 1, 'expected at least one card to play a real NASA clip');
  for (const item of clips) {
    const file = `features/video/${item.video.file}`;
    const bytes = await readFile(new URL(file, root));
    assert.equal(bytes.subarray(4, 8).toString(), 'ftyp', `${file} is not an MP4`);
    const record = recorded.get(file);
    assert.ok(record, `${file} is missing from asset-manifest.json`);
    assert.equal(record.bytes, bytes.length, `${file} byte count drifted`);
    assert.equal(record.sha256, createHash('sha256').update(bytes).digest('hex'), `${file} hash drifted`);
    assert.match(record.source, NASA_RECORD, `${file} needs a NASA source`);
    assert.equal(record.source, item.video.source, `${file} manifest source must match its highlight entry`);
    assert.ok(item.video.credit && item.video.sourceLabel, `${item.id} clip needs a credit and a source label`);
    assert.ok(bytes.length < 6_000_000, `${file} is too heavy for a card`);
  }
});

test('highlight markers sit on the camera-facing side of the globe', () => {
  // The planet overview looks at the globe from this direction; the interface hides
  // any marker whose surface normal turns more than about 84 degrees away from it.
  const camera = { x: 0.36, y: 0.34, z: 0.87 };
  for (const direction of HIGHLIGHT_SPREAD) {
    const facing = direction.x * camera.x + direction.y * camera.y + direction.z * camera.z;
    assert.ok(facing > 0.45, `marker direction faces away from the camera (${facing.toFixed(2)})`);
  }
});
