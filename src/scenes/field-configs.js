import { mercuryPoiIds, venusPoiIds, jupiterPoiIds, saturnPoiIds, uranusPoiIds, neptunePoiIds } from '../data/discoveries.js';

// Shared crater layouts (positions on the sculpted 95x95 field).
const bigCrater = { x: 0, z: 0, radius: 5.6, depth: 1.7, rim: 0.7 };
const smallCrater = { x: -16, z: -12, radius: 2.3, depth: 0.75, rim: 0.35 };
const tinyCrater = { x: 12.5, z: 7.5, radius: 1.7, depth: 0.55, rim: 0.3 };

// Per-world field-site configuration. Every scene is an artistic diorama:
// named features are real, positions and terrain are not surveyed.
export const fieldConfigs = {
  mercury: {
    poiIds: mercuryPoiIds,
    craters: [bigCrater, smallCrater, tinyCrater, { x: -8, z: 6, radius: 2.0, depth: 0.6, rim: 0.3 }, { x: 14, z: -6, radius: 1.4, depth: 0.4, rim: 0.25 }],
    terrain: 'rocky', tint: [1.02, 0.99, 0.95], base: 0.5, grainSeed: 61, rockSeed: 17,
    raysAt: [12, 7], // bright impact rays baked into the ground colors
    sky: { background: '#04060c', fog: null, stars: 700 },
    sun: { position: [-40, 13, -70], size: 8.5, color: '#fff4dd', halo: '#ffe9bd', haloOpacity: 0.3 },
    lights: { dir: ['#fff3da', 3.6, [-13, 10, 7]], hemi: ['#8fa3c0', '#191512', 0.5] },
    rocks: { color: '#7d7c80', count: 190 },
    props: { discoveryRupes: 'scarp', mercuryIce: 'icePatch' },
    arrival: 'Welcome to the surface of Mercury. Tap the basin, the great cliff, the bright rays or the shadowed ice to look closer. Novi’s hovercraft is fictional.',
  },
  venus: {
    poiIds: venusPoiIds,
    craters: [], // Venus has the fewest impact craters of the rocky planets (NASA).
    terrain: 'rocky', tint: [1.3, 0.95, 0.62], base: 0.46, grainSeed: 71, rockSeed: 27,
    sky: { background: '#c98a3e', fog: ['#cf9448', 0.02], stars: 0 },
    sun: { position: [-38, 16, -70], size: 5.5, color: '#ffedca', halo: '#ffd894', haloOpacity: 0.42, fuzzy: true },
    lights: { dir: ['#ffd9a0', 2.4, [-12, 11, 6]], hemi: ['#e8b476', '#4a2c14', 0.95] },
    rocks: { color: '#4c4038', count: 150 },
    props: { maatMons: 'volcano', venusPancakes: 'pancakes' },
    haze: '#e8b876',
    arrival: 'Welcome to the surface of Venus, under a crushing yellow sky. Tap the volcano, the pancake domes, the sky or the sunrise lookout. Novi’s hovercraft is fictional.',
  },
  jupiter: {
    poiIds: jupiterPoiIds,
    craters: [],
    terrain: 'clouds', bands: ['#d8b48c', '#b98a5e', '#e8d3b0', '#a9714a'], base: 0.55, grainSeed: 81, rockSeed: 37,
    sky: { background: '#caa27a', fog: ['#cfa87e', 0.016], stars: 0 },
    sun: { position: [-42, 15, -72], size: 3.4, color: '#ffedd2', halo: '#f7cf9e', haloOpacity: 0.25 },
    lights: { dir: ['#ffe3c2', 2.8, [-15, 12, 6]], hemi: ['#e8c49a', '#5a3c26', 0.9] },
    stormAt: [0, 0], stormColor: '#c65b3c', stormScale: 1.6,
    moons: [['#c9c2b4', 1.0, [-26, 14, -58]], ['#d9d3c4', 0.8, [-10, 18, -66]], ['#b8ab98', 1.15, [8, 15, -62]], ['#a89c8c', 0.9, [24, 12, -56]]],
    wisps: '#f2e2c8',
    arrival: 'Welcome above Jupiter’s clouds. There is no ground here, so Novi hovers. Tap the Great Red Spot, the belts, the cloud deck or the moons overhead.',
  },
  saturn: {
    poiIds: saturnPoiIds,
    craters: [],
    terrain: 'clouds', bands: ['#e3c690', '#d4b078', '#efdcae', '#c69f6a'], base: 0.56, grainSeed: 91, rockSeed: 47,
    sky: { background: '#d9b984', fog: ['#dfc08c', 0.015], stars: 0 },
    sun: { position: [-42, 16, -72], size: 3.2, color: '#fff0d8', halo: '#f7d8a4', haloOpacity: 0.25 },
    lights: { dir: ['#ffE8c8', 2.8, [-15, 12, 6]], hemi: ['#eed2a2', '#5e4426', 0.9] },
    rings: { tilt: -0.62, y: 26, z: -60, inner: 16, outer: 34, gap: true },
    wisps: '#f6e6c2',
    arrival: 'Welcome above Saturn’s golden clouds. No solid ground here, so Novi hovers. Look up at the rings, then tap a glowing node.',
  },
  uranus: {
    poiIds: uranusPoiIds,
    craters: [],
    terrain: 'clouds', bands: ['#a8ddd8', '#92cfc9', '#bde7e1', '#84c4bf'], base: 0.56, grainSeed: 101, rockSeed: 57,
    sky: { background: '#9fd2cd', fog: ['#a8d8d2', 0.017], stars: 0 },
    sun: { position: [-44, 7, -70], size: 2.9, color: '#fdf6e6', halo: '#e6f2ee', haloOpacity: 0.22 }, // low polar Sun
    lights: { dir: ['#eef8f2', 2.4, [-14, 9, 6]], hemi: ['#d2ece6', '#2c4a48', 0.95] },
    rings: { tilt: 1.45, y: 15, z: -64, inner: 20, outer: 24, faint: true }, // vertical ring plane
    wisps: '#dcf2ee',
    arrival: 'Welcome above the haze of sideways Uranus. No solid ground here, so Novi hovers. Tap a glowing node to explore.',
  },
  neptune: {
    poiIds: neptunePoiIds,
    craters: [],
    terrain: 'clouds', bands: ['#3f6fc4', '#355fae', '#4d7fd4', '#2d539e'], base: 0.52, grainSeed: 111, rockSeed: 67,
    sky: { background: '#2c4f92', fog: ['#33589c', 0.015], stars: 300 },
    sun: { position: [-44, 14, -72], size: 2.2, color: '#f4f0e2', halo: '#cdd8ee', haloOpacity: 0.2 }, // tiny distant Sun
    lights: { dir: ['#dfe8fa', 2.2, [-15, 12, 6]], hemi: ['#a9c2e8', '#16223c', 0.85] },
    stormAt: [-11, -8], stormColor: '#1d3468', stormScale: 1.15,
    cirrus: true,
    arrival: 'Welcome above Neptune’s clouds, the windiest world of all. No ground below, so Novi hovers. Tap a glowing node.',
  },
};
