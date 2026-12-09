import * as THREE from 'three';
import { makeGrain } from '../core/assets.js';
import { createNovi } from '../models/novi.js';
import { seededRandom } from '../core/math.js';
import { starfield, beacon } from './shared.js';
import { discoveries } from '../data/discoveries.js';
import { fieldConfigs } from './field-configs.js';

// Ground-level (or cloud-deck) field scenes for Mercury, Venus and the giant
// planets. Named features are real and catalog-sourced; the terrain, colors,
// props and Novi's hovercraft are artistic, compressed and not surveyed.

export function fieldTerrainHeight(id, x, z) {
  const config = fieldConfigs[id];
  if (config.terrain === 'clouds') {
    // A soft, slowly rolling cloud deck. No craters on a gas or ice giant.
    return Math.sin(x * 0.16 + z * 0.11) * 0.22 + Math.cos(z * 0.23 - x * 0.07) * 0.18;
  }
  let h = Math.sin(x * 0.4 + z * 0.17) * 0.1 + Math.cos(z * 0.63) * 0.08;
  for (const c of config.craters) {
    const d = Math.hypot(x - c.x, z - c.z), r = d / c.radius;
    h += -c.depth * Math.max(0, 1 - r ** 2) + c.rim * Math.exp(-(((r - 1) / 0.12) ** 2));
    if (c.mound) h += c.mound * Math.exp(-((d / 1.6) ** 2));
  }
  // Venus's big volcano rises gently from the plain (artistic shield profile).
  if (id === 'venus') h += 2.1 * Math.exp(-((Math.hypot(x, z) / 5.2) ** 2));
  // Mercury's long scarp: a narrow raised wrinkle running north-south.
  if (id === 'mercury') {
    const d = Math.abs(x + 11 + Math.sin(z * 0.35) * 0.8);
    h += 0.55 * Math.exp(-((d / 0.9) ** 2)) * Math.exp(-((Math.max(0, Math.abs(z + 8) - 5.5) / 1.5) ** 2));
  }
  return h;
}

export function fieldOverviewPosition(width, height) {
  const mobile = width < 760;
  const distance = mobile ? Math.max(1, 0.75 * height / width) : 1;
  return new THREE.Vector3(mobile ? 24 : 22, mobile ? 24 : 17, mobile ? 35 : 27).multiplyScalar(distance);
}

function buildGround(config, id, random) {
  const grain = makeGrain(config.grainSeed); grain.repeat.set(24, 24);
  const terrain = new THREE.PlaneGeometry(95, 95, 190, 190); terrain.rotateX(-Math.PI / 2);
  const positions = terrain.attributes.position, colors = [];
  const [tr, tg, tb] = config.tint || [1, 1, 1];
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), z = positions.getZ(i), height = fieldTerrainHeight(id, x, z);
    positions.setY(i, height);
    let shade;
    if (config.terrain === 'clouds') {
      // Banded deck: latitude stripes with a slow wobble, plus soft noise.
      const band = Math.sin(z * 0.42 + Math.sin(x * 0.11) * 1.3);
      shade = config.base + band * 0.07 + height * 0.12 + random() * 0.04;
    } else {
      shade = config.base + Math.max(-0.13, height * 0.08) + random() * 0.05;
      if (config.raysAt) {
        // Bright impact rays: angular streaks around the ray crater.
        const dx = x - config.raysAt[0], dz = z - config.raysAt[1];
        const d = Math.hypot(dx, dz), a = Math.atan2(dz, dx);
        const streak = Math.max(0, Math.sin(a * 7 + 0.6)) * Math.exp(-((d / 6.5) ** 2));
        shade += streak * 0.16;
      }
    }
    const c = new THREE.Color().setRGB(Math.min(1, shade * tr), Math.min(1, shade * tg), Math.min(1, shade * tb));
    colors.push(c.r, c.g, c.b);
  }
  terrain.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3)); terrain.computeVertexNormals();
  return new THREE.Mesh(terrain, new THREE.MeshStandardMaterial({ map: grain, bumpMap: grain, bumpScale: 0.07, roughness: 1, vertexColors: true }));
}

function makeRockGeometry() {
  const geo = new THREE.DodecahedronGeometry(1, 1);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i); v.multiplyScalar(0.88 + Math.sin(v.x * 14 + v.z * 8) * 0.13); p.setXYZ(i, v.x, v.y, v.z); }
  geo.computeVertexNormals();
  return geo;
}

function buildProp(kind, id, ctx) {
  const { random, rockMat } = ctx;
  const group = new THREE.Group();
  if (kind === 'scarp') {
    // A long crumpled cliff face, segmented so it follows the terrain.
    const mat = new THREE.MeshStandardMaterial({ color: '#8a867c', roughness: 1, flatShading: true });
    const base = fieldTerrainHeight(id, -11, -8);
    for (let j = 0; j < 7; j++) {
      const z = -3 + j, x = Math.sin((z - 8) * 0.35) * 0.8;
      const seg = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 1.15), mat);
      seg.position.set(x, fieldTerrainHeight(id, -11, -8 + z) - base + 0.2, z);
      seg.rotation.y = Math.sin(j) * 0.2; group.add(seg);
    }
  } else if (kind === 'icePatch') {
    // Pale water-ice patch sitting in a shadowed hollow.
    const ice = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.16, 28), new THREE.MeshStandardMaterial({ color: '#dfe9ec', roughness: 0.35, emissive: '#7d8b92', emissiveIntensity: 0.18 }));
    ice.position.y = 0.1;
    group.add(ice);
  } else if (kind === 'volcano') {
    // Shield cone with a dark summit vent and a frozen lava tongue.
    const cone = new THREE.Mesh(new THREE.ConeGeometry(3.6, 2.1, 40, 1, true), new THREE.MeshStandardMaterial({ color: '#6b4a34', roughness: 1, flatShading: true }));
    cone.position.y = 1.0; group.add(cone);
    const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 0.3, 24), new THREE.MeshStandardMaterial({ color: '#241a14', roughness: 1 }));
    vent.position.y = 2.02; group.add(vent);
    const flow = new THREE.Mesh(new THREE.CapsuleGeometry(0.5, 3.4, 3, 10), new THREE.MeshStandardMaterial({ color: '#33241b', roughness: 1 }));
    flow.rotation.z = Math.PI / 2; flow.rotation.y = 0.5; flow.scale.set(1, 1, 0.28); flow.position.set(1.6, 0.5, 1.3); group.add(flow);
  } else if (kind === 'pancakes') {
    const mat = new THREE.MeshStandardMaterial({ color: '#7a5a3e', roughness: 1, flatShading: true });
    [[0, 0, 1.05], [1.9, 0.7, 0.72], [-1.5, 1.1, 0.58]].forEach(([px, pz, s]) => {
      const dome = new THREE.Mesh(new THREE.CylinderGeometry(s, s * 1.18, 0.5 * s, 22), mat);
      dome.position.set(px, 0.22 * s, pz); group.add(dome);
    });
  } else if (kind === 'storm') {
    // A vast oval vortex hovering just over the deck.
    const config = fieldConfigs[id];
    const oval = new THREE.Mesh(new THREE.SphereGeometry(2.6, 36, 20), new THREE.MeshStandardMaterial({ color: config.stormColor, roughness: 0.9, transparent: true, opacity: 0.92 }));
    oval.scale.set(config.stormScale, 0.22, config.stormScale * 0.68); oval.position.y = 0.9; group.add(oval);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 14), new THREE.MeshStandardMaterial({ color: '#e8d8c2', roughness: 1, transparent: true, opacity: 0.5 }));
    eye.scale.set(config.stormScale * 0.5, 0.16, config.stormScale * 0.34); eye.position.y = 0.95; group.add(eye);
    group.userData.spin = oval;
  } else {
    // Large invisible selection volume makes the feature tappable via raycasting.
    group.add(new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 1, 32), new THREE.MeshBasicMaterial({ visible: false })));
  }
  return group;
}

export async function createField(engine, id) {
  const config = fieldConfigs[id];
  if (!config) throw new Error(`No field scene for ${id}`);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(config.sky.background);
  if (config.sky.fog) scene.fog = new THREE.FogExp2(config.sky.fog[0], config.sky.fog[1]);
  const random = seededRandom(config.rockSeed);

  let stars = null;
  if (config.sky.stars) { stars = starfield(config.sky.stars); scene.add(stars); }
  scene.add(buildGround(config, id, random));

  const [dirColor, dirIntensity, dirPos] = config.lights.dir;
  const sunlight = new THREE.DirectionalLight(dirColor, dirIntensity); sunlight.position.set(...dirPos); scene.add(sunlight);
  scene.add(new THREE.HemisphereLight(config.lights.hemi[0], config.lights.hemi[1], config.lights.hemi[2]));

  if (config.sun) {
    const sunDisc = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CircleGeometry(config.sun.size, 40), new THREE.MeshBasicMaterial({ color: config.sun.color, fog: false, transparent: !!config.sun.fuzzy, opacity: config.sun.fuzzy ? 0.55 : 1 }));
    const halo = new THREE.Mesh(new THREE.CircleGeometry(config.sun.size * 2.2, 40), new THREE.MeshBasicMaterial({ color: config.sun.halo, transparent: true, opacity: config.sun.haloOpacity, fog: false, depthWrite: false }));
    sunDisc.add(halo, disc); sunDisc.position.set(...config.sun.position); sunDisc.lookAt(0, 4, 0); scene.add(sunDisc);
  }

  const updaters = [];
  if (config.moons) {
    for (const [color, size, pos] of config.moons) {
      const moon = new THREE.Mesh(new THREE.SphereGeometry(size, 24, 16), new THREE.MeshStandardMaterial({ color, roughness: 0.9 }));
      moon.position.set(...pos); scene.add(moon);
    }
  }
  if (config.rings) {
    const r = config.rings;
    const ring = new THREE.Mesh(new THREE.RingGeometry(r.inner, r.outer, 96, 1), new THREE.MeshBasicMaterial({ color: '#efe3c2', transparent: true, opacity: r.faint ? 0.16 : 0.4, side: THREE.DoubleSide, fog: false, depthWrite: false }));
    ring.position.set(4, r.y, r.z); ring.rotation.x = Math.PI / 2 + r.tilt; scene.add(ring);
    if (r.gap) {
      const gap = new THREE.Mesh(new THREE.RingGeometry(r.inner + (r.outer - r.inner) * 0.62, r.inner + (r.outer - r.inner) * 0.74, 96, 1), new THREE.MeshBasicMaterial({ color: '#4a3a26', transparent: true, opacity: 0.5, side: THREE.DoubleSide, fog: false, depthWrite: false }));
      gap.position.copy(ring.position); gap.rotation.copy(ring.rotation); scene.add(gap);
    }
  }
  if (config.stormAt) {
    // A dark storm oval baked onto the deck beneath the hover prop.
    const [sx, sz] = config.stormAt;
    const patch = new THREE.Mesh(new THREE.CircleGeometry(4.6, 36), new THREE.MeshBasicMaterial({ color: config.stormColor, transparent: true, opacity: 0.35, depthWrite: false }));
    patch.rotation.x = -Math.PI / 2; patch.scale.set(1.5, 1, 1); patch.position.set(sx, fieldTerrainHeight(id, sx, sz) + 0.12, sz); scene.add(patch);
  }
  // Drifting cloud wisps (or wind-racing cirrus on Neptune) keep the deck alive.
  if (config.wisps || config.cirrus) {
    const mat = new THREE.MeshBasicMaterial({ color: config.wisps || '#eef4fa', transparent: true, opacity: 0.16, depthWrite: false });
    const wisps = [];
    for (let j = 0; j < 5; j++) {
      const w = new THREE.Mesh(new THREE.CapsuleGeometry(0.5, 6 + j * 1.5, 3, 8), mat);
      w.rotation.z = Math.PI / 2; w.position.set(-30 + j * 13, 5.5 + (j % 3) * 1.6, -18 - j * 6); scene.add(w); wisps.push(w);
    }
    const speed = config.cirrus ? 3.4 : 0.55;
    updaters.push((dt, time, eng) => { if (eng.paused) return; wisps.forEach((w, j) => { w.position.x += dt * speed; if (w.position.x > 42) w.position.x = -42; }); });
  }

  // Scattered rocks on solid worlds.
  const rockGeometry = makeRockGeometry();
  const rockTexture = makeGrain(config.rockSeed, 128, 110); rockTexture.repeat.set(2, 2);
  const rockMat = new THREE.MeshStandardMaterial({ color: config.rocks?.color || '#5d5350', map: rockTexture, bumpMap: rockTexture, bumpScale: 0.12, roughness: 1, flatShading: true });
  if (config.rocks) {
    const debris = new THREE.InstancedMesh(rockGeometry, rockMat, config.rocks.count); const dummy = new THREE.Object3D();
    for (let i = 0; i < config.rocks.count; i++) {
      const angle = random() * Math.PI * 2, radius = 7 + random() * 24;
      const x = Math.cos(angle) * radius, z = Math.sin(angle) * radius, s = 0.07 + random() ** 3 * 0.42;
      dummy.position.set(x, fieldTerrainHeight(id, x, z) + s * 0.25, z); dummy.rotation.set(random() * 3, random() * 6, random() * 3); dummy.scale.set(s * 1.4, s, s); dummy.updateMatrix(); debris.setMatrixAt(i, dummy.matrix);
    }
    scene.add(debris);
  }

  const labels = [], targets = [], beacons = [];
  for (const poi of config.poiIds) {
    const data = discoveries[poi], position = new THREE.Vector3(...data.position); position.y = fieldTerrainHeight(id, position.x, position.z);
    const group = new THREE.Group(); group.position.copy(position); group.userData.poi = poi;
    const propKind = config.props?.[poi] || (config.stormAt && config.stormAt[0] === data.position[0] && config.stormAt[1] === data.position[2] ? 'storm' : 'volume');
    const prop = buildProp(propKind, id, { random, rockMat });
    if (prop.userData.spin) updaters.push((dt, time, eng) => { if (!eng.paused) prop.userData.spin.rotation.y += dt * 0.4; });
    if (propKind === 'volume' && poi === config.poiIds[0]) prop.children[0].geometry = new THREE.CylinderGeometry(5.7, 5.7, 1, 40);
    group.add(prop); scene.add(group);
    const tall = poi === config.poiIds[0];
    const marker = beacon(position.clone().add(new THREE.Vector3(0, tall ? 1.8 : 0.9, 0))); scene.add(marker); beacons.push(marker);
    labels.push({ id: poi, text: data.short, sub: data.sub || 'Representative feature', object: group, offset: new THREE.Vector3(0, tall ? 2.2 : 1.3, 0) });
    targets.push(group);
  }

  const novi = createNovi(); novi.root.scale.setScalar(0.72); novi.root.position.set(0, 3, 12); scene.add(novi.root);
  const fill = new THREE.PointLight('#ffd9b0', 5, 8); fill.position.set(0, 2, 1); novi.root.add(fill);

  return {
    kind: id, scene, novi, labels, targets, arrival: config.arrival,
    terrainHeight: (x, z) => fieldTerrainHeight(id, x, z),
    overviewPosition() { return fieldOverviewPosition(innerWidth, innerHeight); },
    overviewLook() { return new THREE.Vector3(0, 2.5, -0.5); },
    overview(engine) {
      engine.camera.position.copy(this.overviewPosition());
      engine.look.copy(this.overviewLook());
    },
    resize(engine) { if (!this.visiting) this.overview(engine); },
    update(dt, time, engine) {
      novi.update(time, engine.paused, dt);
      stars?.update(time, engine.paused, dt);
      beacons.forEach((b, i) => { b.children[0].scale.setScalar(1 + (engine.paused ? 0 : Math.sin(time * 2 + i) * 0.13)); });
      updaters.forEach(u => u(dt, time, engine));
    },
  };
}
